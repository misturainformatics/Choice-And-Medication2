import { apiClient } from '@/lib/api-client'
import { ConditionForm } from '../components/condition-form'
import { Condition, ConditionFormData } from '../types'
import AdminPageMenu from '../../components/admin-page-menu';

interface ConditionEditPageProps {
  params: Promise<{ id: string }>
}

export default async function ConditionEditPage({ params }: ConditionEditPageProps) {
  const conditionId = (await params).id;
  let condition: Condition | null = null;
  const response = await apiClient.get(`conditions/${conditionId}`);
  //return <pre>{JSON.stringify(response, null, 2)}</pre>
  try {
    condition = response;
  } catch (error) {
    console.error('Error fetching condition:', error);
    // Handle error, e.g., redirect to a 404 page or display an error message
  }

  const regions = await apiClient.get('regions');
  const screenTypes = await apiClient.get('screen-types');

  const handleSave = async (formData: ConditionFormData) => {
    "use server"
    try {
      // Ensure the ID is included from the URL parameter
      const dataToSave = {
        ...formData,
        id: parseInt(conditionId)
      };
      const response = await apiClient.put(`conditions/${conditionId}`, dataToSave);
      return response.data; // Return the updated condition data
    } catch (error) {
      console.error('Error updating condition:', error);
      throw error; // Re-throw to be caught by the form component
    }
  };

  if (!condition) {
    return <div className="p-6">Condition not found.</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <AdminPageMenu
          subtitle="Manage Conditions"
          title="Edit Condition"
        />
      <ConditionForm
        condition={condition}
        regions={regions}
        screenTypes={screenTypes}
        onSave={handleSave}
      />
    </div>
  );
}