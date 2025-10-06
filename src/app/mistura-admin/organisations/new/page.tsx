'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { OrganisationForm } from '../components/organisation-form'

export default function NewOrganisationPage() {
  const router = useRouter()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add New Organisation</h1>
        <Button variant="outline" onClick={() => router.push('/mistura-admin/organisations')}>
          Back to Organisations
        </Button>
      </div>
      
      <div className="max-w-md">
        <OrganisationForm onSubmitSuccess={() => router.push('/mistura-admin/organisations')} />
      </div>
    </div>
  )
}