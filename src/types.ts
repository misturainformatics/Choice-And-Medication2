export interface SideEffect {
  id: number;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export interface Frequency {
  id: number;
  name: string;
  description: string;
  percentage_range: string;
  created_at?: string;
  updated_at?: string;
}

export interface Severity {
  id: number;
  name: string;
  description: string;
  level: number;
  created_at?: string;
  updated_at?: string;
}

export interface SideEffectAction {
  id: number;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export interface MedicationSideEffect {
  id: number;
  medication_id: number;
  side_effect_id: number;
  frequency_id: number;
  severity_id: number;
  side_effect_action_id: number;
  notes?: string;
  created_at?: string;
  updated_at?: string;
  side_effect?: SideEffect;
  frequency?: Frequency;
  severity?: Severity;
  side_effect_action?: SideEffectAction;
}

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
    previous_page_url: string | null;
    from: number;
    to: number;
  };
}