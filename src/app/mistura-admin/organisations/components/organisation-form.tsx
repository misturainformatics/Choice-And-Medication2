'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { OrganisationFormProps, OrganisationFormData } from "../types"
import { Region } from "../../regions/types"
import { apiClient } from "@/lib/api-client"

export function OrganisationForm({ initialData = null, onSubmitSuccess }: OrganisationFormProps) {
  const router = useRouter()
  
  const [name, setName] = useState(initialData?.name || '')
  const [portalUrl, setPortalUrl] = useState(initialData?.portal_url || '')
  const [regionId, setRegionId] = useState<number | undefined>(initialData?.region_id)
  const [analyticsCode, setAnalyticsCode] = useState(initialData?.analytics_code || '')
  const [isActive, setIsActive] = useState(initialData?.is_active ?? true)
  const [regions, setRegions] = useState<Region[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch regions for the dropdown
  useEffect(() => {
    const fetchRegions = async () => {
      try {
        const data = await apiClient.get('regions')
        setRegions(data)
      } catch (err) {
        console.error('Error fetching regions:', err)
        setError('Failed to load regions')
      }
    }
    
    fetchRegions()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!regionId) {
      setError('Please select a region')
      setLoading(false)
      return
    }

    try {
      const organisationData: OrganisationFormData = {
        name,
        portal_url: portalUrl,
        region_id: regionId,
        analytics_code: analyticsCode || undefined,
        is_active: isActive,
        added_by: 1 // TODO: Get from authenticated user
      }
      
      const response = initialData
        ? await apiClient.put(`organisations/${initialData.id}`, organisationData)
        : await apiClient.post('organisations', organisationData)
        
      if (response) {
        console.log('Organisation saved successfully:', response)
      }

      if (onSubmitSuccess) {
        onSubmitSuccess()
      } else {
        router.push('/mistura-admin/organisations')
        router.refresh()
      }
    } catch (err) {
      console.error('Error saving organisation:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while saving the organisation')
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
          placeholder="Enter organisation name"
        />
      </div>
      
      <div>
        <label htmlFor="portal_url" className="block text-sm font-medium mb-1">
          Portal URL *
        </label>
        <Input
          id="portal_url"
          type="url"
          value={portalUrl}
          onChange={(e) => setPortalUrl(e.target.value)}
          required
          placeholder="https://example.com"
        />
      </div>

      <div>
        <label htmlFor="region" className="block text-sm font-medium mb-1">
          Region *
        </label>
        <select
          id="region"
          value={regionId || ''}
          onChange={(e) => setRegionId(Number(e.target.value))}
          required
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">Select a region</option>
          {regions.map((region) => (
            <option key={region.id} value={region.id}>
              {region.name}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label htmlFor="analytics_code" className="block text-sm font-medium mb-1">
          Analytics Code
        </label>
        <Input
          id="analytics_code"
          value={analyticsCode}
          onChange={(e) => setAnalyticsCode(e.target.value)}
          placeholder="Enter analytics code (optional)"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="is_active"
          checked={isActive}
          onCheckedChange={(checked) => setIsActive(checked as boolean)}
        />
        <label htmlFor="is_active" className="text-sm font-medium">
          Active
        </label>
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Organisation' : 'Create Organisation'}
        </Button>
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => router.push('/mistura-admin/organisations')}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}