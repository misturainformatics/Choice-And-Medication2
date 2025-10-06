import { apiClient } from '@/lib/api-client';
import { Medication } from '@/app/mistura-admin/medications/types';
import { Button } from '@/components/ui/button';
import SeeMore from '@/components/SeeMore';

interface MedicationViewPageProps {
  params: Promise<{ name: string }>;
}

export default async function MedicationViewPage({ params }: MedicationViewPageProps) {
  const medicationName = (await params).name;
  let medication: Medication | null = null;

  try {
    medication = await apiClient.get(`retrieve/medications?name=${medicationName}`);
  } catch (error) {
    console.error('Error fetching medication details:', error);
    // Handle error, e.g., display an error message or redirect
    return <div className="p-6">Error loading medication details.</div>;
  }

  if (!medication) {
    return <div className="p-6">Medication not found.</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{medication.name}</h1>
      <p className="text-lg text-gray-700" dangerouslySetInnerHTML={{ __html: medication.description || '_' }} />
      {/* You can add more details here, e.g., sections, questions, etc. */}
      <div className="border-2 border-primary p-3">
        <p>Print</p> 
      <div className="flex gap-4 my-5">
        <Button className="text-white">Pil</Button>
        <Button className="text-white">BIL</Button>
        <Button className="text-white">Quil</Button>
      </div>
      </div>
      <SeeMore medication={medication.name} />
    </div>
  );
}
