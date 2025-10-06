import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState} from 'react';
import { useRouter } from 'next/navigation';
import { Frequency } from '../types';
import { apiClient } from '@/lib/api-client';

interface FrequencyFormProps {
  initialData?: Frequency | null;
  onSubmitSuccess?: () => void;
}

export function FrequencyForm({ initialData = null, onSubmitSuccess }: FrequencyFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const frequencyData = {
        name,
        description: description || null,
      };
      
      if (initialData) {
        await apiClient.put(`frequencies/${initialData.id}`, frequencyData);
      } else {
        await apiClient.post('frequencies', frequencyData);
      }
      
      if (onSubmitSuccess) {
        onSubmitSuccess();
      } else {
        router.push('/mistura-admin/side-effects/frequency');
        router.refresh();
      }
    } catch (err) {
      console.error('Error saving frequency:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while saving the frequency');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          {initialData ? 'Edit Frequency' : 'Add New Frequency'}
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
              placeholder="Enter frequency name"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-1">
              Description
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter frequency description"
              className="min-h-[100px]"
              disabled={loading}
            />
          </div>
          
          <div className="flex gap-4 pt-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push('/mistura-admin/side-effects/frequency')}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Frequency'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}