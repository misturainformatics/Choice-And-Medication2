// Make this a client component
"use client"

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import SideEffectsList from '../components/side-effects-list'
import { SideEffect, PaginatedResponse } from '../types'

const SideEffectsPage = () => {
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [sideEffects, setSideEffects] = useState<SideEffect[]>([])
  const [pagination, setPagination] = useState<PaginatedResponse<SideEffect> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch side effects with pagination and search
  const fetchSideEffects = async (pageNumber: number, search: string) => {
    setLoading(true)
    setError(null)

    try {
      // Create URLSearchParams with proper string conversion
      const params = new URLSearchParams()
      params.append('page', pageNumber.toString())
      params.append('per_page', '10')
      if (search) {
        params.append('search', search)
      }

      const response = await apiClient.get(`side-effects?${params.toString()}`)
      setSideEffects(response.data || [])
      setPagination(response)
    } catch (err) {
      console.error('Error fetching side effects:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch side effects')
    } finally {
      setLoading(false)
    }
  }

  // Reset to page 1 when search query changes
  useEffect(() => {
    setPage(1)
  }, [searchQuery])

  // Fetch side effects when page or search query changes
  useEffect(() => {
    fetchSideEffects(page, searchQuery)
  }, [page, searchQuery])

  // Handle page change
  const handlePageChange = (newPage: number) => {
    setPage(newPage)
  }

  // Handle search query change
  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    setPage(1) // Reset to first page when searching
  }

  // Handle deletion
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this side effect?')) {
      return
    }

    try {
      await apiClient.delete(`side-effects/${id}`)
      // Refetch side effects after deletion
      fetchSideEffects(page, searchQuery)
    } catch (err) {
      console.error('Error deleting side effect:', err)
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the side effect')
    }
  }

  return (
    <div>
      <SideEffectsList 
        sideEffects={sideEffects}
        pagination={pagination}
        onDelete={handleDelete}
        onPageChange={handlePageChange}
        onSearchChange={handleSearchChange}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
      />
    </div>
  )
}

export default SideEffectsPage