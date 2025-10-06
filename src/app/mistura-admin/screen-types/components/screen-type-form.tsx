'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ScreenType } from "../../regions/types"
import { apiClient } from "@/lib/api-client"
//import { useSession } from "next-auth/react"

interface ScreenTypeFormProps {
  initialData?: ScreenType | null
  onSubmitSuccess?: () => void
}

export function ScreenTypeForm({ initialData = null}: ScreenTypeFormProps) {
  const router = useRouter()
  //const { data: session } = useSession()
  const [name, setName] = useState(initialData?.name || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const screenTypeData = { name, description: description || null }
      
      const response = initialData
        ? await apiClient.put(`screen-types/${initialData.id}`, screenTypeData)
        : await apiClient.post('screen-types', screenTypeData)

     
      if (!response.ok) {
        //throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }
      
      //onSubmitSuccess?.()
      router.push('/mistura-admin/screen-types')
      router.refresh()
    } catch (err) {
      console.error('Error saving screen type:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while saving the screen type')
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
          placeholder="Enter screen type name"
        />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1">
          Description
        </label>
        <Input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter screen type description (optional)"
        />
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Screen Type' : 'Create Screen Type'}
        </Button>
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => router.push('/mistura-admin/screen-types')}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}