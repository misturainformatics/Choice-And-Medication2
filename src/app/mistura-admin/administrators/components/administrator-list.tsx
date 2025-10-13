"use client"

import React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Administrator } from '../types'
import AdminPageMenu from '../../components/admin-page-menu'

interface AdministratorListProps {
  administrators: Administrator[]
  onDelete: (id: number) => void
}

const AdministratorList = ({ administrators, onDelete }: AdministratorListProps) => {
  const router = useRouter()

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
    <div className="">
      <AdminPageMenu
          subtitle="Manage Administrators"
          title="Administrators"
          actionHref="/mistura-admin/administrators/new"
          actionLabel="Add New"
        />
      {/* <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Administrators</h1>
        <Button onClick={() => router.push('/mistura-admin/administrators/new')}>
          Add Administrator
        </Button>
      </div> */}

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Email Verified</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {administrators.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center p-8 text-muted-foreground">
                  No administrators found
                </TableCell>
              </TableRow>
            ) : (
              administrators.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">
                    {admin.firstname} {admin.lastname}
                  </TableCell>
                  <TableCell>{admin.email}</TableCell>
                  <TableCell>
                    <Badge className={getAdminTypeColor(admin.admin_type)}>
                      {admin.admin_type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {admin.email_verified_at ? 'Yes' : 'No'}
                  </TableCell>
                  <TableCell>
                    {admin.created_at ? new Date(admin.created_at).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/administrators/${admin.id}`)}
                      >
                        View
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => admin.id && onDelete(admin.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default AdministratorList