'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { SideEffectForm } from '../components/side-effects-form'

export default function NewSideEffectPage() {
  const router = useRouter()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add New Side Effect</h1>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/side-effects')}>
          Back to Side Effects
        </Button>
      </div>
      
      <div className="max-w-2xl">
        <SideEffectForm onSubmitSuccess={() => router.push('/mistura-admin/side-effects')} />
      </div>
    </div>
  )
}