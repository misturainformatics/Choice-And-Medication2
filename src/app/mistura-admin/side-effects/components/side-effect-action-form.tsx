import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
//import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SideEffectAction } from "../types";
import { apiClient } from "@/lib/api-client";

interface SideEffectActionFormProps {
  initialData?: SideEffectAction | null;
  onSubmitSuccess?: () => void;
}

export function SideEffectActionForm({
  initialData = null,
  onSubmitSuccess,
}: SideEffectActionFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.text || "");
  //const [description, setDescription] = useState(initialData?.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const actionData = {
        text: name,
      };

      if (initialData) {
        await apiClient.put(
          `side-effect-actions/${initialData.id}`,
          actionData
        );
      } else {
        await apiClient.post("side-effect-actions", actionData);
      }

      if (onSubmitSuccess) {
        onSubmitSuccess();
      } else {
        router.push("/mistura-admin/side-effects/actions");
        router.refresh();
      }
    } catch (err) {
      console.error("Error saving side-effect action:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while saving the side-effect action"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          {initialData
            ? "Edit Side-Effect Action"
            : "Add New Side-Effect Action"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md">{error}</div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Action Name *
            </label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter action name"
              disabled={loading}
            />
          </div>

          {/* <div>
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
              placeholder="Enter action description"
              className="min-h-[100px]"
              disabled={loading}
            />
          </div> */}

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.push("/mistura-admin/side-effects/actions")}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Action"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
