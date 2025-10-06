export interface FactSheetCategory {
  id: number;
  name: string;
  description: string;
  status: boolean;
  created_at: string;
  updated_at: string;
}

export interface FactSheetCategory {
  id: number;
  name: string;
  description: string;
  status: boolean;
}

export interface FactSheetAnswer {
  id: number;
  answer: string;
  fact_sheet_question_id: number;
  important: boolean;
  order: number;
}

export interface FactSheetQuestion {
  id: number;
  question: string;
  fact_sheet_id?: number;
  order: number;
  answers?: FactSheetAnswer[];
}

export interface FactSheet {
  id?: number;
  title: string;
  sub_text: string;
  summary: string;
  fact_sheet_category_id: number;
  status: boolean;
  file?: string;
  questions?: FactSheetQuestion[];
}