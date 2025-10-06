'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { RegionForm } from '../components/region-form'

export default function NewRegionPage() {
  const router = useRouter()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add New Region</h1>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/regions')}>
          Back to Regions
        </Button>
      </div>
      
      <div className="max-w-md">
        <RegionForm onSubmitSuccess={() => router.push('/mistura-admin/regions')} />
      </div>
    </div>
  )
}