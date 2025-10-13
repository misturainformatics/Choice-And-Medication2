import React from 'react'

import { apiClient } from '@/lib/api-client'
import type { AdministratorFormData } from '../types'
import AdministratorForm from '../components/administrator-form'
import AdminPageMenu from '../../components/admin-page-menu'

// Define server action separately
const createAdministrator = async (data: AdministratorFormData) => {
  'use server'
  // Handle saving administrator data
  await apiClient.post('administrators', data)
}

const NewAdministratorPage = async () => {
  return (
    <div>
      <AdminPageMenu
          subtitle="Manage Administrators"
          title="Add New Administrator"
        />
      <AdministratorForm onSave={createAdministrator} />
    </div>
  )
}

export default NewAdministratorPage