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
import { DrugClass } from '../types'


interface DrugClassListProps {
  drugClasses: DrugClass[]
  onDelete: (id: number) => void
}

const DrugClassList = ({ drugClasses, onDelete }: DrugClassListProps) => {
  const router = useRouter()

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Drug Classes</h1>
        <Button onClick={() => router.push('/mistura-admin/drug-class/new')}>
          Add Drug Class
        </Button>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drugClasses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center p-8 text-muted-foreground">
                  No drug classes found
                </TableCell>
              </TableRow>
            ) : (
              drugClasses.map((drugClass) => (
                <TableRow key={drugClass.id}>
                  <TableCell className="font-medium">{drugClass.name}</TableCell>
                  <TableCell className="max-w-xs truncate" dangerouslySetInnerHTML={{ __html: drugClass.description || '-' }}>
                  </TableCell>
                  <TableCell>
                    {drugClass.created_at ? new Date(drugClass.created_at).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/drug-class/${drugClass.id}`)}
                      >
                        View
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => drugClass.id && onDelete(drugClass.id)}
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

export default DrugClassList