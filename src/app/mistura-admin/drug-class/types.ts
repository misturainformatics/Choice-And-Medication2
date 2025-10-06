/* export interface DrugClass {
  id: number
  name: string
  description: string | null
  created_at: string
  updated_at: string
} */

export interface DrugClass {
  id?: number;
  name: string;
  created_at?: string;
  description: string;
  medications?: Array<{
    id: number;
    name: string;
    description: string;
    pivot?: {
      description?: string;
    };
  }>;
  qas?: DrugClassQA[];
}

export interface DrugClassQA {
  id: number;
  drug_class_id: number;
  question: string;
  answer: string;
  priority: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  drugClass?: DrugClass;
}

export interface DrugClassFormProps {
  drugClass?: DrugClass;
  onSave: (data: DrugClassFormData) => Promise<void>;
}

export interface DrugClassFormData {
  name: string;
  description: string;
  medication_ids: number[];
  medication_descriptions: Record<number, string>;
}

export interface DrugClassQAFormData {
  drug_class_id: number;
  question: string;
  answer: string;
  priority: number;
  is_active: boolean;
}