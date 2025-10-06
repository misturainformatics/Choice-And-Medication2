export interface Frequency {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Severity {
  id: number;
  name: string;
  description: string | null;
  level: number;
  created_at: string;
  updated_at: string;
}

export interface SideEffectAction {
  id: number;
  text: string;
  created_at: string;
  updated_at: string;
}

export interface SideEffect {
  id: number;
  name: string;
  description: string | null;
  frequency_id: number | null;
  frequency?: Frequency | null;
  severity: string;
  action: string | null;
  created_at: string;
  updated_at: string;
}

export interface SideEffectFormData {
  id?: number;
  name: string;
  description: string;
  frequency_id: number | null;
  severity: string;
  action: string;
}

export interface FrequencyFormData {
  id?: number;
  name: string;
  description: string;
}

export interface SeverityFormData {
  id?: number;
  name: string;
  description: string;
  level: number;
}

export interface SideEffectActionFormData {
  id?: number;
  text: string;
  description: string;
}

export interface SideEffectFormProps {
  sideEffect?: SideEffect;
  onSave: (formData: SideEffectFormData) => Promise<SideEffect>;
}

// Interface for paginated responses
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    first_page: number;
    first_page_url: string;
    last_page_url: string;
    next_page_url: string | null;
    prev_page_url: string | null;
  };
}