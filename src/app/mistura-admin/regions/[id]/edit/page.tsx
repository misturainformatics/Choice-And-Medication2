import { Button } from '@/components/ui/button'
import { RegionForm } from '../../components/region-form'
import { Region } from '../../types'
import { apiClient } from '@/lib/api-client'
//import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import Link from 'next/link'

interface EditRegionPageProps {
  params: Promise<{id: string}>
}

async function fetchRegion(id: string): Promise<Region> {
  try {
    const response = await apiClient.get(`regions/${id}`)
    console.log("🚀 ~ fetchRegion ~ response:", response)
    return response
  } catch (error) {
    console.error('Error fetching region:', error)
    throw error
  }
}

export default async function EditRegionPage({ params }: EditRegionPageProps) {
  const session = await auth()

  if (!session) {
    //redirect('/login')
  }

  let region: Region | null = null
  let error: string | null = null

  try {
    region = await fetchRegion((await params).id)
    console.log("🚀 ~ EditRegionPage ~ region:", region)
  } catch (err) {
    console.error('Error fetching region:', err)
    error = err instanceof Error ? err.message : 'An error occurred while fetching the region'
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          {error}
        </div>
        <Button variant="outline" asChild>
          <Link href="/mistura-admin/regions">Back to Regions</Link>
        </Button>
      </div>
    )
  }

  if (!region) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          Region not found
        </div>
        <Button variant="outline" asChild>
          <Link href="/mistura-admin/regions">Back to Regions</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Region</h1>
        <Button variant="outline" asChild>
          <Link href="/mistura-admin/regions">Back to Regions</Link>
        </Button>
      </div>

      <div className="max-w-md">
        <RegionForm initialData={region} />
      </div>
    </div>
  )
}