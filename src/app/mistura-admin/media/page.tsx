"use client"

import React, { useEffect, useState } from "react"
import AdminPageMenu from "../components/admin-page-menu"
import { apiClient } from "@/lib/api-client"

interface MediaItem {
  id: number
  type: "image" | "video"
  title?: string
  description?: string
  url: string
  is_active: boolean
}

export default function MediaListPage() {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMedia = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiClient.get("media")
      const data = res?.data ?? res
      setItems(Array.isArray(data) ? data : (data?.data ?? []))
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Failed to fetch media"
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMedia()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this media item?")) return
    try {
      await apiClient.delete(`media/${id}`)
      await fetchMedia()
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Delete failed"
      alert(message)
    }
  }

  return (
    <div className="container mx-auto px-6 space-y-6">
      <AdminPageMenu
        title="Manage Media"
        subtitle="Media Library"
        actionHref="/mistura-admin/media/new"
        actionLabel="Add New"
      />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map(item => (
          <div key={item.id} className="border rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-medium">{item.title || "Untitled"}</h2>
                <p className="text-sm text-muted-foreground">{item.type.toUpperCase()}</p>
              </div>
              <button onClick={() => handleDelete(item.id)} className="px-3 py-1 text-sm rounded-md bg-destructive text-destructive-foreground hover:opacity-90">
                Delete
              </button>
            </div>
            <div className="text-sm break-all">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{item.url}</a>
            </div>
            {item.type === "image" && item.url && item.url.includes("http") && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.url} alt={item.title || "image"} className="w-full h-40 object-cover rounded-md" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}