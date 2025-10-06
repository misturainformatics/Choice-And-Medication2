"use client"

import React from 'react'
import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import SideEffectActionList from '../components/side-effect-action-list';
import { SideEffectAction, PaginatedResponse } from '../types';

const SideEffectActionsPage = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [actions, setActions] = useState<SideEffectAction[]>([]);
  const [pagination, setPagination] = useState<PaginatedResponse<SideEffectAction> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch side-effect actions with pagination and search
  const fetchActions = async (pageNumber: number, search: string) => {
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

      const response = await apiClient.get(`side-effect-actions?${params.toString()}`);
      setActions(await response.data || []);
      setPagination(await response);
    } catch (err) {
      console.error('Error fetching side-effect actions:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch side-effect actions');
    } finally {
      setLoading(false);
    }
  };

  // Reset to page 1 when search query changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Fetch actions when page or search query changes
  useEffect(() => {
    fetchActions(page, searchQuery);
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
    if (!confirm('Are you sure you want to delete this side-effect action?')) {
      return;
    }

    try {
      await apiClient.delete(`side-effect-actions/${id}`);
      // Refetch actions after deletion
      fetchActions(page, searchQuery);
    } catch (err) {
      console.error('Error deleting side-effect action:', err);
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the side-effect action');
    }
  };

  return (
    <div>
      <SideEffectActionList 
        actions={actions}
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

export default SideEffectActionsPage