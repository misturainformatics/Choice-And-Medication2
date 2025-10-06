"use client"
import React from 'react'
import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import SeverityList from '../components/severity-list';
import { Severity, PaginatedResponse } from '../types';

const SeverityPage = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [severities, setSeverities] = useState<Severity[]>([]);
  const [pagination, setPagination] = useState<PaginatedResponse<Severity> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch severities with pagination and search
  const fetchSeverities = async (pageNumber: number, search: string) => {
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

      const response = await apiClient.get(`severities?${params.toString()}`);
      setSeverities(await response || []);
      setPagination(await response);
    } catch (err) {
      console.error('Error fetching severities:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch severities');
    } finally {
      setLoading(false);
    }
  };

  // Reset to page 1 when search query changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Fetch severities when page or search query changes
  useEffect(() => {
    fetchSeverities(page, searchQuery);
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
    if (!confirm('Are you sure you want to delete this severity?')) {
      return;
    }

    try {
      await apiClient.delete(`severities/${id}`);
      // Refetch severities after deletion
      fetchSeverities(page, searchQuery);
    } catch (err) {
      console.error('Error deleting severity:', err);
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the severity');
    }
  };

  return (
    <div>
      <SeverityList 
        severities={severities}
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

export default SeverityPage