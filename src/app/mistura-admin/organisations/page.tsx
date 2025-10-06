"use client"

import React, { useState, useEffect } from 'react'
import OrganisationList from './components/organisation-list'
import { Organisation, PaginatedResponse } from './types'
import { apiClient } from '@/lib/api-client'

const OrganisationsPage = () => {
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [organisations, setOrganisations] = useState<Organisation[]>([])
  const [pagination, setPagination] = useState<PaginatedResponse<Organisation> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Function to fetch organisations with pagination and search
  const fetchOrganisations = async (pageNumber = 1, search = '') => {
    setLoading(true)
    setError(null)

    try {
      const params = {
        page: pageNumber.toString(),
        per_page: '10',
        search: search
      }

      const response = await apiClient.get(`organisations?${new URLSearchParams(params).toString()}`)
      setOrganisations(response.data || [])
      setPagination(response.meta)
    } catch (err) {
      console.error('Error fetching organisations:', err)
      setError('Failed to fetch organisations')
    } finally {
      setLoading(false)
    }
  }

  // Fetch organisations when page or search query changes
  useEffect(() => {
    fetchOrganisations(page, searchQuery)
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

  // Handle delete
  const handleDelete = async (id: number) => {
    try {
      await apiClient.delete(`organisations/${id}`)
      fetchOrganisations()
    } catch (error) {
      console.error('Error deleting organisation:', error)
    }
  }

  return (
    <div className="">
      <OrganisationList 
        organisations={organisations} 
        onDelete={handleDelete} 
        pagination={pagination}
        onPageChange={handlePageChange}
        onSearchChange={handleSearchChange}
        loading={loading}
        error={error}
      />
    </div>
  )
}

export default OrganisationsPage