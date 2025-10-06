"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Frequency, PaginatedResponse } from '../types';

interface FrequencyListProps {
  frequencies: Frequency[];
  pagination: PaginatedResponse<Frequency> | null;
  onDelete: (id: number) => void;
  onPageChange: (page: number) => void;
  onSearchChange: (query: string) => void;
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

const FrequencyList = ({
  frequencies,
  pagination,
  onDelete,
  onPageChange,
  onSearchChange,
  loading,
  error,
  searchQuery
}: FrequencyListProps) => {
  const router = useRouter();

  // Handle search input change
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };

  // Generate skeleton rows for loading state
  const renderSkeletonRows = () => {
    const rows = [];
    for (let i = 0; i < 5; i++) {
      rows.push(
        <TableRow key={`skeleton-${i}`}>
          <TableCell><Skeleton className="h-8 w-[200px]" /></TableCell>
          <TableCell><Skeleton className="h-8 w-[300px]" /></TableCell>
          <TableCell className="text-right"><Skeleton className="h-8 w-[150px] ml-auto" /></TableCell>
        </TableRow>
      );
    }
    return rows;
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Frequency Settings</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Input
              type="text"
              placeholder="Search frequencies..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              className="pr-10"
            />
          </div>
          <Button onClick={() => router.push('/mistura-admin/side-effects/frequency/new')}>
            Add Frequency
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
            <TableRow className="bg-violet-300 text-md font-bold">
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              renderSkeletonRows()
            ) : frequencies.length > 0 ? (
              frequencies.map((frequency) => (
                <TableRow key={frequency.id}>
                  <TableCell>{frequency.name}</TableCell>
                  <TableCell>{frequency.description || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => router.push(`/mistura-admin/side-effects/frequency/${frequency.id}`)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => onDelete(frequency.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-8">
                  No frequencies found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination controls */}
      {!loading && pagination && pagination.meta && (
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-gray-600">
            Showing {((pagination.meta.current_page - 1) * pagination.meta.per_page) + 1} to {Math.min(pagination.meta.current_page * pagination.meta.per_page, pagination.meta.total)} of {pagination.meta.total} frequencies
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
  );
};

export default FrequencyList;