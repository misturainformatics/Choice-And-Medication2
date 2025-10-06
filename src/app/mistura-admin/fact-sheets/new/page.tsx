import { apiClient } from "@/lib/api-client";
import FactSheetForm from "../components/fact-sheet-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import GoBack from "@/components/GoBack";
import { FactSheetCategory } from "../types";

/* interface FactSheetCategory {
  id: number;
  name: string;
  description: string;
  status: boolean;
} */

const NewFactSheetPage = async () => {
  let categories: FactSheetCategory[] = [];
  
  try {
    const response = await apiClient.get('fact-sheet-categories/active');
    categories = response.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }

  return (
    <div className="p-6">
      <GoBack title="Fact Sheets" />
      
      <div className="container mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Create New Fact Sheet</CardTitle>
            <CardDescription>
              Add a new fact sheet with detailed information for users.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FactSheetForm categories={categories} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewFactSheetPage;