// Make this a client component
"use client";

import React, { useState, useEffect } from "react";
import { apiClient } from "@/lib/api-client";
import MedicationList from "./components/medication-list";
import { PaginatedResponse, Medication } from "./types";
import AdminPageMenu from "../components/admin-page-menu";

const MedicationsPage = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] =
    useState<PaginatedResponse<Medication> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMedications = async (pageNumber: number, search: string = "") => {
    try {
      setLoading(true);
      setError(null);
      let url = `medications?page=${pageNumber}&per_page=10`;
      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }
      const response = await apiClient.get(url);
      setPagination(response);
    } catch (err) {
      console.error("Error fetching medications:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while fetching medications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset to page 1 when search query changes
    setPage(1);
  }, [searchQuery]);

  useEffect(() => {
    fetchMedications(page, searchQuery);
  }, [page, searchQuery]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this medication?")) {
      return;
    }

    try {
      await apiClient.delete(`medications/${id}`);
      // Refetch medications after deletion
      fetchMedications(page, searchQuery);
    } catch (err) {
      console.error("Error deleting medication:", err);
      alert(
        err instanceof Error
          ? err.message
          : "An error occurred while deleting the medication"
      );
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is already triggered by the useEffect when searchQuery changes
  };

  return (
    <>
      <div className="">
        <AdminPageMenu
          subtitle="Manage Medications"
          title="Medications"
          actionHref="/mistura-admin/medications/new"
          actionLabel="Add New"
        />
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search medications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 transition duration-200"
            >
              Search
            </button>
          </div>
        </form>

        <MedicationList
          medications={pagination?.data || []}
          onDelete={handleDelete}
          pagination={pagination}
          onPageChange={setPage}
          loading={loading}
          error={error}
        />
      </div>
    </>
  );
};

export default MedicationsPage;
