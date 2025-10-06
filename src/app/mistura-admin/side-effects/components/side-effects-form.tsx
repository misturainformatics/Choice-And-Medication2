"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SideEffect } from "../types";
import { apiClient } from "@/lib/api-client";

interface SideEffectFormProps {
  initialData?: SideEffect | null;
  onSubmitSuccess?: () => void;
}

export function SideEffectForm({ initialData = null }: SideEffectFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  //const [frequencyId, setFrequencyId] = useState(initialData?.frequency_id?.toString() || '')
  //const [severity, setSeverity] = useState(initialData?.severity || '')
  //const [action, setAction] = useState(initialData?.action || '')
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  //const [frequencies, setFrequencies] = useState<Frequency[]>([]);
  //const [loadingFrequencies, setLoadingFrequencies] = useState(true);

  /* useEffect(() => {
    const fetchFrequencies = async () => {
      try {
        const response = await apiClient.get("frequencies");
        setFrequencies(response.data || []);
      } catch (err) {
        console.error("Error fetching frequencies:", err);
        setError("Failed to load frequency options");
      } finally {
        setLoadingFrequencies(false);
      }
    };

    fetchFrequencies();
  }, []); */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const sideEffectData = {
        name,
        description: description || null
      };

      await (initialData
        ? await apiClient.put(`side-effects/${initialData.id}`, sideEffectData)
        : await apiClient.post("side-effects", sideEffectData));
      /* if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      } */

      router.push("/mistura-admin/side-effects/list");
      router.refresh();
    } catch (err) {
      console.error("Error saving side effect:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while saving the side effect"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          {initialData ? "Edit Side Effect" : "Add New Side Effect"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md">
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
              placeholder="Enter side effect name"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium mb-1"
            >
              Description
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter side effect description (optional)"
              rows={4}
            />
          </div>

          <div>
            {/* <label
              htmlFor="frequencyId"
              className="block text-sm font-medium mb-1"
            >
              Frequency *
            </label> */}
            {/* {loadingFrequencies ? (
              <div className="h-11 bg-muted rounded-md flex items-center justify-center">
                Loading frequencies...
              </div>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" className="w-full justify-between">
                    {frequencyId
                      ? frequencies.find((f) => f.id.toString() === frequencyId)
                          ?.name || "Select a frequency"
                      : "Select a frequency"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {frequencies.map((frequency) => (
                    <DropdownMenuItem
                      key={frequency.id}
                      onClick={() => setFrequencyId(frequency.id.toString())}
                    >
                      {frequency.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )} */}
          </div>

          {/* <div>
            <label
              htmlFor="severity"
              className="block text-sm font-medium mb-1"
            >
              Severity *
            </label>
            <Input
              id="severity"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              required
              placeholder="Enter severity (e.g., Mild, Moderate, Severe)"
            />
          </div> */}

          {/* <div>
            <label htmlFor="action" className="block text-sm font-medium mb-1">
              Action
            </label>
            <Textarea
              id="action"
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder="Enter recommended action (optional)"
              rows={3}
            />
          </div> */}

          <div className="flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : initialData
                ? "Update Side Effect"
                : "Create Side Effect"}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/mistura-admin/side-effects")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
