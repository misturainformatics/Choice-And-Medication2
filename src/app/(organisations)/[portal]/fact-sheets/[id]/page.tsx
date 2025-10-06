import React from "react";
import { notFound } from "next/navigation";
import FactSheetByCategory from "../../components/fact-sheet-by-category";
import { apiClient } from "@/lib/api-client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{
    id: string;
    portal: string
  }>;
  //searchParams?: { [key: string]: string | string[] | undefined };
}

const FactSheetCategoryPage = async ({ params }: PageProps) => {
  const categoryId = (await params).id;
  
  const {portal} = await params;
  // Validate that the category exists
  try {
    await apiClient.get(`fact-sheet-categories/${categoryId}`);
  } catch {
    return notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <Link 
          href={`/${portal}/fact-sheets`}
          className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Categories
        </Link>
      </div>
      
      <FactSheetByCategory categoryId={categoryId} portal={portal} />
    </div>
  );  
};

export default FactSheetCategoryPage;
