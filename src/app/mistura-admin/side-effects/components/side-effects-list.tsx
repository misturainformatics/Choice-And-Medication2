"use client"

import React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { SideEffect, PaginatedResponse } from '../types'

interface SideEffectsListProps {
  sideEffects: SideEffect[]
  pagination: PaginatedResponse<SideEffect> | null
  onDelete: (id: number) => void
  onPageChange: (page: number) => void
  onSearchChange: (query: string) => void
  loading: boolean
  error: string | null
  searchQuery: string
}

const SideEffectsList = ({ 
  sideEffects, 
  pagination, 
  onDelete, 
  onPageChange, 
  onSearchChange, 
  loading, 
  error, 
  searchQuery 
}: SideEffectsListProps) => {
  const router = useRouter()

  // Handle search input change
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value)
  }

  // Generate skeleton rows for loading state
  const renderSkeletonRows = () => {
    const rows = [];
    for (let i = 0; i < 5; i++) {
      rows.push(
        <TableRow key={`skeleton-${i}`}>
          <TableCell><Skeleton className="h-8 w-[200px]" /></TableCell>
          <TableCell><Skeleton className="h-8 w-[300px]" /></TableCell>
          <TableCell><Skeleton className="h-8 w-[150px]" /></TableCell>
          <TableCell className="text-right"><Skeleton className="h-8 w-[100px] ml-auto" /></TableCell>
        </TableRow>
      );
    }
    return rows;
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Side Effects</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Input
              type="text"
              placeholder="Search side effects..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              className="pr-10"
            />
          </div>
          <Button onClick={() => router.push('/mistura-admin/side-effects/new')}>
            Add Side Effect
          </Button>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-md mb-4">
          {error}
        </div>
      )}

      <div className="border-4 border-gray-300 rounded-xs">
        <Table>
          <TableHeader>
            <TableRow className='bg-violet-300 text-md font-bold'>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              
              
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              renderSkeletonRows()
            ) : sideEffects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center p-8 text-muted-foreground">
                  {searchQuery ? 'No side effects found matching your search' : 'No side effects found'}
                </TableCell>
              </TableRow>
            ) : (
              sideEffects.map((sideEffect) => (
                <TableRow key={sideEffect.id}>
                  <TableCell className="font-medium">{sideEffect.name}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {sideEffect.description || 'No description'}
                  </TableCell>
                  
                  
                  
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/side-effects/${sideEffect.id}`)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(sideEffect.id)}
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

      {/* Pagination controls */}
      {pagination && (
        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Showing {pagination.meta.current_page} of {pagination.meta.last_page} pages
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.meta.current_page - 1)}
              disabled={pagination.meta.current_page === 1}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.meta.current_page + 1)}
              disabled={pagination.meta.current_page === pagination.meta.last_page}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default SideEffectsList