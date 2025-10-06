import { apiClient } from '@/lib/api-client'
import React from 'react'
import AdministratorForm from '../../components/administrator-form'
import type { Administrator, AdministratorFormData } from '../../types'

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

// Define server action separately
const updateAdministrator = async (id: string, data: AdministratorFormData) => {
  'use server'
  // Handle updating administrator data
  await apiClient.put(`administrators/${id}`, data)
}

const EditAdministratorPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const {id} = await params;
  // Removed type argument from get method
  const administrator = await apiClient.get(`administrators/${id}`)

  return (
    <div>
      <AdministratorForm 
        administrator={administrator as Administrator}
        onSave={updateAdministrator.bind(null, id)}
      />
    </div>
  )
}

export default EditAdministratorPage