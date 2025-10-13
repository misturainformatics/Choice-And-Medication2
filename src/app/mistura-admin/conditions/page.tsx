import { apiClient } from '@/lib/api-client'
import React from 'react'
import ConditionList from './components/condition-list'
import { revalidatePath } from 'next/cache'
import AdminPageMenu from '../components/admin-page-menu'

// Add export const dynamic to force dynamic rendering
export const dynamic = 'force-dynamic'

const ConditionsPage = async () => {
  const conditions = await apiClient.get('conditions')

  const handleDelete = async (id: number) => {
    'use server'
    
    try {
      await apiClient.delete(`conditions/${id}`)
      revalidatePath('/mistura-admin/conditions')
    } catch (err) {
      console.error('Error deleting condition:', err)
      // You might want to handle this error differently in production
      throw new Error('Failed to delete condition')
    }
  }

  //return <pre>{JSON.stringify(conditions, null, 2)}</pre>
  
  return (
    <div>
      <AdminPageMenu
          subtitle="Manage Conditions"
          title="Conditions"
          actionHref="/mistura-admin/conditions/new"
          actionLabel="Add New"
        />
      <ConditionList conditions={conditions} onDelete={handleDelete} />
    </div>
  )
}

export default ConditionsPage