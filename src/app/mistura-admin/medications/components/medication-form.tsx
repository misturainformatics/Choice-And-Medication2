// components/MedicationForm.tsx
"use client";

import { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PlusCircle,
  Trash2,
  Save,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import { toast } from "sonner"
import { Answer, Criteria, Question, Section, MedicationFormData, MedicationFormProps } from '../types';
import { MultiSelect } from '@/components/ui/multi-select';
import TiptapEditor from '../../components/tiptap-editor';


/**
 * MedicationForm component for creating and editing medication data.
 * It handles nested data structures for sections, questions, criteria, and answers.
 */
export function MedicationForm({
  medication,
  regions,
  screenTypes,
  conditions,
  drugClasses,
  onSave
}: MedicationFormProps) {
  // State to manage the entire form data

  const [formData, setFormData] = useState<MedicationFormData>({
    name: '',
    description: '',
    condition_ids: [],
    drug_class_ids: [],
    sections: []
  });
  const [editing, setEditing] = useState(false);

  // Helper function to map medication data to form data structure
  const mapMedicationToFormData = (med: MedicationFormProps['medication']): MedicationFormData => {
    return {
      name: med?.name || '',
      description: med?.description || '',
      condition_ids: med?.condition_ids || [],
      drug_class_ids: med?.drug_class_ids || [],
      sections: med?.sections?.map(section => ({
        name: section.name,
        description: section.description || '',
        order: section.order,
        questions: section.questions?.map(question => ({
          question_text: question.question_text,
          order: question.order,
          related_medication_ids: question.related_medication_ids || [],
          criteria: question.criteria?.map(criteria => ({
            name: criteria.name,
            description: criteria.description || '',
            order: criteria.order,
            answers: criteria.answers?.map(answer => ({
              answer_text: answer.answer_text,
              region_ids: answer.region_ids || [],
              screen_type_ids: answer.screen_type_ids || [],
              order: answer.order
            })) || []
          })) || []
        })) || []
      })) || []
    };
  };

  useEffect(() => {
    if (medication) {
      setFormData(mapMedicationToFormData(medication));
      setEditing(true);
      // Open the first section by default when editing
      if (medication.sections && medication.sections.length > 0) {
        setOpenSection("section-0");
      }
    }
  }, [medication]);

  // States to manage the open/closed state of accordions for sections, questions, and criteria
  const [openSection, setOpenSection] = useState<string | undefined>(undefined);
  const [openQuestion, setOpenQuestion] = useState<string | undefined>(undefined);
  const [openCriteria, setOpenCriteria] = useState<string | undefined>(undefined);

  // State to manage the submission status of the form
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles changes to the main medication fields (name, description).
   * @param field The field name to update.
   * @param value The new value for the field.
   */
  const handleMedicationChange = (field: keyof MedicationFormData, value: string | number[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  /**
   * Adds a new section to the medication form data.
   * Automatically opens the newly added section.
   */
  const addSection = () => {
    const newSection: Section = {
      name: '',
      description: '',
      order: formData.sections.length + 1,
      questions: []
    };

    setFormData(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));

    // Open the new section
    const newSectionIndex = formData.sections.length;
    setTimeout(() => {
      setOpenSection(`section-${newSectionIndex}`);
    }, 0);
  };

  /**
   * Removes a section from the medication form data.
   * Closes the accordion if the removed section was open.
   * @param sectionIndex The index of the section to remove.
   */
  const removeSection = (sectionIndex: number) => {
    setFormData(prev => ({
      ...prev,
      sections: prev.sections.filter((_, index) => index !== sectionIndex)
    }));

    // Close accordion if the removed section was open
    if (openSection === `section-${sectionIndex}`) {
      setOpenSection(undefined);
    }
  };

  /**
   * Updates a specific field of a section.
   * @param sectionIndex The index of the section to update.
   * @param field The field name to update within the section.
   * @param value The new value for the field.
   */
  const updateSection = (sectionIndex: number, field: keyof Section, value: string | number) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        [field]: value
      };
      return {
        ...prev,
        sections: updatedSections
      };
    });
  };

  /**
   * Adds a new question to a specific section.
   * Automatically opens the newly added question.
   * @param sectionIndex The index of the section to add the question to.
   */
  const addQuestion = (sectionIndex: number) => {
    const newQuestion: Question = {
      question_text: '',
      order: formData.sections[sectionIndex].questions.length + 1,
      related_medication_ids: [],
      criteria: []
    };

    setFormData(prev => {
      const updatedSections = [...prev.sections];
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: [...updatedSections[sectionIndex].questions, newQuestion]
      };
      return {
        ...prev,
        sections: updatedSections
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
   * Closes the accordion if the removed question was open.
   * @param sectionIndex The index of the section containing the question.
   * @param questionIndex The index of the question to remove.
   */
  const removeQuestion = (sectionIndex: number, questionIndex: number) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedSections[sectionIndex].questions.filter((_, index) => index !== questionIndex)
      };
      return {
        ...prev,
        sections: updatedSections
      };
    });

    // Close accordion if the removed question was open
    if (openQuestion === `section-${sectionIndex}-question-${questionIndex}`) {
      setOpenQuestion(undefined);
    }
  };

  /**
   * Updates a specific field of a question within a section.
   * Handles special case for `related_medication_ids` which is an array.
   * @param sectionIndex The index of the section containing the question.
   * @param questionIndex The index of the question to update.
   * @param field The field name to update within the question.
   * @param value The new value for the field.
   */
  const updateQuestion = (
    sectionIndex: number,
    questionIndex: number,
    field: keyof Question,
    value: string | number | number[]
  ) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];

      if (field === 'related_medication_ids') {
        updatedQuestions[questionIndex] = {
          ...updatedQuestions[questionIndex],
          [field]: value as number[]
        };
      } else {
        updatedQuestions[questionIndex] = {
          ...updatedQuestions[questionIndex],
          [field]: value
        };
      }

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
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
    const newCriteria: Criteria = {
      name: '',
      description: '',
      order: formData.sections[sectionIndex].questions[questionIndex].criteria.length + 1,
      answers: [{
        answer_text: '',
        region_ids: [],
        screen_type_ids: [],
        order: 1
      }]
    };

    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: [...updatedQuestions[questionIndex].criteria, newCriteria]
      };
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };
      return {
        ...prev,
        sections: updatedSections
      };
    });

    // Close all criteria for this question and open the new one
    const newCriteriaIndex = formData.sections[sectionIndex].questions[questionIndex].criteria.length;
    setTimeout(() => {
      setOpenCriteria(`section-${sectionIndex}-question-${questionIndex}-criteria-${newCriteriaIndex}`);
    }, 0);
  };

  /**
   * Removes criteria from a specific question within a section.
   * Closes the accordion if the removed criteria was open.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria to remove.
   */
  const removeCriteria = (sectionIndex: number, questionIndex: number, criteriaIndex: number) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedQuestions[questionIndex].criteria.filter((_, index) => index !== criteriaIndex)
      };
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };
      return {
        ...prev,
        sections: updatedSections
      };
    });

    // Close accordion if the removed criteria was open
    if (openCriteria === `section-${sectionIndex}-question-${questionIndex}-criteria-${criteriaIndex}`) {
      setOpenCriteria(undefined);
    }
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
    field: keyof Criteria,
    value: string | number
  ) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        [field]: value
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
      };
    });
  };

  /**
   * Adds a new answer to specific criteria within a question and section.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param criteriaIndex The index of the criteria.
   */
  const addAnswer = (sectionIndex: number, questionIndex: number, criteriaIndex: number) => {
    const newAnswer: Answer = {
      answer_text: '',
      region_ids: [],
      screen_type_ids: [],
      order: formData.sections[sectionIndex].questions[questionIndex].criteria[criteriaIndex].answers.length + 1
    };

    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers.push(newAnswer);
      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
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
  const removeAnswer = (sectionIndex: number, questionIndex: number, criteriaIndex: number, answerIndex: number) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers.splice(answerIndex, 1);

      // Reorder remaining answers
      const reorderedAnswers = updatedAnswers.map((answer, index) => ({
        ...answer,
        order: index + 1
      }));

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: reorderedAnswers
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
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
    field: keyof Answer,
    value: string | number[]
  ) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        [field]: value
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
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
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];
      const currentRegionIds = [...(updatedAnswers[answerIndex].region_ids || [])];

      const regionIndex = currentRegionIds.indexOf(regionId);
      if (regionIndex > -1) {
        currentRegionIds.splice(regionIndex, 1);
      } else {
        currentRegionIds.push(regionId);
      }

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        region_ids: currentRegionIds
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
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
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const updatedCriteria = [...updatedQuestions[questionIndex].criteria];
      const updatedAnswers = [...updatedCriteria[criteriaIndex].answers];
      const currentScreenTypeIds = [...(updatedAnswers[answerIndex].screen_type_ids || [])];

      const typeIndex = currentScreenTypeIds.indexOf(screenTypeId);
      if (typeIndex > -1) {
        currentScreenTypeIds.splice(typeIndex, 1);
      } else {
        currentScreenTypeIds.push(screenTypeId);
      }

      updatedAnswers[answerIndex] = {
        ...updatedAnswers[answerIndex],
        screen_type_ids: currentScreenTypeIds
      };

      updatedCriteria[criteriaIndex] = {
        ...updatedCriteria[criteriaIndex],
        answers: updatedAnswers
      };

      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        criteria: updatedCriteria
      };

      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };

      return {
        ...prev,
        sections: updatedSections
      };
    });
  };

  /**
   * Toggles the selection of a related medication for a specific question.
   * Adds or removes the medication ID from the `related_medication_ids` array.
   * @param sectionIndex The index of the section.
   * @param questionIndex The index of the question.
   * @param topicId The ID of the medication to toggle.
   */
  /* const toggleRelatedMedication = (
    sectionIndex: number, 
    questionIndex: number, 
    topicId: number
  ) => {
    setFormData(prev => {
      const updatedSections = [...prev.sections];
      const updatedQuestions = [...updatedSections[sectionIndex].questions];
      const currentTopicIds = [...updatedQuestions[questionIndex].related_medication_ids];
      
      const topicIndex = currentTopicIds.indexOf(topicId);
      if (topicIndex > -1) {
        currentTopicIds.splice(topicIndex, 1);
      } else {
        currentTopicIds.push(topicId);
      }
      
      updatedQuestions[questionIndex] = {
        ...updatedQuestions[questionIndex],
        related_medication_ids: currentTopicIds
      };
      
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        questions: updatedQuestions
      };
      
      return {
        ...prev,
        sections: updatedSections
      };
    });
  }; */

  /**
   * Handles the form submission.
   * Calls the `onSave` prop with the current form data and shows a toast notification.
   */
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      console.log("🚀 ~ handleSave ~ formData:", formData)
      await onSave(formData);
      toast("Success", {
        description: "Medication created successfully",
      });
    } catch (error: unknown) {
      let errorMessage = "Failed to save medication. Please try again.";

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'object' && error !== null && 'message' in error) {
        errorMessage = String((error as { message: unknown }).message);
      }

      toast.error("Error", {
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="">
      <Card className='border-0 shadow-none'>
        <CardHeader className=''>
          <CardTitle className='text-2xl font-bold'>{editing ? 'Edit' : 'Create New'} Medication</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Medication Info */}
          <div className="space-y-2">
            <Label htmlFor="medicationName">Medication Name *</Label>
            <Input
              id="medicationName"
              value={formData.name}
              onChange={(e) => handleMedicationChange('name', e.target.value)}
              placeholder="Enter medication name"
              required
              className='border-purple-300 border-2'
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="medicationDescription">Description</Label>

            <TiptapEditor
              content={formData.description}
              onChange={(content) => handleMedicationChange('description', content)}
            />
          </div>

          <Accordion type="single" collapsible className="w-full border rounded-md">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg p-4">Related Conditions and Drug Classes</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 p-1">
                  <div className="space-y-2">
                    <Label>Conditions</Label>
                    <MultiSelect
                      options={conditions.map(c => ({ label: c.name, value: c.id.toString() }))}
                      onValueChange={(values) => handleMedicationChange('condition_ids', values.map(Number))}
                      defaultValue={formData.condition_ids.map(String)}
                      placeholder="Select conditions"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Drug Classes</Label>
                    <MultiSelect
                      options={drugClasses.map(dc => ({ label: dc.name, value: dc.id.toString() }))}
                      onValueChange={(values) => handleMedicationChange('drug_class_ids', values.map(Number))}
                      defaultValue={formData.drug_class_ids.map(String)}
                      placeholder="Select drug classes"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Sections */}
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-gray-400 p-2 rounded-md border-2 border-amber-100">
              <h3 className="text-lg font-medium ">Sections</h3>
              <Button
                variant="outline"
                onClick={addSection}
                className="flex items-center gap-2"
                disabled={formData.sections.length >= 20} // Limit sections to 20
              >
                <PlusCircle className="h-4 w-4" />
                Add Section
              </Button>
            </div>

            {formData.sections.length >= 20 && (
              <p className="text-sm text-muted-foreground">
                Maximum of 20 sections reached
              </p>
            )}

            {/* Accordion for managing sections */}
            <Accordion
              type="single"
              collapsible
              value={openSection}
              onValueChange={setOpenSection}
              className="space-y-2"
            >
              {formData.sections.map((section, sectionIndex) => {
                const sectionKey = `section-${sectionIndex}`;
                const isExpanded = openSection === sectionKey;

                return (
                  <AccordionItem key={sectionIndex} value={sectionKey}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4 border-b-2 border-amber-100">
                        <div className="flex items-center gap-2 ">
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4" /> // Icon for expanded state
                          ) : (
                            <ChevronRight className="h-4 w-4" /> // Icon for collapsed state
                          )}
                          <span className="font-medium">
                            {section.name || `Section ${sectionIndex + 1}`}
                          </span>
                          {section.name && (
                            <Badge variant="secondary" className="text-xs">
                              #{section.order}
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent accordion from toggling
                            removeSection(sectionIndex);
                          }}
                        >
                          <Trash2 className="h-4 w-4" color='red' />
                        </Button>
                      </div>
                    </AccordionTrigger>
                    {/* The section content */}
                    <AccordionContent>
                      <div className="space-y-4 p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Section Name *</Label>
                            <Input
                              value={section.name}
                              onChange={(e) => updateSection(sectionIndex, 'name', e.target.value)}
                              placeholder="Enter section name"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Order</Label>
                            <Input
                              type="number"
                              min="1"
                              value={section.order}
                              onChange={(e) => updateSection(sectionIndex, 'order', parseInt(e.target.value) || 1)}
                            />
                          </div>
                        </div>

                        {/* <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            value={section.description}
                            onChange={(e) => updateSection(sectionIndex, 'description', e.target.value)}
                            placeholder="Enter section description"
                            rows={2}
                          />
                        </div> */}

                        {/* Questions */}
                        <div className=" bg-gray-300 p-1 border-2 rounded-md">
                          <div className="flex items-center justify-between ">
                            <h4 className="font-medium font-gray-100">Questions</h4>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => addQuestion(sectionIndex)}
                              className="flex items-center gap-1"
                            >
                              <PlusCircle className="h-3 w-3" />
                              Add Question
                            </Button>
                          </div>

                          {/* Accordion for managing questions within a section */}
                          <Accordion
                            type="single"
                            collapsible
                            value={openQuestion}
                            onValueChange={setOpenQuestion}
                            className="space-y-3"
                          >
                            {section.questions.map((question, questionIndex) => {
                              const questionKey = `section-${sectionIndex}-question-${questionIndex}`;
                              const isQuestionExpanded = openQuestion === questionKey;

                              return (
                                <AccordionItem key={questionIndex} value={questionKey} className="border-muted">
                                  <AccordionTrigger className="p-4 hover:no-underline">
                                    <div className="flex items-center justify-between w-full">
                                      <div className="flex items-center gap-2">
                                        {isQuestionExpanded ? (
                                          <ChevronDown className="h-4 w-4" />
                                        ) : (
                                          <ChevronRight className="h-4 w-4" />
                                        )}
                                        <span className="font-medium">
                                          {question.question_text || `Question ${questionIndex + 1}`}
                                        </span>
                                        <Badge variant="outline" className="text-xs">
                                          #{question.order}
                                        </Badge>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeQuestion(sectionIndex, questionIndex);
                                        }}
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </AccordionTrigger>
                                  {/* The question content */}
                                  <AccordionContent>
                                    <div className="p-4 space-y-4">
                                      <div className="space-y-2">
                                        <Label>Question Text *</Label>
                                        <Textarea
                                          value={question.question_text}
                                          onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'question_text', e.target.value)}
                                          placeholder="Enter question text"
                                          rows={2}
                                          required
                                        />
                                      </div>

                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* <div className="space-y-2">
                                          <Label>Order</Label>
                                          <Input
                                            type="number"
                                            min="1"
                                            value={question.order}
                                            onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'order', parseInt(e.target.value) || 1)}
                                          />
                                        </div> */}
                                        {/* <div className="space-y-2">
                                        <Label>Related Medications</Label>
                                        <div className="flex flex-wrap gap-2">
                                          {medications?.map(medication => (
                                            <Badge
                                              key={medication.id}
                                              variant={question.related_medication_ids.includes(medication.id) ? "default" : "outline"}
                                              className="cursor-pointer"
                                              onClick={() => toggleRelatedMedication(sectionIndex, questionIndex, medication.id)}
                                            >
                                              {medication.name}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div> */}
                                      </div>

                                      {/* Criteria */}
                                      <div className="space-y-4 bg-gray-200 p-2">
                                        <div className="flex items-center justify-between">
                                          <h5 className="font-medium">Criteria & Answers</h5>
                                          <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => addCriteria(sectionIndex, questionIndex)}
                                            className="flex items-center gap-1"
                                          >
                                            <PlusCircle className="h-3 w-3" />
                                            Add Criteria
                                          </Button>
                                        </div>

                                        {/* Accordion for managing criteria within a question */}
                                        <Accordion
                                          type="single"
                                          collapsible
                                          value={openCriteria}
                                          onValueChange={setOpenCriteria}
                                          className="space-y-3"
                                        >
                                          {question.criteria.map((criteria, criteriaIndex) => {
                                            const criteriaKey = `section-${sectionIndex}-question-${questionIndex}-criteria-${criteriaIndex}`;
                                            const isCriteriaExpanded = openCriteria === criteriaKey;

                                            return (
                                              <AccordionItem key={criteriaIndex} value={criteriaKey} className="bg-muted">
                                                <AccordionTrigger className="p-3 hover:no-underline">
                                                  <div className="flex items-center justify-between w-full">
                                                    <div className="flex items-center gap-2">
                                                      {isCriteriaExpanded ? (
                                                        <ChevronDown className="h-4 w-4" />
                                                      ) : (
                                                        <ChevronRight className="h-4 w-4" />
                                                      )}
                                                      <span className="font-medium text-sm">
                                                        {criteria.name || `Criteria ${criteriaIndex + 1}`}
                                                      </span>
                                                      <Badge variant="outline" className="text-xs">
                                                        #{criteria.order}
                                                      </Badge>
                                                    </div>
                                                    <Button
                                                      variant="ghost"
                                                      size="sm"
                                                      onClick={(e) => {
                                                        e.stopPropagation();
                                                        removeCriteria(sectionIndex, questionIndex, criteriaIndex);
                                                      }}
                                                    >
                                                      <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                  </div>
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                  <div className="p-3 space-y-3">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                      <div className="space-y-2">
                                                        <Label className="text-xs">Criteria Name *</Label>
                                                        <Input
                                                          value={criteria.name}
                                                          onChange={(e) => updateCriteria(sectionIndex, questionIndex, criteriaIndex, 'name', e.target.value)}
                                                          placeholder="Enter criteria name"
                                                          className="text-sm"
                                                          required
                                                        />
                                                      </div>
                                                      <div className="space-y-2">
                                                        <Label className="text-xs">Order</Label>
                                                        <Input
                                                          type="number"
                                                          min="1"
                                                          value={criteria.order}
                                                          onChange={(e) => updateCriteria(sectionIndex, questionIndex, criteriaIndex, 'order', parseInt(e.target.value) || 1)}
                                                          className="text-sm"
                                                        />
                                                      </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                      <Label className="text-xs">Description</Label>
                                                      <Textarea
                                                        value={criteria.description}
                                                        onChange={(e) => updateCriteria(sectionIndex, questionIndex, criteriaIndex, 'description', e.target.value)}
                                                        placeholder="Enter criteria description"
                                                        rows={2}
                                                        className="text-sm"
                                                      />
                                                    </div>

                                                    {/* Answers */}
                                                    <div className="space-y-1 bg-gray-50">
                                                      <div className="flex items-center justify-between">
                                                        <h6 className="text-md font-semibold">Answers</h6>
                                                        <Button
                                                          variant="outline"
                                                          size="sm"
                                                          onClick={() => addAnswer(sectionIndex, questionIndex, criteriaIndex)}
                                                          className="flex items-center gap-1"
                                                        >
                                                          <PlusCircle className="h-3 w-3" />
                                                          Add Answer
                                                        </Button>
                                                      </div>

                                                      <div className="space-y-4">
                                                        {Array.isArray(criteria.answers) && criteria.answers.map((answer, answerIndex) => (
                                                          <Card key={answerIndex} className="p-3">
                                                            <div className="space-y-3">
                                                              <div className="space-y-2">
                                                                <Label className="text-xs">Answer Text *</Label>
                                                                {/* <Textarea
                                                                  value={answer.answer_text}
                                                                  onChange={(e) => updateAnswer(sectionIndex, questionIndex, criteriaIndex, answerIndex, 'answer_text', e.target.value)}
                                                                  placeholder="Enter answer text"
                                                                  rows={3}
                                                                  className="text-sm"
                                                                  required
                                                                /> */}
                                                                <TiptapEditor 
                                                                  content={answer.answer_text}
                                                                  onChange={(content) => updateAnswer(sectionIndex, questionIndex, criteriaIndex, answerIndex, 'answer_text', content)}
                                                                />
                                                              </div>

                                                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                <div className="space-y-3">
                                                                  <Label className="text-xs">Regions</Label>
                                                                  <div className="flex flex-wrap gap-2">
                                                                    {regions.map(region => (
                                                                      <Badge
                                                                        key={region.id}
                                                                        variant={answer.region_ids?.includes(region.id) ? "default" : "outline"}
                                                                        className="cursor-pointer text-xs"
                                                                        onClick={() => toggleRegion(sectionIndex, questionIndex, criteriaIndex, answerIndex, region.id)}
                                                                      >
                                                                        {region.name}
                                                                      </Badge>
                                                                    ))}
                                                                  </div>
                                                                </div>

                                                                <div className="space-y-3">
                                                                  <Label className="text-xs">Screen Types</Label>
                                                                  <div className="flex flex-wrap gap-2">
                                                                    {screenTypes.map(screenType => (
                                                                      <Badge
                                                                        key={screenType.id}
                                                                        variant={answer.screen_type_ids?.includes(screenType.id) ? "default" : "outline"}
                                                                        className="cursor-pointer text-xs"
                                                                        onClick={() => toggleScreenType(sectionIndex, questionIndex, criteriaIndex, answerIndex, screenType.id)}
                                                                      >
                                                                        {screenType.name}
                                                                      </Badge>
                                                                    ))}
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>

                                                            {/* Button to remove an answer, only visible if there's more than one answer */}
                                                            {criteria.answers.length > 1 && (
                                                              <div className="mt-2 flex justify-end">
                                                                <Button
                                                                  variant="ghost"
                                                                  size="sm"
                                                                  onClick={() => removeAnswer(sectionIndex, questionIndex, criteriaIndex, answerIndex)}
                                                                >
                                                                  <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                              </div>
                                                            )}
                                                          </Card>
                                                        ))}
                                                      </div>
                                                    </div>
                                                  </div>
                                                </AccordionContent>
                                              </AccordionItem>
                                            );
                                          })}
                                        </Accordion>
                                      </div>
                                    </div>
                                  </AccordionContent>
                                </AccordionItem>
                              );
                            })}
                          </Accordion>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              {isSubmitting ? 'Saving...' : (medication ? 'Save Changes' : 'Create Medication')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
