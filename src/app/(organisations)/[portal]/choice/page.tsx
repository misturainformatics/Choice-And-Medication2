"use client"

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { Button } from "@/components/ui/button";

interface Condition {
  id: number;
  name: string;
}

interface Medication {
  id: number;
  name: string;
  description: string | null;
  condition_ids?: number[];
}

interface Option {
  id: number;
  name: string;
}

function SimpleSelect({ label, value, onChange, options, placeholder }: {
  label: string;
  value?: number | "";
  onChange: (val: number) => void;
  options: Option[];
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(Number(e.target.value))}
        className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
      >
        <option value="" disabled>
          {placeholder || `Select ${label.toLowerCase()}`}
        </option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function MedicationCompareTable({ medications }: { medications: Medication[] }) {
  if (!medications.length) return null;

  const columns = medications;
  return (
    <div className="mt-6 overflow-x-auto">
      <div className="mb-2 text-sm text-gray-600">Comparing {medications.length} medications</div>
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th className="border-b p-3 text-left">Field</th>
            {columns.map((m) => (
              <th key={m.id} className="border-b p-3 text-left">{m.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border-t p-3 font-medium">Name</td>
            {columns.map((m) => (
              <td key={`name-${m.id}`} className="border-t p-3">{m.name}</td>
            ))}
          </tr>
          <tr>
            <td className="border-t p-3 font-medium">Description</td>
            {columns.map((m) => (
              <td key={`desc-${m.id}`} className="border-t p-3 text-sm text-gray-700">
                {m.description || "-"}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const ChoicePage = () => {
  const params = useParams();
  const portal = typeof params.portal === "string" ? params.portal : Array.isArray(params.portal) ? params.portal[0] : "";

  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState<string>("");
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [selectedConditionId, setSelectedConditionId] = useState<number | "">("");
  const [allMedications, setAllMedications] = useState<Medication[]>([]);
  const [filteredMedications, setFilteredMedications] = useState<Medication[]>([]);
  const [selectedMedicationIds, setSelectedMedicationIds] = useState<number[]>([]);
  const [viewMedication, setViewMedication] = useState<Medication | null>(null);
  const [loadingConditions, setLoadingConditions] = useState(false);
  const [loadingMedications, setLoadingMedications] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConditions = async () => {
      setLoadingConditions(true);
      setError(null);
      try {
        const response = await apiClient.get("conditions");
        const list = Array.isArray(response) ? response : (response?.data ?? []);
        setConditions(list);
      } catch (err) {
        console.error("Error fetching conditions:", err);
        setError(err instanceof Error ? err.message : "Failed to load conditions");
      } finally {
        setLoadingConditions(false);
      }
    };
    fetchConditions();
  }, []);

  useEffect(() => {
    const fetchMedications = async () => {
      if (!selectedConditionId) {
        setFilteredMedications([]);
        return;
      }
      setLoadingMedications(true);
      setError(null);
      try {
        const resp = await apiClient.get("medications");
        const meds: Medication[] = Array.isArray(resp) ? resp : (resp?.data ?? []);
        setAllMedications(meds || []);
        const filtered = (meds || []).filter((m: Medication) =>
          Array.isArray(m.condition_ids) && m.condition_ids.includes(Number(selectedConditionId))
        );
        setFilteredMedications(filtered);
        setSelectedMedicationIds([]);
        setViewMedication(null);
      } catch (err) {
        console.error("Error fetching medications:", err);
        setError(err instanceof Error ? err.message : "Failed to load medications");
      } finally {
        setLoadingMedications(false);
      }
    };
    fetchMedications();
  }, [selectedConditionId]);

  const selectedMedications = useMemo(
    () => filteredMedications.filter((m) => selectedMedicationIds.includes(m.id)),
    [filteredMedications, selectedMedicationIds]
  );

  const toggleMedicationSelection = (id: number) => {
    setSelectedMedicationIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clearSelection = () => {
    setSelectedMedicationIds([]);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Choice – Medication Comparison</h1>
        <p className="text-gray-600">Portal: {portal || "-"}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Age</label>
          <input
            type="number"
            min={0}
            value={age}
            onChange={(e) => setAge(e.target.value ? Number(e.target.value) : "")}
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Enter age"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </div>

        <SimpleSelect
          label="Condition"
          value={selectedConditionId}
          onChange={(val) => setSelectedConditionId(val)}
          options={conditions}
          placeholder={loadingConditions ? "Loading conditions..." : "Select a condition"}
        />
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {!!selectedConditionId && (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Medications for selected condition</h2>
            {selectedMedicationIds.length > 0 && (
              <Button variant="outline" onClick={clearSelection}>Clear selection</Button>
            )}
          </div>
          {loadingMedications ? (
            <div className="text-gray-600">Loading medications...</div>
          ) : filteredMedications.length === 0 ? (
            <div className="text-gray-600">No medications found for this condition.</div>
          ) : (
            <ul className="divide-y">
              {filteredMedications.map((m) => (
                <li key={m.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{m.name}</div>
                    <div className="text-sm text-gray-600 line-clamp-2">{m.description || "-"}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={selectedMedicationIds.includes(m.id)}
                        onChange={() => toggleMedicationSelection(m.id)}
                      />
                      Select
                    </label>
                    <Button onClick={() => setViewMedication(m)}>
                      View
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {viewMedication && (
        <div className="bg-white rounded-lg border p-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Medication Details</h3>
            <Button variant="outline" onClick={() => setViewMedication(null)}>Close</Button>
          </div>
          <div className="mt-3">
            <div className="font-medium text-gray-900">{viewMedication.name}</div>
            <div className="text-sm text-gray-700 whitespace-pre-wrap mt-2">
              {viewMedication.description || "No description available."}
            </div>
          </div>
        </div>
      )}

      {selectedMedications.length >= 2 && (
        <MedicationCompareTable medications={selectedMedications} />
      )}
    </div>
  );
};

export default ChoicePage;
