"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";

export default function NewMediaPage() {
  const router = useRouter();
  const [type, setType] = useState<"image" | "video">("image");
  const [source, setSource] = useState<"upload" | "link">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("type", type);
      fd.append("is_active", String(isActive));
      if (title) fd.append("title", title);
      if (description) fd.append("description", description);
      if (source === "upload" && file) {
        fd.append("file", file);
      } else if (source === "link" && url) {
        fd.append("url", url);
      }

      //console.log("🚀 ~ handleSubmit ~ fd:", fd);
      const response = await apiClient.post("media", fd);
      console.log("🚀 ~ handleSubmit ~ response:", response);

      router.push("/mistura-admin/media");
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Failed to create media";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Add Media</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "image" | "video")}
              className="w-full border rounded-md p-2"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as "upload" | "link")}
              className="w-full border rounded-md p-2"
            >
              <option value="upload">Upload</option>
              <option value="link">External Link</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-md p-2"
            placeholder="Optional title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-md p-2"
            rows={3}
            placeholder="Optional description"
          />
        </div>

        {source === "upload" ? (
          <div>
            <label className="block text-sm font-medium mb-1">File</label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full border rounded-md p-2"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium mb-1">URL</label>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full border rounded-md p-2"
              placeholder="https://example.com/media.jpg"
            />
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            id="isActive"
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          <label htmlFor="isActive" className="text-sm">
            Active
          </label>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/mistura-admin/media")}
            className="px-4 py-2 rounded-md border"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
