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
import { Organisation, PaginatedResponse } from '../types'

interface OrganisationListProps {
  organisations: Organisation[]
  onDelete: (id: number) => void
  pagination: PaginatedResponse<Organisation> | null
  onPageChange: (page: number) => void
  onSearchChange: (query: string) => void
  loading: boolean
  error: string | null
}

const OrganisationList = ({ 
  organisations, 
  onDelete, 
  pagination, 
  onPageChange, 
  onSearchChange, 
  loading, 
  error 
}: OrganisationListProps) => {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState('')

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

  // Handle search input change
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  // Handle search submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchChange(searchQuery)
  }

  // Handle pagination button click
  const handlePageButtonClick = (pageNumber: number) => {
    if (pageNumber !== pagination?.current_page) {
      onPageChange(pageNumber)
    }
  }

  // Render skeleton loading state
  const renderSkeletonRows = () => {
    const skeletons = []
    for (let i = 0; i < 5; i++) {
      skeletons.push(
        <TableRow key={`skeleton-${i}`}>
          <TableCell className="p-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-48 mt-2" />
          </TableCell>
          <TableCell className="p-4">
            <Skeleton className="h-4 w-24" />
          </TableCell>
          <TableCell className="p-4">
            <Skeleton className="h-4 w-16" />
          </TableCell>
          <TableCell className="p-4">
            <Skeleton className="h-4 w-20" />
          </TableCell>
          <TableCell className="p-4 text-right">
            <div className="flex gap-2 justify-end">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-8 w-16" />
            </div>
          </TableCell>
        </TableRow>
      )
    }
    return skeletons
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Organisations</h1>
        <div className="flex gap-2">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Input
              type="text"
              placeholder="Search by name or URL..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              className="w-64"
            />
            <Button type="submit" size="icon" className="absolute right-0 top-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.3-4.3"/>
              </svg>
            </Button>
          </form>
          <Button onClick={() => router.push('/mistura-admin/organisations/new')}>
            Add Organisation
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-md">
          {error}
        </div>
      )}

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Added By</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              renderSkeletonRows()
            ) : organisations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center p-8 text-muted-foreground">
                  No organisations found
                </TableCell>
              </TableRow>
            ) : (
              organisations.map((organisation) => (
                <TableRow key={organisation.id}>
                  <TableCell className="font-medium"><span className='font-bold'>({organisation.portal_url})</span> <br/>{organisation.name} </TableCell>
                  
                  
                  <TableCell className="max-w-xs truncate"  >
                    {organisation.added_by}
                  </TableCell>
                  <TableCell className="max-w-xs truncate"  >
                    {organisation.is_active? 'Active' : 'Inactive'} 
                  </TableCell>
                  <TableCell>
                    {new Date(organisation.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/organisations/${organisation.id}`)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(organisation.id)}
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
      {pagination && !loading && (
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-muted-foreground">
            Showing {pagination.from || 0} to {pagination.to || 0} of {pagination.total} results
          </div>
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange((pagination.current_page || 1) - 1)}
              disabled={pagination.current_page === 1}
            >
              Previous
            </Button>
            {getPageNumbers().map((pageNumber, index, array) => {
              // Add ellipsis between non-consecutive page numbers
              const showEllipsis = index > 0 && pageNumber - array[index - 1] > 1
              
              return (
                <React.Fragment key={pageNumber}>
                  {showEllipsis && (
                    <span className="flex items-center justify-center w-8 h-8 text-sm text-muted-foreground">
                      ...
                    </span>
                  )}
                  <Button
                    variant={pagination.current_page === pageNumber ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageButtonClick(pageNumber)}
                    className="w-8 h-8 p-0 flex items-center justify-center"
                  >
                    {pageNumber}
                  </Button>
                </React.Fragment>
              )
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange((pagination.current_page || 1) + 1)}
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

export default OrganisationList