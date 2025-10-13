"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Plus,
  ChevronDown,
  ChevronRight,
  Save,
  Loader2,
  DeleteIcon,
  Trash2,
} from "lucide-react";
import TiptapEditor from "@/app/mistura-admin/components/tiptap-editor";
import {
  ConditionFormData,
  ConditionSection,
  ConditionQuestion,
  ConditionCriteria,
  ConditionAnswer,
  ConditionFormProps,
} from "../types";

/**
 * ConditionForm component for creating and editing condition data.
 * It handles nested data structures for sections, questions, criteria, and answers.
 */
export function ConditionForm({
  condition,
  regions,
  screenTypes,
  onSave,
}: ConditionFormProps) {
  // State to manage the entire form data
  const [formData, setFormData] = useState<ConditionFormData>({
    name: "",
    description: "",
    sections: [],
  });
  const [editing, setEditing] = useState(false);

  // Helper function to map condition data to form data structure
  const mapConditionToFormData = (
    cond: ConditionFormProps["condition"]
  ): ConditionFormData => {
    return {
      name: cond?.name || "",
      description: cond?.description || "",
      sections:
        cond?.sections?.map((section) => ({
          name: section.name,
          description: section.description || "",
          order: section.order,
          questions:
            section.questions?.map((question) => ({
              question_text: question.question_text,
              order: question.order,
              criteria:
                question.criteria?.map((criteria) => ({
                  name: criteria.name,
                  description: criteria.description || "",
                  order: criteria.order,
                  answers:
                    criteria.answers?.map((answer) => ({
                      answer_text: answer.answer_text,
                      region_ids: answer.region_ids || [],
                      screen_type_ids: answer.screen_type_ids || [],
                      order: answer.order,
                    })) || [],
                })) || [],
            })) || [],
        })) || [],
    };
  };

  // Initialize form data when condition prop changes
  useEffect(() => {
    if (condition) {
      setFormData(mapConditionToFormData(condition));
      setEditing(true);
    } else {
      setFormData({
        name: "",
        description: "",
        sections: [],
      });
      setEditing(false);
    }
  }, [condition]);

  // State for managing collapsible sections
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [openCriteria, setOpenCriteria] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * Handles changes to the main condition fields (name, description).
   * @param field The field name to update.
   * @param value The new value for the field.
   */
  const handleConditionChange = (
    field: keyof ConditionFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * Adds a new section to the condition form data.
   * Automatically opens the newly added section.
   */
  const addSection = () => {
    const newSection: ConditionSection = {
      name: "",
      description: "",
      order: formData.sections.length + 1,
      questions: [],
    };

    setFormData((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));

    // Open the new section
    const newSectionIndex = formData.sections.length;
    setTimeout(() => {
      setOpenSection(`section-${newSectionIndex}`);
    }, 0);
  };

  /**
   * Removes a section from the condition form data.
   * Reorders the remaining sections.
   * @param sectionIndex The index of the section to remove.
   */
  const removeSection = (sectionIndex: number) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      updatedSections.splice(sectionIndex, 1);

      // Reorder remaining sections
      const reorderedSections = updatedSections.map((section, index) => ({
        ...section,
        order: index + 1,
      }));

      return {
        ...prev,
        sections: reorderedSections,
      };
    });
  };

  /**
   * Updates a specific field of a section.
   * @param sectionIndex The index of the section to update.
   * @param field The field name to update within the section.
   * @param value The new value for the field.
   */
  const updateSection = (
    sectionIndex: number,
    field: keyof ConditionSection,
    value: string | number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        [field]: value,
      };
      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Adds a new question to a specific section.
   * Automatically opens the newly added question.
   * @param sectionIndex The index of the section to add the question to.
   */
  const addQuestion = (sectionIndex: number) => {
    const newQuestion: ConditionQuestion = {
      question_text: "",
      order: formData.sections[sectionIndex].questions.length + 1,
      criteria: [],
    };

    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: [...updatedSections[sectionIndex].questions, newQuestion],
      };
      return {
        ...prev,
        sections: updatedSections,
      };
    });

    // Close all questions in this section and open the new one
    const newQuestionIndex = formData.sections[sectionIndex].questions.length;
    setTimeout(() => {
      setOpenQuestion(`section-${sectionIndex}-question-${newQuestionIndex}`);
    }, 0);
  };

  /**
   * Removes a question from a specific section.
   * Reorders the remaining questions.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question to remove.
   */
  const removeQuestion = (sectionIndex: number, questionIndex: number) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      updatedQuestions.splice(questionIndex, 1);

      // Reorder remaining questions
      const reorderedQuestions = updatedQuestions.map((question, index) => ({
        ...question,
        order: index + 1,
      }));

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: reorderedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Updates a specific field of a question within a section.
   * @param sectionIndex The index of the section containing the question.
   * @param questionIndex The index of the question to update.
   * @param field The field name to update within the question.
   * @param value The new value for the field.
   */
  const updateQuestion = (
    sectionIndex: number,
    questionIndex: number,
    field: keyof ConditionQuestion,
    value: string | number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        [field]: value,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Adds new criteria to a specific question within a section.
   * Automatically opens the newly added criteria.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   */
  const addCriteria = (sectionIndex: number, questionIndex: number) => {
    const newCriteria: ConditionCriteria = {
      name: "",
      description: "",
      order:
        formData.sections[sectionIndex].questions[questionIndex].criteria
          .length + 1,
      answers: [
        {
          answer_text: "",
          region_ids: [],
          screen_type_ids: [],
          order: 1,
        },
      ],
    };

    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: [...updatedQuestions[questionIndex].criteria, newCriteria],
      };
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };
      return {
        ...prev,
        sections: updatedSections,
      };
    });

    // Close all criteria for this question and open the new one
    const newCriteriaIndex =
      formData.sections[sectionIndex].questions[questionIndex].criteria.length;
    setTimeout(() => {
      setOpenCriteria(
        `section-${sectionIndex}-question-${questionIndex}-criteria-${newCriteriaIndex}`
      );
    }, 0);
  };

  /**
   * Removes criteria from a specific question within a section.
   * Reorders the remaining criteria.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria to remove.
   */
  const removeCriteria = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      updatedCriteria.splice(criteriaIndex, 1);

      // Reorder remaining criteria
      const reorderedCriteria = updatedCriteria.map((criteria, index) => ({
        ...criteria,
        order: index + 1,
      }));

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: reorderedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Updates a specific field of criteria within a question and section.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria to update.
   * @param field The field name to update within the criteria.
   * @param value The new value for the field.
   */
  const updateCriteria = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number,
    field: keyof ConditionCriteria,
    value: string | number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        [field]: value,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Adds a new answer to specific criteria within a question and section.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   */
  const addAnswer = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number
  ) => {
    const newAnswer: ConditionAnswer = {
      answer_text: "",
      region_ids: [],
      screen_type_ids: [],
      order:
        formData.sections[sectionIndex].questions[questionIndex].criteria[
          criteriaIndex
        ].answers.length + 1,
    };

    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers.push(newAnswer);
      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Removes an answer from specific criteria within a question and section.
   * Reorders the remaining answers.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   * @param answerIndex The index of the answer to remove.
   */
  const removeAnswer = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number,
    answerIndex: number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers.splice(answerIndex, 1);

      // Reorder remaining answers
      const reorderedAnswers = updatedAnswers.map((answer, index) => ({
        ...answer,
        order: index + 1,
      }));

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: reorderedAnswers,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Updates a specific field of an answer within criteria, question, and section.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   * @param answerIndex The index of the answer to update.
   * @param field The field name to update within the answer.
   * @param value The new value for the field.
   */
  const updateAnswer = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number,
    answerIndex: number,
    field: keyof ConditionAnswer,
    value: string | number[]
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        [field]: value,
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Toggles the selection of a region for a specific answer.
   * Adds or removes the region ID from the `region_ids` array.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   * @param answerIndex The index of the answer.
   * @param regionId The ID of the region to toggle.
   */
  const toggleRegion = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number,
    answerIndex: number,
    regionId: number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];
      const currentRegionIds = [
        ...(updatedAnswers[answerIndex].region_ids || []),
      ];

      const regionIndex = currentRegionIds.indexOf(regionId);
      if (regionIndex > -1) {
        currentRegionIds.splice(regionIndex, 1);
      } else {
        currentRegionIds.push(regionId);
      }

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        region_ids: currentRegionIds,
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Toggles the selection of a screen type for a specific answer.
   * Adds or removes the screen type ID from the `screen_type_ids` array.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   * @param answerIndex The index of the answer.
   * @param screenTypeId The ID of the screen type to toggle.
   */
  const toggleScreenType = (
    sectionIndex: number,
    questionIndex: number,
    criteriaIndex: number,
    answerIndex: number,
    screenTypeId: number
  ) => {
    setFormData((prev) => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];
      const currentScreenTypeIds = [
        ...(updatedAnswers[answerIndex].screen_type_ids || []),
      ];

      const typeIndex = currentScreenTypeIds.indexOf(screenTypeId);
      if (typeIndex > -1) {
        currentScreenTypeIds.splice(typeIndex, 1);
      } else {
        currentScreenTypeIds.push(screenTypeId);
      }

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        screen_type_ids: currentScreenTypeIds,
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers,
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria,
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions,
      };

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  /**
   * Handles form submission.
   * Validates the form data and calls the onSave callback.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSave(formData);
    } catch (error) {
      console.error("Error saving condition:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <Card className="border-none">
        {/* <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {editing ? "Edit Condition" : "Create New Condition"}
          </CardTitle>
        </CardHeader> */}
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Condition Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Condition Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    handleConditionChange("name", e.target.value)
                  }
                  placeholder="Enter condition name"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <TiptapEditor
                content={formData.description}
                onChange={(content) =>
                  handleConditionChange("description", content)
                }
              />
            </div>

            {/* Sections */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Sections</h3>
                <Button type="button" onClick={addSection} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Section
                </Button>
              </div>

              {formData.sections.map((section, sectionIndex) => (
                <Card
                  key={sectionIndex}
                  className="border-l-2 rounded-sm border-l-blue-500"
                >
                  <Collapsible
                    open={openSection === `section-${sectionIndex}`}
                    onOpenChange={(isOpen) =>
                      setOpenSection(isOpen ? `section-${sectionIndex}` : null)
                    }
                  >
                    <CollapsibleTrigger asChild>
                      <CardHeader className="cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center justify-between bg-purple-400 p-1 text-white rounded-sm">
                          <div className="flex items-center space-x-2">
                            {openSection === `section-${sectionIndex}` ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                            <CardTitle className="text-lg">
                              {section.name || `Section ${sectionIndex + 1}`}
                            </CardTitle>
                          </div>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSection(sectionIndex);
                            }}
                          >
                            <DeleteIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-2">
                            <Label>Section Name *</Label>
                            <Input
                              value={section.name}
                              onChange={(e) =>
                                updateSection(
                                  sectionIndex,
                                  "name",
                                  e.target.value
                                )
                              }
                              placeholder="Enter section name"
                              required
                            />
                          </div>
                          {/* <div className="space-y-2">
                            <Label>Order</Label>
                            <Input
                              type="number"
                              value={section.order}
                              onChange={(e) => updateSection(sectionIndex, 'order', parseInt(e.target.value))}
                              min="1"
                            />
                          </div> */}
                        </div>

                        <div className="space-y-2">
                          <Label>Section Description</Label>
                          <TiptapEditor
                            content={section.description}
                            onChange={(content) =>
                              updateSection(
                                sectionIndex,
                                "description",
                                content
                              )
                            }
                          />
                        </div>

                        {/* Questions */}
                        <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">Questions</h4>
                            <Button
                              type="button"
                              onClick={() => addQuestion(sectionIndex)}
                              size="sm"
                              variant="outline"
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Add Question
                            </Button>
                          </div>

                          {section.questions.map((question, questionIndex) => (
                            <Card key={questionIndex} className="border-l-2 ">
                              <Collapsible
                                open={
                                  openQuestion ===
                                  `section-${sectionIndex}-question-${questionIndex}`
                                }
                                onOpenChange={(isOpen) =>
                                  setOpenQuestion(
                                    isOpen
                                      ? `section-${sectionIndex}-question-${questionIndex}`
                                      : null
                                  )
                                }
                              >
                                <CollapsibleTrigger asChild>
                                  <CardHeader className="cursor-pointer hover:bg-gray-50 bg-purple-200 p-1 text-white rounded-sm m-2">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center space-x-2 text-gray-500">
                                        {openQuestion ===
                                        `section-${sectionIndex}-question-${questionIndex}` ? (
                                          <ChevronDown className="w-4 h-4" />
                                        ) : (
                                          <ChevronRight className="w-4 h-4" />
                                        )}
                                        <CardTitle className="text-base">
                                          {question.question_text ||
                                            `Question ${questionIndex + 1}`}
                                        </CardTitle>
                                      </div>
                                      <Button
                                        type="button"
                                        variant="destructive"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeQuestion(
                                            sectionIndex,
                                            questionIndex
                                          );
                                        }}
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </CardHeader>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                  <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 gap-4">
                                      <div className="space-y-2">
                                        <Label>Question Text *</Label>
                                        <Textarea
                                          value={question.question_text}
                                          onChange={(e) =>
                                            updateQuestion(
                                              sectionIndex,
                                              questionIndex,
                                              "question_text",
                                              e.target.value
                                            )
                                          }
                                          placeholder="Enter question text"
                                          rows={3}
                                          required
                                        />
                                      </div>
                                      {/* <div className="space-y-2">
                                        <Label>Order</Label>
                                        <Input
                                          type="number"
                                          value={question.order}
                                          onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'order', parseInt(e.target.value))}
                                          min="1"
                                        />
                                      </div> */}
                                    </div>

                                    {/* Criteria */}
                                    <div className="space-y-4 bg-gray-200 p-2">
                                      <div className="flex items-center justify-between">
                                        <h5 className="font-medium">
                                          Criteria & Answers
                                        </h5>
                                        <Button
                                          type="button"
                                          onClick={() =>
                                            addCriteria(
                                              sectionIndex,
                                              questionIndex
                                            )
                                          }
                                          size="sm"
                                          variant="outline"
                                        >
                                          <Plus className="w-4 h-4 mr-2" />
                                          Add Criteria
                                        </Button>
                                      </div>

                                      {question.criteria.map(
                                        (criteria, criteriaIndex) => (
                                          <Card
                                            key={criteriaIndex}
                                            className="border-l-1 border-l-orange-500"
                                          >
                                            <Collapsible
                                              open={
                                                openCriteria ===
                                                `section-${sectionIndex}-question-${questionIndex}-criteria-${criteriaIndex}`
                                              }
                                              onOpenChange={(isOpen) =>
                                                setOpenCriteria(
                                                  isOpen
                                                    ? `section-${sectionIndex}-question-${questionIndex}-criteria-${criteriaIndex}`
                                                    : null
                                                )
                                              }
                                            >
                                              <CollapsibleTrigger asChild>
                                                <CardHeader className="cursor-pointer hover:bg-gray-50 bg-purple-100">
                                                  <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-2">
                                                      {openCriteria ===
                                                      `section-${sectionIndex}-question-${questionIndex}-criteria-${criteriaIndex}` ? (
                                                        <ChevronDown className="w-4 h-4" />
                                                      ) : (
                                                        <ChevronRight className="w-4 h-4" />
                                                      )}
                                                      <CardTitle className="text-sm">
                                                        {criteria.name ||
                                                          `Criteria ${
                                                            criteriaIndex + 1
                                                          }`}
                                                      </CardTitle>
                                                    </div>
                                                    <Button
                                                      type="button"
                                                      variant="destructive"
                                                      size="sm"
                                                      onClick={(e) => {
                                                        e.stopPropagation();
                                                        removeCriteria(
                                                          sectionIndex,
                                                          questionIndex,
                                                          criteriaIndex
                                                        );
                                                      }}
                                                    >
                                                      <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                  </div>
                                                </CardHeader>
                                              </CollapsibleTrigger>
                                              <CollapsibleContent>
                                                <CardContent className="space-y-4">
                                                  <div className="grid grid-cols-1 gap-4">
                                                    <div className="space-y-2">
                                                      <Label className="text-xs">
                                                        Criteria Name *
                                                      </Label>
                                                      <Input
                                                        value={criteria.name}
                                                        onChange={(e) =>
                                                          updateCriteria(
                                                            sectionIndex,
                                                            questionIndex,
                                                            criteriaIndex,
                                                            "name",
                                                            e.target.value
                                                          )
                                                        }
                                                        placeholder="Enter criteria name"
                                                        className="text-sm"
                                                        required
                                                      />
                                                    </div>
                                                    {/* <div className="space-y-2">
                                                    <Label className="text-xs">Order</Label>
                                                    <Input
                                                      type="number"
                                                      value={criteria.order}
                                                      onChange={(e) => updateCriteria(sectionIndex, questionIndex, criteriaIndex, 'order', parseInt(e.target.value))}
                                                      min="1"
                                                      className="text-sm"
                                                    />
                                                  </div> */}
                                                  </div>

                                                  <div className="space-y-2">
                                                    <Label className="text-xs">
                                                      Criteria Description
                                                    </Label>
                                                    <TiptapEditor
                                                      content={
                                                        criteria.description
                                                      }
                                                      onChange={(content) =>
                                                        updateCriteria(
                                                          sectionIndex,
                                                          questionIndex,
                                                          criteriaIndex,
                                                          "description",
                                                          content
                                                        )
                                                      }
                                                    />
                                                  </div>

                                                  <div className="space-y-4">
                                                    {Array.isArray(
                                                      criteria.answers
                                                    ) &&
                                                      criteria.answers.map(
                                                        (
                                                          answer,
                                                          answerIndex
                                                        ) => (
                                                          <Card
                                                            key={answerIndex}
                                                            className="p-3"
                                                          >
                                                            <div className="space-y-3">
                                                              <div className="space-y-2">
                                                                <Label className="text-xs">
                                                                  Answer Text *
                                                                </Label>
                                                                <TiptapEditor
                                                                  content={
                                                                    answer.answer_text
                                                                  }
                                                                  onChange={(
                                                                    content
                                                                  ) =>
                                                                    updateAnswer(
                                                                      sectionIndex,
                                                                      questionIndex,
                                                                      criteriaIndex,
                                                                      answerIndex,
                                                                      "answer_text",
                                                                      content
                                                                    )
                                                                  }
                                                                />
                                                              </div>

                                                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                <div className="space-y-2">
                                                                  <Label className="text-xs">
                                                                    Regions
                                                                  </Label>
                                                                  <div className="space-y-2 max-h-32 overflow-y-auto border rounded p-2">
                                                                    {regions.map(
                                                                      (
                                                                        region
                                                                      ) => (
                                                                        <div
                                                                          key={
                                                                            region.id
                                                                          }
                                                                          className="flex items-center space-x-2"
                                                                        >
                                                                          <Checkbox
                                                                            id={`region-${region.id}-${sectionIndex}-${questionIndex}-${criteriaIndex}-${answerIndex}`}
                                                                            checked={answer.region_ids.includes(
                                                                              region.id
                                                                            )}
                                                                            onCheckedChange={() =>
                                                                              toggleRegion(
                                                                                sectionIndex,
                                                                                questionIndex,
                                                                                criteriaIndex,
                                                                                answerIndex,
                                                                                region.id
                                                                              )
                                                                            }
                                                                          />
                                                                          <Label
                                                                            htmlFor={`region-${region.id}-${sectionIndex}-${questionIndex}-${criteriaIndex}-${answerIndex}`}
                                                                            className="text-xs cursor-pointer"
                                                                          >
                                                                            {
                                                                              region.name
                                                                            }
                                                                          </Label>
                                                                        </div>
                                                                      )
                                                                    )}
                                                                  </div>
                                                                  <div className="flex flex-wrap gap-1">
                                                                    {answer.region_ids.map(
                                                                      (
                                                                        regionId
                                                                      ) => {
                                                                        const region =
                                                                          regions.find(
                                                                            (
                                                                              r
                                                                            ) =>
                                                                              r.id ===
                                                                              regionId
                                                                          );
                                                                        return region ? (
                                                                          <Badge
                                                                            key={
                                                                              regionId
                                                                            }
                                                                            variant="secondary"
                                                                            className="text-xs"
                                                                          >
                                                                            {
                                                                              region.name
                                                                            }
                                                                          </Badge>
                                                                        ) : null;
                                                                      }
                                                                    )}
                                                                  </div>
                                                                </div>

                                                                <div className="space-y-2">
                                                                  <Label className="text-xs">
                                                                    Screen Types
                                                                  </Label>
                                                                  <div className="space-y-2 max-h-32 overflow-y-auto border rounded p-2">
                                                                    {screenTypes.map(
                                                                      (
                                                                        screenType
                                                                      ) => (
                                                                        <div
                                                                          key={
                                                                            screenType.id
                                                                          }
                                                                          className="flex items-center space-x-2"
                                                                        >
                                                                          <Checkbox
                                                                            id={`screentype-${screenType.id}-${sectionIndex}-${questionIndex}-${criteriaIndex}-${answerIndex}`}
                                                                            checked={answer.screen_type_ids.includes(
                                                                              screenType.id
                                                                            )}
                                                                            onCheckedChange={() =>
                                                                              toggleScreenType(
                                                                                sectionIndex,
                                                                                questionIndex,
                                                                                criteriaIndex,
                                                                                answerIndex,
                                                                                screenType.id
                                                                              )
                                                                            }
                                                                          />
                                                                          <Label
                                                                            htmlFor={`screentype-${screenType.id}-${sectionIndex}-${questionIndex}-${criteriaIndex}-${answerIndex}`}
                                                                            className="text-xs cursor-pointer"
                                                                          >
                                                                            {
                                                                              screenType.name
                                                                            }
                                                                          </Label>
                                                                        </div>
                                                                      )
                                                                    )}
                                                                  </div>
                                                                  <div className="flex flex-wrap gap-1">
                                                                    {answer.screen_type_ids.map(
                                                                      (
                                                                        screenTypeId
                                                                      ) => {
                                                                        const screenType =
                                                                          screenTypes.find(
                                                                            (
                                                                              st
                                                                            ) =>
                                                                              st.id ===
                                                                              screenTypeId
                                                                          );
                                                                        return screenType ? (
                                                                          <Badge
                                                                            key={
                                                                              screenTypeId
                                                                            }
                                                                            variant="secondary"
                                                                            className="text-xs"
                                                                          >
                                                                            {
                                                                              screenType.name
                                                                            }
                                                                          </Badge>
                                                                        ) : null;
                                                                      }
                                                                    )}
                                                                  </div>
                                                                </div>
                                                              </div>

                                                              <div className="flex justify-between items-center">
                                                                {/* <div className="space-y-2">
                                                                  <Label className="text-xs">
                                                                    Order
                                                                  </Label>
                                                                  <Input
                                                                    type="number"
                                                                    value={
                                                                      answer.order
                                                                    }
                                                                    onChange={(
                                                                      e
                                                                    ) =>
                                                                      updateAnswer(
                                                                        sectionIndex,
                                                                        questionIndex,
                                                                        criteriaIndex,
                                                                        answerIndex,
                                                                        "order",
                                                                        e.target
                                                                          .value
                                                                      )
                                                                    }
                                                                    min="1"
                                                                    className="text-sm w-20"
                                                                  />
                                                                </div> */}
                                                                {criteria
                                                                  .answers
                                                                  .length >
                                                                  1 && (
                                                                  <Button
                                                                    type="button"
                                                                    variant="destructive"
                                                                    size="sm"
                                                                    onClick={() =>
                                                                      removeAnswer(
                                                                        sectionIndex,
                                                                        questionIndex,
                                                                        criteriaIndex,
                                                                        answerIndex
                                                                      )
                                                                    }
                                                                  >
                                                                    <Trash2 className="w-4 h-4" />
                                                                  </Button>
                                                                )}
                                                              </div>
                                                            </div>
                                                          </Card>
                                                        )
                                                      )}

                                                    <Button
                                                      type="button"
                                                      onClick={() =>
                                                        addAnswer(
                                                          sectionIndex,
                                                          questionIndex,
                                                          criteriaIndex
                                                        )
                                                      }
                                                      size="sm"
                                                      variant="outline"
                                                      className="w-full"
                                                    >
                                                      <Plus className="w-4 h-4 mr-2" />
                                                      Add Answer
                                                    </Button>
                                                  </div>
                                                </CardContent>
                                              </CollapsibleContent>
                                            </Collapsible>
                                          </Card>
                                        )
                                      )}
                                    </div>
                                  </CardContent>
                                </CollapsibleContent>
                              </Collapsible>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {editing ? "Update Condition" : "Create Condition"}
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default ConditionForm;
