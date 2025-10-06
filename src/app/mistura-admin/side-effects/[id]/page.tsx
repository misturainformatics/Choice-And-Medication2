import { apiClient } from "@/lib/api-client";
import { SideEffectForm } from "../components/side-effects-form";
import { SideEffect } from "../types";

interface SideEffectEditPageProps {
  params: Promise<{ id: string }>;
}

export default async function SideEffectEditPage({
  params,
}: SideEffectEditPageProps) {
  const sideEffectId = (await params).id;
  let sideEffect: SideEffect | null = null;

  try {
    const response = await apiClient.get(`side-effects/${sideEffectId}`);
    sideEffect = response;
  } catch (error) {
    console.error("Error fetching side effect:", error);
    // Handle error, e.g., redirect to a 404 page or display an error message
  }

  /* const handleSave = async (formData: SideEffectFormData) => {
    "use server"
    console.log("🚀 ~ handleSave ~ formData:", formData)
    try {
      // Ensure the ID is included from the URL parameter
      const dataToSave = {
        ...formData,
        id: parseInt(sideEffectId)
      };
      const response = await apiClient.put(`side-effects/${sideEffectId}`, dataToSave);
      return response.data; // Return the updated side effect data
    } catch (error) {
      console.error('Error updating side effect:', error);
      throw error; // Re-throw to be caught by the form component
    }
  }; */

  const handleSubmit = async () => {
    "use server"
  }

  if (!sideEffect) {
    return <div className="p-6">Side effect not found.</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <SideEffectForm
        initialData={sideEffect}
        onSubmitSuccess={handleSubmit}
      />
    </div>
  );
}
