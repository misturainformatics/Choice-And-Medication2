'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useMedicationSearch, type Medication } from '@/hooks/useMedicationSearch';

interface MedicationSearchProps {
  onMedicationSelect?: (medication: Medication) => void;
  placeholder?: string;
  maxSuggestions?: number;
}

export default function MedicationSearch({ 
  onMedicationSelect, 
  placeholder = "Search for medications...",
  maxSuggestions = 10 
}: MedicationSearchProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    medications,
    searchTerm,
    isLoading,
    error,
    handleSearch,
    clearSearch,
    filteredCount,
    totalCount
  } = useMedicationSearch();

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const visibleMedications = medications.slice(0, maxSuggestions);
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < visibleMedications.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && visibleMedications[selectedIndex]) {
          handleMedicationSelect(visibleMedications[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleInputChange = (value: string) => {
    handleSearch(value);
    setShowSuggestions(value.length > 0);
    setSelectedIndex(-1);
  };

  const handleMedicationSelect = (medication: Medication) => {
    onMedicationSelect?.(medication);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    // Optionally keep the selected medication name in the input
    // handleSearch(medication.name);
  };

  const handleClearSearch = () => {
    clearSearch();
    setShowSuggestions(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const highlightMatch = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 rounded px-1">
          {part}
        </mark>
      ) : part
    );
  };

  const visibleMedications = medications.slice(0, maxSuggestions);

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => searchTerm && setShowSuggestions(true)}
          className="pl-10 pr-12 h-12 text-lg border-2 focus:border-blue-500 transition-colors"
          disabled={isLoading}
        />
        
        {/* Loading indicator or Clear button */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          ) : searchTerm ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearSearch}
              className="h-6 w-6 p-0 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </div>

      {/* Search Results Count */}
      {searchTerm && !isLoading && (
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-400 text-center">
          {filteredCount > 0 ? (
            <>
              Showing {Math.min(filteredCount, maxSuggestions)} of {filteredCount} medications
              {filteredCount !== totalCount && ` (${totalCount} total)`}
            </>
          ) : (
            `No medications found matching "${searchTerm}"`
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Suggestions Dropdown */}
      {showSuggestions && visibleMedications.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-1 max-h-96 overflow-y-auto z-50 border-2 shadow-lg">
          <div className="p-2">
            {visibleMedications.map((medication, index) => (
              <div
                key={medication.id}
                onClick={() => handleMedicationSelect(medication)}
                className={`p-3 rounded-md cursor-pointer transition-colors ${
                  index === selectedIndex
                    ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-gray-100 truncate">
                      {highlightMatch(medication.name, searchTerm)}
                    </h3>
                    {medication.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                        {highlightMatch(medication.description, searchTerm)}
                      </p>
                    )}
                  </div>
                  <Badge variant="secondary" className="ml-2 text-xs">
                    ID: {medication.id}
                  </Badge>
                </div>
              </div>
            ))}
            
            {medications.length > maxSuggestions && (
              <div className="p-3 text-center text-sm text-gray-500 dark:text-gray-400 border-t">
                {medications.length - maxSuggestions} more medications available...
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}