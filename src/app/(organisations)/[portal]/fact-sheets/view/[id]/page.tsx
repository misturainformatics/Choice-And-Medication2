import React from 'react';
import { apiClient } from '@/lib/api-client';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft } from 'lucide-react';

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

interface PageProps {
  params: Promise<{
    id: string;
    portal: string;
  }>;
  //searchParams?: { [key: string]: string | string[] | undefined };
}

const FactSheetViewPage = async ({ params }: PageProps) => {
  const {id, portal} = await params
  // Fetch the fact sheet data
  try {
    const response = await apiClient.get(`fact-sheets/${id}`);
    
    if (!response.data || !response.data.status) {
      return notFound();
    }
    
    const factSheet: FactSheet = response.data;
    
    return (
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <div className="mb-6">
          <Link href={`/${portal}/fact-sheets/${factSheet.fact_sheet_category.id}`} passHref>
            <Button variant="ghost" className="pl-0 flex items-center text-gray-600 hover:text-gray-900">
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back to {factSheet.fact_sheet_category.name} Fact Sheets
            </Button>
          </Link>
        </div>
        
        <Card className="bg-white shadow-md">
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">{factSheet.title}</h1>
            
            {factSheet.sub_text && (
              <p className="text-xl text-gray-600 mb-6">{factSheet.sub_text}</p>
            )}
            
            <div className="prose max-w-none text-gray-700">
              <p className="whitespace-pre-wrap">{factSheet.summary}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  } catch (error) {
    console.error('Error fetching fact sheet:', error);
    return notFound();
  }
};

export default FactSheetViewPage;