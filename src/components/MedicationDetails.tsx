'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { type Medication } from '@/hooks/useMedicationSearch';

interface MedicationDetailsProps {
  medication: Medication;
  onClose?: () => void;
}

export default function MedicationDetails({ medication, onClose }: MedicationDetailsProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto p-6 mt-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {medication.name}
          </h2>
          <Badge variant="outline" className="mb-3">
            ID: {medication.id}
          </Badge>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Close medication details"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <Separator className="mb-4" />

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Description
          </h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {medication.description || 'No description available.'}
          </p>
        </div>

        {(medication.created_at || medication.updated_at) && (
          <>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
              {medication.created_at && (
                <div>
                  <span className="font-medium">Created:</span>{' '}
                  {new Date(medication.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              )}
              {medication.updated_at && (
                <div>
                  <span className="font-medium">Updated:</span>{' '}
                  {new Date(medication.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}