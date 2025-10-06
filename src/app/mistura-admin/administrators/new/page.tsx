import React from 'react'

import { apiClient } from '@/lib/api-client'
import type { AdministratorFormData } from '../types'
import AdministratorForm from '../components/administrator-form'

// Define server action separately
const createAdministrator = async (data: AdministratorFormData) => {
  'use server'
  // Handle saving administrator data
  await apiClient.post('administrators', data)
}

const NewAdministratorPage = async () => {
  return (
    <div>
      <AdministratorForm onSave={createAdministrator} />
    </div>
  )
}

export default NewAdministratorPage