"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import FactSheetForm from "../components/fact-sheet-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FactSheet, FactSheetCategory } from "../types";

/* interface FactSheetCategory {
  id: number;
  name: string;
  description: string;
  status: boolean;
} */

export default function EditFactSheetPage() {
  const params = useParams();
  const factSheetId = params.id as string;
  const [factSheet, setFactSheet] = useState<FactSheet | null>(null);
  const [categories, setCategories] = useState<FactSheetCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch fact sheet and categories in parallel
        const [factSheetResponse, categoriesResponse] = await Promise.all([
          apiClient.get(`/api/fact-sheets/${factSheetId}`),
          apiClient.get("/api/fact-sheet-categories/active")
        ]);
        
        setFactSheet(factSheetResponse.data.data);
        setCategories(categoriesResponse.data.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load fact sheet data");
      } finally {
        setLoading(false);
      }
    };

    if (factSheetId) {
      fetchData();
    }
  }, [factSheetId]);

  if (loading) {
    return (
      <div className="container mx-auto py-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-48" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !factSheet) {
    return (
      <div className="container mx-auto py-6">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-red-800">{error || "Fact sheet not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <Card>
        <CardHeader>
          <CardTitle>Edit Fact Sheet</CardTitle>
          <CardDescription>
            Update the fact sheet information below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FactSheetForm 
            factSheet={factSheet} 
            categories={categories} 
            isEdit={true}
          />
        </CardContent>
      </Card>
    </div>
  );
}