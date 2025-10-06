'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { ScreenTypeForm } from '../components/screen-type-form'

export default function NewScreenTypePage() {
  const router = useRouter()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add New Screen Type</h1>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/screen-types')}>
          Back to Screen Types
        </Button>
      </div>
      
      <div className="max-w-md">
        <ScreenTypeForm onSubmitSuccess={() => router.push('/mistura-admin/screen-types')} />
      </div>
    </div>
  )
}