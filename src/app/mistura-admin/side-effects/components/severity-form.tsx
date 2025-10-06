import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Severity } from '../types';
import { apiClient } from '@/lib/api-client';

interface SeverityFormProps {
  initialData?: Severity | null;
  onSubmitSuccess?: () => void;
}

export function SeverityForm({ initialData = null, onSubmitSuccess }: SeverityFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [level, setLevel] = useState(initialData?.level || 1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const severityData = {
        name,
        description: description || null,
        level,
      };
      
      if (initialData) {
        await apiClient.put(`severities/${initialData.id}`, severityData);
      } else {
        await apiClient.post('severities', severityData);
      }
      
      if (onSubmitSuccess) {
        onSubmitSuccess();
      } else {
        router.push('/mistura-admin/side-effects/severity');
        router.refresh();
      }
    } catch (err) {
      console.error('Error saving severity:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while saving the severity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          {initialData ? 'Edit Severity' : 'Add New Severity'}
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md">
              {error}
            </div>
          )}
          
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Name *
            </label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter severity name"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="level" className="block text-sm font-medium mb-1">
              Severity Level (1-10)
            </label>
            <div className="flex items-center space-x-2">
              <Input
                id="level"
                name="level"
                type="number"
                min="1"
                max="10"
                value={level}
                onChange={(e) => setLevel(parseInt(e.target.value) || 1)}
                disabled={loading}
                className="w-20"
              />
              <div className="flex-grow flex justify-between text-xs text-gray-500">
                <span>Mild</span>
                <span>Severe</span>
              </div>
            </div>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-1">
              Description
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter severity description"
              className="min-h-[100px]"
              disabled={loading}
            />
          </div>
          
          <div className="flex gap-4 pt-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push('/mistura-admin/side-effects/severity')}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Severity'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}