'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Region } from "../types"
import { apiClient } from "@/lib/api-client"


interface RegionFormProps {
  initialData?: Region | null
  onSubmitSuccess?: () => void
}

export function RegionForm({ initialData = null }: RegionFormProps) {
  const router = useRouter()
 
  const [name, setName] = useState(initialData?.name || '')
  const [code, setCode] = useState(initialData?.code || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const regionData = { name, code: code || null }
      
      // Get token from localStorage for client-side requests
      //const token = typeof window !== 'undefined' ? localStorage.getItem('token') : undefined;
      
      
      // ApiClient methods return parsed JSON data, not Response objects
      const response = initialData
        ? await apiClient.put(`regions/${initialData.id}`, regionData)
        : await apiClient.post('regions', regionData)
      if (response) {
        console.log('Region saved successfully:', response)
      }
      // If we reach here, the request was successful
      //console.log('Region saved successfully:', response)

      //onSubmitSuccess()
      router.push('/mistura-admin/regions')
      router.refresh()
    } catch (err) {
      console.error('Error saving region:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while saving the region')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Name *
        </label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter region name"
        />
      </div>
      
      <div>
        <label htmlFor="code" className="block text-sm font-medium mb-1">
          Code
        </label>
        <Input
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter region code (optional)"
        />
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Region' : 'Create Region'}
        </Button>
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => router.push('/mistura-admin/regions')}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}