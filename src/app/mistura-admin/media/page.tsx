"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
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
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-end justify-between border-b pb-4">
        <div>
          <p className="text-sm text-muted-foreground">Media Library</p>
          <h1 className="text-3xl font-bold tracking-tight">Manage Media</h1>
        </div>
        <Link
          href="/mistura-admin/media/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="inline-block"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Add New</span>
        </Link>
      </div>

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