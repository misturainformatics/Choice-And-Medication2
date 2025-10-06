export interface Administrator {
  id?: number;
  firstname: string;
  lastname: string;
  email: string;
  admin_type: 'Admin' | 'Editor' | 'Developer';
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}

export interface AdministratorFormProps {
  administrator?: Administrator;
  onSave: (data: AdministratorFormData) => Promise<void>;
}

export interface AdministratorFormData {
  firstname: string;
  lastname: string;
  email: string;
  password?: string;
  admin_type: 'Admin' | 'Editor' | 'Developer';
  email_verified_at?: string | null;
}