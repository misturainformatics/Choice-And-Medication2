"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import { Medication } from '@/app/mistura-admin/medications/types'; // Re-using the Medication type

export function SearchComp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Medication[]>([]);
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    if (searchQuery.length > 2) { // Only search if query is at least 3 characters
      debounceTimeoutRef.current = setTimeout(async () => {
        try {
          const response = await apiClient.get(`search/medications?name=${searchQuery}`);
          setSearchResults(response);
          setShowResults(true);
        } catch (error) {
          console.error('Error searching medications:', error);
          setSearchResults([]);
          setShowResults(false);
        }
      }, 500); // Debounce for 500ms
    } else {
      setSearchResults([]);
      setShowResults(false);
    }

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectMedication = (medicationName: string) => {
    router.push(`/medications/view/${medicationName}`);
    setShowResults(false); // Hide results after selection
    setSearchQuery(''); // Clear search query
  };

  return (
    <div className="relative w-full mx-auto" ref={searchContainerRef}>
      <Input
        type="text"
        placeholder="Search medications..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => searchQuery.length > 2 && searchResults.length > 0 && setShowResults(true)}
        className="w-full"
      />
      {showResults && searchResults.length > 0 && (
        <Card className="absolute z-10 w-full mt-2 shadow-lg">
          <CardContent className="p-0">
            <ul className="max-h-60 overflow-y-auto">
              {searchResults.map((medication) => (
                <li
                  key={medication.id}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => handleSelectMedication(medication.name)}
                >
                  {medication.name}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
