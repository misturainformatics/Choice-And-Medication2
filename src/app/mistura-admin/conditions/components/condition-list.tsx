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
import { Condition } from '../types'

interface ConditionListProps {
  conditions: Condition[]
  onDelete: (id: number) => void
}

const ConditionList = ({ conditions, onDelete }: ConditionListProps) => {
  const router = useRouter()

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Conditions</h1>
        <Button onClick={() => router.push('/mistura-admin/conditions/new')}>
          Add Condition
        </Button>
      </div>

      <div className="border-4 border-gray-300  rounded-xs">
        <Table>
          <TableHeader>
            <TableRow className='bg-violet-300 text-md font-bold'>
              <TableHead>Name</TableHead>
              {/* <TableHead>Description</TableHead> */}
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {conditions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center p-8 text-muted-foreground">
                  No conditions found
                </TableCell>
              </TableRow>
            ) : (
              conditions.map((condition) => (
                <TableRow key={condition.id}>
                  <TableCell className="font-medium">{condition.name}</TableCell>
                  {/* <TableCell className="max-w-xs truncate"  dangerouslySetInnerHTML={{ __html: condition.description || '-' }}>
                    
                  </TableCell> */}
                  <TableCell>
                    {new Date(condition.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/conditions/${condition.id}`)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(condition.id)}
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

export default ConditionList