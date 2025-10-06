"use client"

import React from 'react'
import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import FrequencyList from '../components/frequency-list';
import { Frequency, PaginatedResponse } from '../types';

const FrequencyPage = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [frequencies, setFrequencies] = useState<Frequency[]>([]);
  const [pagination, setPagination] = useState<PaginatedResponse<Frequency> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch frequencies with pagination and search
  const fetchFrequencies = async (pageNumber: number, search: string) => {
    setLoading(true);
    setError(null);

    try {
      // Create URLSearchParams with proper string conversion
      const params = new URLSearchParams();
      params.append('page', pageNumber.toString());
      params.append('per_page', '10');
      if (search) {
        params.append('search', search);
      }

      const response = await apiClient.get(`frequencies?${params.toString()}`);
      setFrequencies(await response || []);
      console.log("🚀 ~ fetchFrequencies ~ response:", await response)
      setPagination(await response);
    } catch (err) {
      console.error('Error fetching frequencies:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch frequencies');
    } finally {
      setLoading(false);
    }
  };

  // Reset to page 1 when search query changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Fetch frequencies when page or search query changes
  useEffect(() => {
    fetchFrequencies(page, searchQuery);
  }, [page, searchQuery]);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  // Handle search query change
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page when searching
  };

  // Handle deletion
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this frequency?')) {
      return;
    }

    try {
      await apiClient.delete(`frequencies/${id}`);
      // Refetch frequencies after deletion
      fetchFrequencies(page, searchQuery);
    } catch (err) {
      console.error('Error deleting frequency:', err);
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the frequency');
    }
  };

  return (
    <div>
      <FrequencyList 
        frequencies={frequencies}
        pagination={pagination}
        onDelete={handleDelete}
        onPageChange={handlePageChange}
        onSearchChange={handleSearchChange}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default FrequencyPage