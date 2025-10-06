"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Medication, PaginatedResponse } from '../types'

interface MedicationListProps {
  medications: Medication[];
  onDelete: (id: number) => void;
  pagination: PaginatedResponse<Medication> | null;
  onPageChange: (page: number) => void;
  loading: boolean;
  error: string | null;
}

const MedicationList = ({ medications, onDelete, pagination, onPageChange, loading, error }: MedicationListProps) => {
  const router = useRouter()

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    if (!pagination) return []
    
    const pages = []
    const { current_page, last_page } = pagination
    
    // Always show first page
    pages.push(1)
    
    // Show pages around current page
    for (let i = Math.max(2, current_page - 2); i <= Math.min(last_page - 1, current_page + 2); i++) {
      if (i > 1 && i < last_page) {
        pages.push(i)
      }
    }
    
    // Always show last page
    if (last_page > 1) {
      pages.push(last_page)
    }
    
    // Remove duplicates and sort
    return [...new Set(pages)].sort((a, b) => a - b)
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Medications</h1>
        <Button onClick={() => router.push('/mistura-admin/medications/new')}>
          Add Medication
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6 border border-red-200">
          {error}
        </div>
      )}

      <div className="border rounded-md">
        {loading ? (
          // Loading skeleton
          <div className="overflow-hidden">
            <div className="bg-muted p-4">
              <div className="flex space-x-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-20" />
              </div>
            </div>
            <div>
              {[...Array(5)].map((_, index) => (
                <div key={index} className="border-t p-4">
                  <div className="flex space-x-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-full" />
                    <div className="flex gap-2 ml-auto">
                      <Skeleton className="h-8 w-16" />
                      <Skeleton className="h-8 w-16" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Description</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {medications.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center p-8 text-muted-foreground">
                    No medications found
                  </td>
                </tr>
              ) : (
                medications.map((medication) => (
                  <tr key={medication.id} className="border-t">
                    <td className="p-4">{medication.name}</td>
                    <td className="p-4" dangerouslySetInnerHTML={{ __html: medication.description || '-' }}></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/mistura-admin/medications/${medication.id}/side-effects`)}
                        >
                          Side Effects
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/mistura-admin/medications/${medication.id}`)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => onDelete(medication.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination controls */}
      {pagination && !loading && (
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-muted-foreground">
            Showing {pagination.from} to {pagination.to} of {pagination.total} results
          </div>
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.current_page - 1)}
              disabled={pagination.current_page === 1}
            >
              Previous
            </Button>
            {getPageNumbers().map((pageNum) => (
              <Button
                key={pageNum}
                variant={pageNum === pagination.current_page ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(pageNum)}
              >
                {pageNum}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.current_page + 1)}
              disabled={pagination.current_page === pagination.last_page}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MedicationList
