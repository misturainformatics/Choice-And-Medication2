export interface MedicationFormData {
  id?: number;
  name: string;
  description: string;
  condition_ids: number[];
  drug_class_ids: number[];
  sections: Section[];
}

export interface Section {
  name: string;
  description: string;
  order: number;
  questions: Question[];
}

export interface Question {
  question_text: string;
  order: number;
  related_medication_ids: number[];
  criteria: Criteria[];
}

export interface Criteria {
  name: string;
  description: string;
  order: number;
  answers: Answer[];
}

export interface Answer {
  answer_text: string;
  region_ids: number[];
  screen_type_ids: number[];
  order: number;
}

export interface Medication {
  id: number;
  name: string;
  description: string | null;
  condition_ids?: number[];
  drug_class_ids?: number[];
  sections?: Section[]; // Make sections optional as it might not always be loaded
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: {
    url: string | null;
    label: string;
    active: boolean;
  }[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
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

export interface Condition {
  id: number;
  name: string;
  description: string | null;
}

export interface DrugClass {
  id: number;
  name: string;
  description: string | null;
}

export interface MedicationFormProps {
  medications?: Medication[];
  medication?: Medication;
  regions: Region[];
  screenTypes: ScreenType[];
  conditions: Condition[];
  drugClasses: DrugClass[];
  onSave: (formData: MedicationFormData) => Promise<Medication>;
}
