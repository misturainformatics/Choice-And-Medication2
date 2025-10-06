import { apiClient } from '@/lib/api-client'
import { MedicationForm } from '../components/medication-form'
import { Medication, MedicationFormData } from '../types'

interface MedicationEditPageProps {
  params: Promise<{ id: string }>
}


export default async function MedicationEditPage({ params }: MedicationEditPageProps) {
  const medicationName = (await params).id;
  let medication: Medication | null = null;

  try {
    const response = await apiClient.get(`medications/${medicationName}`);
    medication = response.data;
  } catch (error) {
    console.error('Error fetching medication:', error);
    // Handle error, e.g., redirect to a 404 page or display an error message
  }

  const regions = await apiClient.get('regions');
  const screenTypes = await apiClient.get('screen-types');
  const conditions = await apiClient.get('conditions');
  const drugClasses = await apiClient.get('drug-classes');

  const handleSave = async (formData: MedicationFormData) => {
    "use server"
    console.log("🚀 ~ handleSave ~ formData:", formData)
    try {
      // Ensure the ID is included from the URL parameter
      const dataToSave = {
        ...formData,
        id: parseInt(medicationName)
      };
      const response = await apiClient.put(`medications/${medicationName}`, dataToSave);
      return response.data; // Return the updated medication data
    } catch (error) {
      console.error('Error updating medication:', error);
      throw error; // Re-throw to be caught by the form component
    }
  };

  if (!medication) {
    return <div className="p-6">Medication not found.</div>;
  }

  return (
    <div className="container mx-auto p-6">
        {/* <pre>{JSON.stringify(medication, null, 2)}</pre> */}
      <MedicationForm
        medication={medication}
        regions={regions}
        screenTypes={screenTypes}
        conditions={conditions}
        drugClasses={drugClasses}
        onSave={handleSave}
      />
    </div>
  );
}
