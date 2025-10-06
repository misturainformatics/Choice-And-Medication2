"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Save, ArrowLeftCircleIcon } from "lucide-react";
import { toast } from "sonner";
import { Medication } from "@/hooks/useMedicationSearch";
import TiptapEditor from "../../components/tiptap-editor";
import { apiClient } from "@/lib/api-client";
import { DrugClassFormData, DrugClassFormProps } from "../types";
import Link from "next/link";

/* interface MedicationWithDescription {
  id: number;
  name: string;
  description: string;
} */

export default function DrugClassForm({
  drugClass,
  onSave,
}: DrugClassFormProps) {
  const [formData, setFormData] = useState<DrugClassFormData>({
    name: drugClass?.name || "",
    description: drugClass?.description || "",
    medication_ids: drugClass?.medications?.map((m) => m.id) || [],
    medication_descriptions:
      drugClass?.medications?.reduce((acc, m) => {
        if (m.pivot?.description) {
          acc[m.id] = m.pivot.description;
        }
        return acc;
      }, {} as Record<number, string>) || {},
  });

  const [selectedMedications, setSelectedMedications] = useState<Medication[]>(
    drugClass?.medications || []
  );
  const [medicationDescriptions, setMedicationDescriptions] = useState<
    Record<number, string>
  >(
    drugClass?.medications?.reduce((acc, m) => {
      if (m.pivot?.description) {
        acc[m.id] = m.pivot.description;
      }
      return acc;
    }, {} as Record<number, string>) || {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all medications
  const [allMedications, setAllMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const searchMedications = async () => {
      if (!searchTerm.trim()) {
        // If search term is empty, show all medications
        return;
      }

      setLoading(true);
      try {
        const response = await apiClient.get(
          `search/medications?name=${searchTerm}`
        );
        if (response.length) {
          //const data = await response.json();
          setAllMedications(response);
        }
      } catch (error) {
        console.error("Error searching medications:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce the search to avoid too many API calls
    const timeoutId = setTimeout(searchMedications, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    const fetchMedications = async () => {
      setLoading(true);
      try {
        const response = await apiClient.get("medications");
        if (response.ok) {
          const data = await response.json();
          setAllMedications(data);
        }
      } catch (error) {
        console.error("Error fetching medications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMedications();
  }, []);

  // Filter medications based on search term
  const filteredMedications = allMedications.filter((med) =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Initialize form data when drugClass prop changes
  useEffect(() => {
    if (drugClass) {
      const medicationIds = drugClass.medications?.map((med) => med.id) || [];
      const descriptions: { [key: number]: string } = {};
      const medicationDescArray: string[] = [];

      drugClass.medications?.forEach((med, index) => {
        descriptions[med.id] = med.pivot?.description || "";
        medicationDescArray[index] = med.pivot?.description || "";
      });

      setFormData({
        name: drugClass.name || "",
        description: drugClass.description || "",
        medication_ids: medicationIds,
        medication_descriptions: medicationDescArray,
      });

      setSelectedMedications(
        drugClass.medications?.map((med) => ({
          id: med.id,
          name: med.name,
          description: med.description,
        })) || []
      );

      setMedicationDescriptions(descriptions);
    }
  }, [drugClass]);

  // Update form data when selected medications change
  useEffect(() => {
    const medicationIds = selectedMedications.map((med) => med.id);
    const medicationDescArray = selectedMedications.map(
      (med) => medicationDescriptions[med.id] || ""
    );

    setFormData((prev) => ({
      ...prev,
      medication_ids: medicationIds,
      medication_descriptions: medicationDescArray,
    }));
  }, [selectedMedications, medicationDescriptions]);

  const handleInputChange = (
    field: keyof Pick<DrugClassFormData, "name" | "description">,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  /* const handleMedicationSelectionChange = (selectedValues: string[]) => {
    const selectedIds = selectedValues.map(Number);
    const newSelectedMedications = allMedications.filter((med: Medication) =>
      selectedIds.includes(med.id)
    );
    setSelectedMedications(newSelectedMedications);

    // Update form data
    setFormData((prev) => ({
      ...prev,
      medication_ids: selectedIds,
    }));
  }; */

  const handleMedicationDescriptionChange = (
    medicationId: number,
    description: string
  ) => {
    setMedicationDescriptions((prev) => ({
      ...prev,
      [medicationId]: description,
    }));

    // Update form data
    setFormData((prev) => ({
      ...prev,
      medication_descriptions: {
        ...prev.medication_descriptions,
        [medicationId]: description,
      },
    }));
  };

  const removeMedication = (medicationId: number) => {
    setSelectedMedications((prev) =>
      prev.filter((med) => med.id !== medicationId)
    );
    setMedicationDescriptions((prev) => {
      const newDescriptions = { ...prev };
      delete newDescriptions[medicationId];
      return newDescriptions;
    });

    // Update form data
    setFormData((prev) => {
      const newMedicationDescriptions = { ...prev.medication_descriptions };
      delete newMedicationDescriptions[medicationId];
      return {
        ...prev,
        medication_ids: prev.medication_ids.filter((id) => id !== medicationId),
        medication_descriptions: newMedicationDescriptions,
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Drug class name is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSave(formData);
      toast.success(
        drugClass
          ? "Drug class updated successfully"
          : "Drug class created successfully"
      );
    } catch (error) {
      console.error("Error saving drug class:", error);
      toast.error("Failed to save drug class");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* const medicationOptions = filteredMedications.map((med: Medication) => ({
    label: med.name,
    value: med.id.toString(),
  }));

  const selectedMedicationValues = selectedMedications.map((med) =>
    med.id.toString()
  ); */

  return (
    <Card className="w-container mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Link href='/mistura-admin/drug-class'>
            <ArrowLeftCircleIcon />
          </Link>
        
          {drugClass ? "Edit Drug Class" : "Create New Drug Class"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1  gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter drug class name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <TiptapEditor
                content={formData.description}
                onChange={(content) =>
                  handleInputChange("description", content)
                }
              />
              {/* <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Enter drug class description"
                rows={3}
              /> */}
            </div>
          </div>

          {/* Medication Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Medications</Label>
              <div className="space-y-4">
                {/* Search Input */}
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search medications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                  {loading && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                    </div>
                  )}
                </div>

                {/* Search Results */}
                {searchTerm && (
                  <div className="border rounded-md max-h-48 overflow-y-auto">
                    {filteredMedications.length > 0 ? (
                      filteredMedications.map((medication) => (
                        <div
                          key={medication.id}
                          className="p-2 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                          onClick={() => {
                            if (
                              !selectedMedications.find(
                                (m) => m.id === medication.id
                              )
                            ) {
                              const newSelected = [
                                ...selectedMedications,
                                medication,
                              ];
                              setSelectedMedications(newSelected);
                              setFormData((prev) => ({
                                ...prev,
                                medication_ids: [
                                  ...prev.medication_ids,
                                  medication.id,
                                ],
                              }));
                              setSearchTerm(""); // Clear search after selection
                            }
                          }}
                        >
                          <div className="font-medium">{medication.name}</div>
                          {/* {medication.description && (
                            <div className="text-sm text-gray-600">
                              {medication.description}
                            </div>
                          )} */}
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500">
                        No medications found matching &quot;{searchTerm}&quot;
                      </div>
                    )}
                  </div>
                )}

                {/* Selected Medications */}
                {selectedMedications.length > 0 && (
                  <div className="space-y-3 bg-purple-50 p-4 rounded-md border-4 border-slate-100 ">
                    <Label className="text-md font-medium">
                      Selected Medications
                    </Label>
                    {selectedMedications.map((medication) => (
                      <Card key={medication.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{medication.name}</div>
                            <div className="mt-2">
                              <Label
                                htmlFor={`desc-${medication.id}`}
                                className="text-sm"
                              >
                                Description (optional)
                              </Label>
                              <Textarea
                                id={`desc-${medication.id}`}
                                placeholder="Add a description for this medication in this drug class..."
                                value={
                                  medicationDescriptions[medication.id] || ""
                                }
                                onChange={(e) =>
                                  handleMedicationDescriptionChange(
                                    medication.id,
                                    e.target.value
                                  )
                                }
                                className="mt-1"
                                rows={2}
                              />
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeMedication(medication.id)}
                            className="ml-2 text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isSubmitting || !formData.name.trim()}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              {isSubmitting
                ? "Saving..."
                : drugClass
                ? "Update Drug Class"
                : "Create Drug Class"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
