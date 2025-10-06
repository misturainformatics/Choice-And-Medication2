"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";
import { FactSheetCategory } from "@/app/mistura-admin/fact-sheets/types";

// Make this a client component

interface FactSheet {
  id: number;
  title: string;
  sub_text: string;
  summary: string;
  status: boolean;
  fact_sheet_category: {
    id: number;
    name: string;
    description: string;
  };
}

interface FactSheetByCategoryProps {
  categoryId: string;
  portal: string
}

const FactSheetByCategory = ({ categoryId, portal }: FactSheetByCategoryProps) => {
  const [factSheets, setFactSheets] = useState<FactSheet[]>([]);
  const [category, setCategory] = useState<FactSheetCategory>({} as FactSheetCategory);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Get fact sheets for this category
        const response = await apiClient.get(`fact-sheets/category/${categoryId}`);
        setFactSheets(response.data || []);
        
        // Get category details
        const categoryResponse = await apiClient.get(`fact-sheet-categories/${categoryId}`);
        setCategory(categoryResponse.data || {});
      } catch (error) {
        console.error('Error fetching fact sheets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-12 w-64 mb-2" />
          <Skeleton className="h-6 w-full max-w-lg" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <Skeleton className="h-8 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-4" />
                <Skeleton className="h-4 w-full mb-6" />
                <Skeleton className="h-6 w-32 ml-auto" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category?.name || 'Category'} Fact Sheets</h1>
        <p className="text-gray-600">{category?.description || ''}</p>
      </div>
      
      {factSheets.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-gray-500">No fact sheets available for this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {factSheets.map((factSheet: FactSheet) => (
            <Card key={factSheet.id} className="bg-white shadow-md hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {factSheet.title}
                </h3>
                {factSheet.sub_text && (
                  <p className="text-gray-600 mb-4">{factSheet.sub_text}</p>
                )}
                <Link href={`/${portal}/fact-sheets/view/${factSheet.id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                  Read More
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default FactSheetByCategory