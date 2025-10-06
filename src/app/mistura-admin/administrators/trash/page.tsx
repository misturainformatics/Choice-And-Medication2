import { apiClient } from '@/lib/api-client'
import { revalidatePath } from 'next/cache'
import React from 'react'
import type { Administrator } from '../types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

const TrashAdministratorsPage = async () => {
  const administrators = await apiClient.get('administrators/trash')

  // Define server action to handle restore
  const handleRestore = async (formData: FormData) => {
    'use server'
    const id = formData.get('id') as string
    
    try {
      // Add empty object as data parameter for post request
      await apiClient.post(`administrators/${id}/restore`, {})
      revalidatePath('/mistura-admin/administrators/trash')
    } catch (error) {
      console.error('Error restoring administrator:', error)
      throw new Error('Failed to restore administrator')
    }
  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Deleted Administrators</CardTitle>
        </CardHeader>
        <CardContent>
          {Array.isArray(administrators) && administrators.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No deleted administrators found.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Admin Type</TableHead>
                  <TableHead>Deleted At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(administrators as Administrator[]).map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell>{`${admin.firstname} ${admin.lastname}`}</TableCell>
                    <TableCell>{admin.email}</TableCell>
                    <TableCell>{admin.admin_type}</TableCell>
                    <TableCell>{admin.deleted_at ? new Date(admin.deleted_at).toLocaleDateString() : '-'}</TableCell>
                    <TableCell>
                      <form action={handleRestore}>
                        <input type="hidden" name="id" value={admin.id} />
                        <Button type="submit" variant="default" size="sm">
                          Restore
                        </Button>
                      </form>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default TrashAdministratorsPage