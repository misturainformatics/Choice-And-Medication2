"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Plus,
  Trash2,
  FileText,
  Loader2,
  Save,
  AlertCircle,
} from "lucide-react";
import { apiClient } from "@/lib/api-client";
import TiptapEditor from "../../components/tiptap-editor";
import { FactSheet, FactSheetAnswer, FactSheetCategory, FactSheetQuestion } from "../types";





interface FactSheetFormProps {
  categories: FactSheetCategory[];
  factSheet?: FactSheet;
  isEdit?: boolean;
}

const FactSheetForm = ({
  categories,
  factSheet,
  isEdit = false,
}: FactSheetFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [contentType, setContentType] = useState<"file" | "questions" | null>(
    null
  );
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const [formData, setFormData] = useState<FactSheet>({
    title: factSheet?.title || "",
    sub_text: factSheet?.sub_text || "",
    summary: factSheet?.summary || "",
    fact_sheet_category_id: factSheet?.fact_sheet_category_id || 0,
    status: factSheet?.status ?? true,
    file: factSheet?.file || "",
    questions: factSheet?.questions || [],
  });

  // Validation function
  const validateForm = useCallback((): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.title.trim()) {
      errors.title = "Title is required";
    }

    if (!formData.sub_text.trim()) {
      errors.sub_text = "Sub text is required";
    }

    if (formData.fact_sheet_category_id === 0) {
      errors.fact_sheet_category_id = "Please select a category";
    }

    // For new fact sheets, require either file or questions/answers (but not both)
    if (!factSheet?.id) {
      if (!contentType) {
        errors.contentType =
          "Please choose either file upload or questions/answers";
      } else if (contentType === "file" && !selectedFile) {
        errors.file = "File is required when file upload is selected";
      } else if (
        contentType === "questions" &&
        (!formData.questions || formData.questions.length === 0)
      ) {
        errors.questions =
          "At least one question is required when questions/answers is selected";
      }
    }

    // Validate questions and answers
    formData.questions?.forEach((question, qIndex) => {
      if (!question.question.trim()) {
        errors[`question_${qIndex}`] = `Question ${qIndex + 1} cannot be empty`;
      }

      question.answers?.forEach((answer, aIndex) => {
        if (!answer.answer.trim()) {
          errors[`answer_${qIndex}_${aIndex}`] = `Answer ${
            aIndex + 1
          } in Question ${qIndex + 1} cannot be empty`;
        }
      });
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData, selectedFile, factSheet, contentType]);

  // Clear messages after timeout
  const clearMessages = useCallback(() => {
    setTimeout(() => {
      setError(null);
      setSuccess(null);
    }, 5000);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous messages and validation errors
    setError(null);
    setSuccess(null);
    setValidationErrors({});

    // Validate form before submission
    if (!validateForm()) {
      setError("Please fix the validation errors before submitting.");
      return;
    }

    setIsLoading(true);

    try {
      const url = factSheet ? `fact-sheets/${factSheet.id}` : "fact-sheets";

      // Create FormData for file upload
      const submitData = new FormData();

      // Add form fields with validation
      submitData.append("title", formData.title.trim());
      submitData.append("sub_text", formData.sub_text.trim());
      submitData.append("summary", formData.summary.trim());
      submitData.append(
        "fact_sheet_category_id",
        formData.fact_sheet_category_id.toString()
      );
      submitData.append("status", formData.status ? "1" : "0");

      // Add file if selected
      if (selectedFile) {
        submitData.append("file", selectedFile);
      }

      // Process and validate questions before sending
      if (formData.questions && formData.questions.length > 0) {
        const processedQuestions = formData.questions.map(
          (question, qIndex) => ({
            ...question,
            question: question.question.trim(),
            order: qIndex + 1,
            answers:
              question.answers?.map((answer, aIndex) => ({
                ...answer,
                answer: answer.answer.trim(),
                order: aIndex + 1,
              })) || [],
          })
        );

        submitData.append("questions", JSON.stringify(processedQuestions));

      }

      
      let response;
          
      console.log("🚀 ~ handleSubmit ~ submitData:", submitData);
      if (factSheet) {
        response = await apiClient.put(url, submitData);
      } else {
        response = await apiClient.post(url, submitData);
      }

       // Log response for verification
      console.log("📥 Server response:", {
        status: response.status,
        statusText: response.statusText,
        data: response.data,
      });

      if (!response || response.status < 200 || response.status >= 300) {
        const errorMessage =
          response?.data?.message ||
          response?.statusText ||
          "Failed to save fact sheet";
        throw new Error(errorMessage);
      }

      const successMessage = factSheet
        ? "Fact sheet updated successfully!"
        : "Fact sheet created successfully!";
      setSuccess(successMessage);
      clearMessages();

      if (!factSheet) {
        // Reset form for new fact sheet
        setFormData({
          title: "",
          sub_text: "",
          summary: "",
          fact_sheet_category_id: 0,
          status: true,
          file: "",
          questions: [],
        });
        setSelectedFile(null);
      }

      // Optional: Redirect after success
      setTimeout(() => {
        router.push("/mistura-admin/fact-sheets");
      }, 2000);
    } catch (error) {
      console.error("❌ Form submission error:", error);

      let errorMessage = "An unexpected error occurred";

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (
        typeof error === "object" &&
        error !== null &&
        "message" in error
      ) {
        errorMessage = String(error.message) || JSON.stringify(error);
      }

      setError(errorMessage);
      clearMessages();
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    field: keyof FactSheet,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    if (file) {
      setFormData({ ...formData, file: file.name });
      if (contentType !== "file") {
        setContentType("file");
        // Clear questions when switching to file mode
        setFormData((prev) => ({ ...prev, questions: [] }));
      }
    }
  };

  const addQuestion = () => {
    if (contentType !== "questions") {
      setContentType("questions");
      // Clear file when switching to questions mode
      setSelectedFile(null);
      setFormData((prev) => ({ ...prev, file: "" }));
    }
    const newQuestion: FactSheetQuestion = {
      id: Date.now(),
      question: "",
      fact_sheet_id: formData.id,
      order: (formData.questions?.length || 0) + 1,
      answers: [],
    };
    setFormData({
      ...formData,
      questions: [...(formData.questions || []), newQuestion],
    });
  };

  const removeQuestion = (questionId: number) => {
    setFormData({
      ...formData,
      questions: formData.questions?.filter((q) => q.id !== questionId) || [],
    });
  };

  const updateQuestion = (questionId: number, field: string, value: string) => {
    setFormData({
      ...formData,
      questions:
        formData.questions?.map((q) =>
          q.id === questionId ? { ...q, [field]: value } : q
        ) || [],
    });
  };

  const addAnswer = (questionId: number) => {
    const newAnswer: FactSheetAnswer = {
      id: Date.now(),
      answer: "",
      fact_sheet_question_id: questionId,
      important: false,
      order: 1,
    };

    setFormData({
      ...formData,
      questions:
        formData.questions?.map((q) =>
          q.id === questionId
            ? { ...q, answers: [...(q.answers || []), newAnswer] }
            : q
        ) || [],
    });
  };

  const removeAnswer = (questionId: number, answerId: number) => {
    setFormData({
      ...formData,
      questions:
        formData.questions?.map((q) =>
          q.id === questionId
            ? {
                ...q,
                answers: q.answers?.filter((a) => a.id !== answerId) || [],
              }
            : q
        ) || [],
    });
  };

  const updateAnswer = (
    questionId: number,
    answerId: number,
    field: string,
    value: string | boolean
  ) => {
    setFormData({
      ...formData,
      questions:
        formData.questions?.map((q) =>
          q.id === questionId
            ? {
                ...q,
                answers:
                  q.answers?.map((a) =>
                    a.id === answerId ? { ...a, [field]: value } : a
                  ) || [],
              }
            : q
        ) || [],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <p className="text-red-800 text-sm">{error}</p>
          </CardContent>
        </Card>
      )}

      {success && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-4">
            <p className="text-green-800 text-sm">{success}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Enter fact sheet title"
            className={validationErrors.title ? "border-red-500" : ""}
            required
          />
          {validationErrors.title && (
            <p className="text-red-500 text-sm flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {validationErrors.title}
            </p>
          )}
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <select
            id="category"
            className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
              validationErrors.fact_sheet_category_id ? "border-red-500" : ""
            }`}
            value={formData.fact_sheet_category_id}
            onChange={(e) =>
              handleInputChange(
                "fact_sheet_category_id",
                parseInt(e.target.value)
              )
            }
            required
          >
            <option value={0}>Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {validationErrors.fact_sheet_category_id && (
            <p className="text-red-500 text-sm flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {validationErrors.fact_sheet_category_id}
            </p>
          )}
        </div>
      </div>

      {/* Sub Text */}
      {/* <div className="space-y-2">
        <Label htmlFor="sub_text">Sub Text *</Label>
        <Card className={validationErrors.sub_text ? "border-red-500" : ""}>
          <CardHeader>
            <CardTitle className="text-sm">Rich Text Editor</CardTitle>
            <CardDescription className="text-xs">
              Use the editor below to create detailed sub text with formatting,
              lists, and tables.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TiptapEditor
              content={formData.sub_text}
              onChange={(sub_text) => handleInputChange("sub_text", sub_text)}
            />
          </CardContent>
        </Card>
        {validationErrors.sub_text && (
          <p className="text-red-500 text-sm flex items-center">
            <AlertCircle className="h-4 w-4 mr-1" />
            {validationErrors.sub_text}
          </p>
        )}
      </div> */}

      {/* Sub Text */}
      <div className="space-y-2">
        <Label htmlFor="summary">Sub-text (Optional)</Label>
        <Textarea
          id="summary"
          value={formData.sub_text}
          onChange={(e) => handleInputChange("sub_text", e.target.value)}
          placeholder="Brief summary of the fact sheet (optional)"
          rows={3}
        />
      </div>
      {/* Summary */}
      <div className="space-y-2">
        <Label htmlFor="summary">Summary (Optional)</Label>
        <TiptapEditor
          content={formData.summary}
          onChange={(summary) => handleInputChange("summary", summary)}
        />

        {/* <Textarea
          id="summary"
          value={formData.summary}
          onChange={(e) => handleInputChange("summary", e.target.value)}
          placeholder="Brief summary of the fact sheet (optional)"
          rows={3}
        /> */}
      </div>

      {/* Content Type Selection for New Fact Sheets */}
      {!factSheet?.id && (
        <Card className={validationErrors.contentType ? "border-red-500" : ""}>
          <CardHeader>
            <CardTitle>Content Type *</CardTitle>
            <CardDescription>
              Choose how you want to provide the fact sheet content. You can
              either upload a file or create questions and answers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-4">
              <Button
                type="button"
                variant={contentType === "file" ? "default" : "outline"}
                onClick={() => {
                  setContentType("file");
                  setFormData((prev) => ({ ...prev, questions: [] }));
                }}
                className="flex-1"
              >
                <FileText className="h-4 w-4 mr-2" />
                File Upload
              </Button>
              <Button
                type="button"
                variant={contentType === "questions" ? "default" : "outline"}
                onClick={() => {
                  setContentType("questions");
                  setSelectedFile(null);
                  setFormData((prev) => ({ ...prev, file: "" }));
                }}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                Questions & Answers
              </Button>
            </div>
            {validationErrors.contentType && (
              <p className="text-red-500 text-sm flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {validationErrors.contentType}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* File Upload */}
      {(factSheet?.id || contentType === "file") && (
        <div className="space-y-2">
          <Label htmlFor="file">
            File Upload {!factSheet?.id && "*"}
            {factSheet?.id && " (Optional)"}
          </Label>
          <div className="flex items-center space-x-4">
            <Input
              type="file"
              id="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt"
              className={validationErrors.file ? "border-red-500" : ""}
              disabled={!factSheet?.id && contentType !== "file"}
            />
            {selectedFile && (
              <div className="flex items-center text-sm text-gray-600">
                <FileText className="h-4 w-4 mr-1" />
                {selectedFile.name}
              </div>
            )}
            {formData.file && !selectedFile && (
              <div className="flex items-center text-sm text-gray-600">
                <FileText className="h-4 w-4 mr-1" />
                {formData.file}
              </div>
            )}
          </div>
          {validationErrors.file && (
            <p className="text-red-500 text-sm flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {validationErrors.file}
            </p>
          )}
        </div>
      )}

      {/* Status */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="status"
          checked={formData.status}
          onCheckedChange={(checked: boolean) =>
            handleInputChange("status", checked)
          }
        />
        <Label htmlFor="status">Active</Label>
      </div>

      {/* Questions and Answers Section */}
      {(factSheet?.id || contentType === "questions") && (
        <Card className={validationErrors.questions ? "border-red-500" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Questions & Answers {!factSheet?.id && "*"}</CardTitle>
              <Button
                type="button"
                onClick={addQuestion}
                variant="outline"
                size="sm"
                disabled={!factSheet?.id && contentType !== "questions"}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Question
              </Button>
            </div>
            {validationErrors.questions && (
              <p className="text-red-500 text-sm flex items-center mt-2">
                <AlertCircle className="h-4 w-4 mr-1" />
                {validationErrors.questions}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.questions?.map((question, questionIndex) => (
              <Card key={question.id} className="bg-gray-50">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 mr-4 space-y-2">
                      <Label>Question {questionIndex + 1}</Label>
                      <Input
                        value={question.question}
                        onChange={(e) =>
                          updateQuestion(
                            question.id,
                            "question",
                            e.target.value
                          )
                        }
                        placeholder="Enter your question..."
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={() => removeQuestion(question.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="ml-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm text-gray-600">Answers</Label>
                      <Button
                        type="button"
                        onClick={() => addAnswer(question.id)}
                        variant="outline"
                        size="sm"
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Add Answer
                      </Button>
                    </div>

                    {question.answers?.map((answer, answerIndex) => (
                      <div
                        key={answer.id}
                        className="flex items-start space-x-2"
                      >
                        <div className="flex-1">
                          <Textarea
                            value={answer.answer}
                            onChange={(e) =>
                              updateAnswer(
                                question.id,
                                answer.id,
                                "answer",
                                e.target.value
                              )
                            }
                            placeholder={`Answer ${answerIndex + 1}...`}
                            rows={2}
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            <Checkbox
                              checked={answer.important}
                              onCheckedChange={(checked: boolean) =>
                                updateAnswer(
                                  question.id,
                                  answer.id,
                                  "important",
                                  checked
                                )
                              }
                            />
                            <Label className="text-xs">Important</Label>
                          </div>
                          <Button
                            type="button"
                            onClick={() => removeAnswer(question.id, answer.id)}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Submit Button */}
      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEdit ? "Updating..." : "Creating..."}
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              {isEdit ? "Update Fact Sheet" : "Create Fact Sheet"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default FactSheetForm;
