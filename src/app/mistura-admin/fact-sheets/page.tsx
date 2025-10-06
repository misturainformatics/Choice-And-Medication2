import { apiClient } from "@/lib/api-client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus, Edit, Trash2 } from "lucide-react";

interface FactSheetCategory {
  id: number;
  name: string;
  description: string;
  status: boolean;
}

interface FactSheet {
  id: number;
  title: string;
  sub_text: string;
  summary: string;
  status: boolean;
  fact_sheet_category: FactSheetCategory;
  created_at: string;
  updated_at: string;
}


const FactSheetsPage = async () => {
  let factSheets: FactSheet[] = [];
  let categories: FactSheetCategory[] = [];
  
  try {
    const [factSheetsResponse, categoriesResponse] = await Promise.all([
      apiClient.get('fact-sheets'),
      apiClient.get('fact-sheet-categories')
    ]);
    
    factSheets = factSheetsResponse.data || [];
    categories = categoriesResponse.data || [];
  } catch (error) {
    console.error('Error fetching fact sheets:', error);
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Fact Sheets Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage fact sheets and categories for medications, conditions, and lifestyle information.
          </p>
        </div>
        <div className="flex space-x-2">
          <Button asChild variant="outline">
            <Link href="/mistura-admin/fact-sheets/categories">
              <FileText className="mr-2 h-4 w-4" />
              Manage Categories
            </Link>
          </Button>
          <Button asChild>
            <Link href="/mistura-admin/fact-sheets/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Fact Sheet
            </Link>
          </Button>
        </div>
      </div>

      {/* Categories Overview */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Categories Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((category) => {
            const categoryFactSheets = factSheets.filter(
              (fs) => fs.fact_sheet_category.id === category.id
            );
            return (
              <Card key={category.id} className="border-2">
                <CardHeader className="pb-1">
                  <CardTitle className="text-lg flex items-center justify-between">
                    {category.name}
                    <Badge variant={category.status ? "default" : "secondary"}>
                      {category.status ? "Active" : "Inactive"}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {categoryFactSheets.length} fact sheet{categoryFactSheets.length !== 1 ? 's' : ''}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Fact Sheets List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">All Fact Sheets ({factSheets.length})</h2>
        {factSheets.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No fact sheets found</h3>
              <p className="text-muted-foreground text-center mb-4">
                Get started by creating your first fact sheet.
              </p>
              <Button asChild>
                <Link href="/mistura-admin/fact-sheets/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Fact Sheet
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {factSheets.map((factSheet) => (
              <Card key={factSheet.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{factSheet.title}</CardTitle>
                      <CardDescription className="mt-1">
                        Category: {factSheet.fact_sheet_category.name}
                      </CardDescription>
                      {factSheet.summary && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {factSheet.summary}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge variant={factSheet.status ? "default" : "secondary"}>
                        {factSheet.status ? "Active" : "Inactive"}
                      </Badge>
                      <div className="flex gap-1">
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/mistura-admin/fact-sheets/${factSheet.id}`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button size="sm" variant="outline" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-xs text-muted-foreground">
                    Created: {new Date(factSheet.created_at).toLocaleDateString()}
                    {factSheet.updated_at !== factSheet.created_at && (
                      <span className="ml-4">
                        Updated: {new Date(factSheet.updated_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FactSheetsPage;