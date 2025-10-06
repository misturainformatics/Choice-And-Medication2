import { Card } from "@/components/ui/card";
import { apiClient } from "@/lib/api-client";
import Link from "next/link";
import React from "react";

const FactSheetHome = async () => {
  //get fact sheet categories
  const response = await apiClient.get("fact-sheet-categories");
  //return <pre>{JSON.stringify(response, null, 2)}</pre>

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-bold mb-6">Fact Sheet Categories</h2>
      {/* add a page description */}
      <p className="text-gray-600 mb-6">
        Browse through our fact sheet categories to find detailed information on
        various topics.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {response.data.map(
          (category: { id: string; name: string; description: string }) => (
            <Link key={category.id} href={`fact-sheets/${category.id}`}>
              <Card className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.description}</p>
              </Card>
            </Link>
          )
        )}
      </div>
    </div>
  );
};

export default FactSheetHome;
