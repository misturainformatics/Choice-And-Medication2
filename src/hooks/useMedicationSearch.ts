import { apiClient } from '@/lib/api-client';
import { useState, useEffect, useCallback } from 'react';

export interface Medication {
  id: number;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export const useMedicationSearch = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [filteredMedications, setFilteredMedications] = useState<Medication[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all medications on component mount
  useEffect(() => {
    const fetchMedications = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await apiClient.get('medications');
        if (!response.ok) {
          throw new Error('Failed to fetch medications');
        }
        const data = await response.json();
        setMedications(data);
        setFilteredMedications(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching medications:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMedications();
  }, []);

  // Filter medications based on search term
  const filterMedications = useCallback((term: string) => {
    if (!term.trim()) {
      setFilteredMedications(medications);
      return;
    }

    const filtered = medications.filter(medication =>
      medication.name.toLowerCase().includes(term.toLowerCase()) ||
      medication.description.toLowerCase().includes(term.toLowerCase())
    );
    
    setFilteredMedications(filtered);
  }, [medications]);

  // Debounced search function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      filterMedications(searchTerm);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [searchTerm, filterMedications]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilteredMedications(medications);
  };

  return {
    medications: filteredMedications,
    searchTerm,
    isLoading,
    error,
    handleSearch,
    clearSearch,
    totalCount: medications.length,
    filteredCount: filteredMedications.length
  };
};