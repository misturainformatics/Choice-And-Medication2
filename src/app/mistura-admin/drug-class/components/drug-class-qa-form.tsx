"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, X } from "lucide-react";
import { toast } from "sonner";
import { DrugClassQA, DrugClassQAFormData } from "../types";
import TiptapEditor from "../../components/tiptap-editor";

interface DrugClassQAFormProps {
  drugClassQA?: DrugClassQA;
  drugClassId: number;
  onSave: (data: DrugClassQAFormData) => Promise<void>;
  onCancel: () => void;
}

const DrugClassQAForm: React.FC<DrugClassQAFormProps> = ({
  drugClassQA,
  drugClassId,
  onSave,
  onCancel
}) => {
  const [formData, setFormData] = useState<DrugClassQAFormData>({
    drug_class_id: drugClassId,
    question: drugClassQA?.question || '',
    answer: drugClassQA?.answer || '',
    priority: drugClassQA?.priority || 1,
    is_active: drugClassQA?.is_active ?? true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.question.trim() || !formData.answer.trim()) {
      toast.error("Please fill in both question and answer");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSave(formData);
      toast.success(drugClassQA ? "Q&A updated successfully" : "Q&A created successfully");
      onCancel(); // Close the form
    } catch (error) {
      console.error("Error saving Q&A:", error);
      toast.error("Failed to save Q&A");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {drugClassQA ? "Edit Q&A" : "Add New Q&A"}
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="question">Question</Label>
            <Input
              id="question"
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              placeholder="Enter the question"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Input
              id="priority"
              type="number"
              min="1"
              max="10"
              value={formData.priority}
              onChange={(e) => setFormData(prev => ({ ...prev, priority: parseInt(e.target.value) || 1 }))}
              placeholder="Enter priority (1-10)"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked === true }))}
            />
            <Label htmlFor="is_active">Active</Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="answer">Answer</Label>
            <TiptapEditor
              content={formData.answer}
              onChange={(content) => setFormData(prev => ({ ...prev, answer: content }))}
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Saving..." : "Save Q&A"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default DrugClassQAForm;