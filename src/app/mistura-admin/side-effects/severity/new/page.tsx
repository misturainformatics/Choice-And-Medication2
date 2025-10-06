"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface Severity {
  id?: number;
  name: string;
  description?: string;
  level: number;
}

const apiBase = "https://v2.misturadevelopment.org/api";

const simpleApiClient = {
  async post(endpoint: string, data: unknown) {
    const res = await fetch(`${apiBase}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
  },
};

const Button = ({ children, onClick, disabled, style }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean; style?: React.CSSProperties }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{ padding: "8px 16px", borderRadius: 6, border: "1px solid #1976d2", background: disabled ? "#90caf9" : "#1976d2", color: "#fff", cursor: disabled ? "not-allowed" : "pointer", ...style }}
  >
    {children}
  </button>
);

const GoBack = ({ title }: { title: string }) => {
  const router = useRouter();
  return (
    <button onClick={() => router.back()} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#1976d2", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}>
      ← Back to {title}
    </button>
  );
};

export default function NewSeverityPage() {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [level, setLevel] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (level < 1) {
      setError("Level must be at least 1");
      return;
    }
    try {
      setLoading(true);
      const payload: Severity = { name: name.trim(), description: description.trim() || undefined, level };
      await simpleApiClient.post("severities", payload);
      setSuccess("Severity created successfully.");
      setName("");
      setDescription("");
      setLevel(1);
      setTimeout(() => {
        router.back();
      }, 800);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Failed to create severity";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <GoBack title="Side Effects" />
        <h1 style={{ margin: 0 }}>Create Severity</h1>
      </div>

      <div style={{ border: "1px solid #e0e0e0", borderRadius: 8, padding: 16 }}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>Name *</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Mild" style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: 6 }} />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description" style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: 6, minHeight: 80, resize: "vertical" as const }} />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>Level *</label>
          <input type="number" value={level} min={1} onChange={(e) => setLevel(Number(e.target.value))} placeholder="e.g., 1" style={{ width: 120, padding: "8px 12px", border: "1px solid #ccc", borderRadius: 6 }} />
        </div>

        {error && <p style={{ color: "#d32f2f" }}>{error}</p>}
        {success && <p style={{ color: "#2e7d32" }}>{success}</p>}

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Button style={{ background: "#9e9e9e", borderColor: "#9e9e9e" }} onClick={() => router.back()}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Create"}
          </Button>
        </div>
      </div>
    </div>
  );
}