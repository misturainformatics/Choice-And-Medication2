import { apiClient } from '@/lib/api-client'
import React from 'react'
import { revalidatePath } from 'next/cache'
import AdministratorList from './components/administrator-list'

// Add export const dynamic to force dynamic rendering
export const dynamic = 'force-dynamic'

const AdministratorsPage = async () => {
  const administrators = await apiClient.get('administrators')

  const handleDelete = async (id: number) => {
    'use server'
    
    try {
      await apiClient.delete(`administrators/${id}`)
      revalidatePath('/mistura-admin/administrators')
    } catch (err) {
      console.error('Error deleting administrator:', err)
      throw new Error('Failed to delete administrator')
    }
  }
  
  return (
    <div>
      <AdministratorList administrators={administrators} onDelete={handleDelete} />
    </div>
  )
}

export default AdministratorsPage