export interface Organisation {
  id: number
  name: string
  portal_url: string
  region_id: number
  analytics_code: string | null
  is_active: boolean
  added_by: number
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  total: number;
  per_page: number;
  last_page: number;
  from?: number;
  to?: number;
}

export interface OrganisationFormData {
  name: string
  portal_url: string
  region_id: number
  analytics_code?: string
  is_active: boolean
  added_by: number
}

export interface OrganisationFormProps {
  initialData?: Organisation | null
  onSubmitSuccess?: () => void
}