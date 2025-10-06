export interface ConditionFormData {
  id?: number;
  name: string;
  description: string;
  sections: ConditionSection[];
}

export interface ConditionSection {
  name: string;
  description: string;
  order: number;
  questions: ConditionQuestion[];
}

export interface ConditionQuestion {
  question_text: string;
  order: number;
  criteria: ConditionCriteria[];
}

export interface ConditionCriteria {
  name: string;
  description: string;
  order: number;
  answers: ConditionAnswer[];
}

export interface ConditionAnswer {
  answer_text: string;
  region_ids: number[];
  screen_type_ids: number[];
  order: number;
}

export interface Condition {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
  sections?: ConditionSection[];
}

interface Region {
  id: number;
  name: string;
  description: string | null;
}

export interface ScreenType {
  id: number;
  name: string;
  description: string | null;
}

export interface ConditionFormProps {
  condition?: Condition;
  regions: Region[];
  screenTypes: ScreenType[];
  onSave: (formData: ConditionFormData) => Promise<Condition>;
}