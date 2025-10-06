import { apiClient } from "@/lib/api-client";
import FactSheetCategoryList from "./components/fact-sheet-category-list";
import { FactSheetCategory } from "../types";


const getFactsheetCategories = async (): Promise<FactSheetCategory[]> => {
  const response = await apiClient.get("fact-sheet-categories");
  return response.data;
}


export default async function FactSheetCategoriesPage() {
  const categories = await getFactsheetCategories();
  //const router = useRouter();
  //const [categories, setCategories] = useState<FactSheetCategory[]>([]);
  //const [loading, setLoading] = useState(true);
  //const [error, setError] = useState<string | null>(null);

  /* useEffect(() => {
    fetchCategories();
  }, []); */

  /* const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/api/fact-sheet-categories");
      setCategories(response.data.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }; */

  const handleDelete = async (id: number) => {
    "use server"
    if (!confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await apiClient.delete(`/fact-sheet-categories/${id}`);
      //setCategories(categories.filter(category => category.id !== id));
    } catch (err) {
      console.error("Error deleting category:", err);
      alert("Failed to delete category");
    }
  };

  /* if (loading) {
    return (
      <div className="container mx-auto py-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <Skeleton className="h-8 w-64 mb-2" />
                <Skeleton className="h-4 w-96" />
              </div>
              <Skeleton className="h-10 w-32" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between items-center p-4 border rounded">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-64" />
                  </div>
                  <div className="flex space-x-2">
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-8" />
                    <Skeleton className="h-8 w-8" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-6">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-red-800">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  } */
 //return <pre>{JSON.stringify(categories, null, 2)}</pre>

  return (
    <div>
      <FactSheetCategoryList categories={categories} handleDelete={handleDelete} />
    </div>
  );
}