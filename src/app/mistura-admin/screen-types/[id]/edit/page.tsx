'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter, useParams } from 'next/navigation'
import { ScreenTypeForm } from '../../components/screen-type-form'
import { ScreenType } from '@/app/mistura-admin/regions/types'
import { apiClient } from '@/lib/api-client'

export default function EditScreenTypePage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const regionid = params.id
  const [screenType, setScreenType] = useState<ScreenType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchScreenType = async (id: string) => {
    try {
      setLoading(true)
      const response = await apiClient.get(`screen-types/${id}`)
      
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      setScreenType(data)
    } catch (err) {
      console.error('Error fetching screen type:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while fetching the screen type')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (status === 'authenticated') {
      fetchScreenType(regionid)
    } else if (status === 'unauthenticated') {
      setLoading(false)
    }
  }, [regionid])

  if (status === 'loading' || loading) {
    return <div className="p-6">Loading screen type...</div>
  }

  if (status === 'unauthenticated') {
    return <div className="p-6">You must be logged in to view this page.</div>
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          {error}
        </div>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/screen-types')}>
          Back to Screen Types
        </Button>
      </div>
    )
  }

  if (!screenType) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          Screen type not found
        </div>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/screen-types')}>
          Back to Screen Types
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Screen Type</h1>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/screen-types')}>
          Back to Screen Types
        </Button>
      </div>
      
      <div className="max-w-md">
        <ScreenTypeForm 
          initialData={screenType} 
          onSubmitSuccess={() => router.push('/mistura-admin/screen-types')} 
        />
      </div>
    </div>
  )
}