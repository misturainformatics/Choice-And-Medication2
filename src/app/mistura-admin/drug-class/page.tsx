import { apiClient } from '@/lib/api-client'
import React from 'react'
import { revalidatePath } from 'next/cache'
import DrugClassList from './components/drug-class-list'
import AdminPageMenu from '../components/admin-page-menu'

// Add export const dynamic to force dynamic rendering
export const dynamic = 'force-dynamic'

const DrugClassPage = async () => {
  const drug_classes = await apiClient.get('drug-classes')

  const handleDelete = async (id: number) => {
    'use server'
    
    try {
      await apiClient.delete(`drug-classes/${id}`)
      revalidatePath('/mistura-admin/drug-class')
    } catch (err) {
      console.error('Error deleting condition:', err)
      // You might want to handle this error differently in production
      throw new Error('Failed to delete condition')
    }
  }
  
  return (
    <div>
      <AdminPageMenu
          subtitle="Manage Drug Class"
          title="Drug Classes"
          actionHref="/mistura-admin/drug-class/new"
          actionLabel="Add New"
        />
      <DrugClassList drugClasses={drug_classes} onDelete={handleDelete} />
    </div>
  )
}

export default DrugClassPage