import { apiClient } from '@/lib/api-client'
import { ArrowLeftCircle, PencilIcon, TrashIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { revalidatePath } from 'next/cache'

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

const AdministratorItem = async ({ params }: { params: Promise<{ id: string }> }) => {
  const {id} = await params;
  const administrator = await apiClient.get(`administrators/${id}`)

  const handleDelete = async () => {
    'use server'
    try {
      await apiClient.delete(`administrators/${id}`)  
      revalidatePath('/mistura-admin/administrators')
    } catch (err) {
      console.error('Error deleting administrator:', err)
      throw new Error('Failed to delete administrator')
    }
  }

  const getAdminTypeColor = (type: string) => {
    switch (type) {
      case 'Admin':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
      case 'Editor':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
      case 'Developer':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100'
    }
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center mb-6">
        <Link 
          href="/mistura-admin/administrators"
          className="flex items-center text-muted-foreground hover:text-foreground mr-4"
        >
          <ArrowLeftCircle className="mr-2" size={20} />
          Back to Administrators
        </Link>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Administrator Information</CardTitle>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                asChild
              >
                <Link href={`/mistura-admin/administrators/${id}/edit`}>
                  <PencilIcon className="mr-2" size={16} />
                  Edit
                </Link>
              </Button>
              <form action={handleDelete}>
                <Button 
                  variant="destructive" 
                  size="sm"
                  type="submit"
                >
                  <TrashIcon className="mr-2" size={16} />
                  Delete
                </Button>
              </form>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Name</h3>
              <p className="text-base">{administrator.firstname} {administrator.lastname}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
              <p className="text-base">{administrator.email}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Admin Type</h3>
              <Badge className={getAdminTypeColor(administrator.admin_type)}>
                {administrator.admin_type}
              </Badge>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Email Verified</h3>
              <p className="text-base">
                {administrator.email_verified_at 
                  ? new Date(administrator.email_verified_at).toLocaleDateString() 
                  : 'Not verified'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Created At</h3>
              <p className="text-base">
                {administrator.created_at 
                  ? new Date(administrator.created_at).toLocaleDateString() 
                  : '-'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Updated At</h3>
              <p className="text-base">
                {administrator.updated_at 
                  ? new Date(administrator.updated_at).toLocaleDateString() 
                  : '-'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdministratorItem