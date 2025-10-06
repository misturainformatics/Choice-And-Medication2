import { apiClient } from '@/lib/api-client'
import { redirect } from 'next/navigation'
import React from 'react'



const PortalHomePage = async ({ params }: { params: Promise<{ portal: string }> }) => {

  //get the organisation
  const organisation = await apiClient.get(`organisations/${(await params).portal}/portal`)
  if (!organisation) {
    redirect('/')
  }
  return (
    <div>
      <section className="max-w-4xl mx-auto flex flex-col gap-8 p-6">
        <h1 className="text-3xl font-bold text-gray-900  dark:text-white">
          {organisation.name}
        </h1>
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-wrap dark:text-white" dangerouslySetInnerHTML={{ __html: organisation.pages[0].home_page || '-' }}>
        </p>
      </section>
    </div>
  )
}

export default PortalHomePage