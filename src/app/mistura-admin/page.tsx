import { apiClient } from "@/lib/api-client";
import AdminDashboardCard from "./components/admin-dashboard.card";

const AdminPage = async () => {
  const models = await apiClient.get('admin/dashboard')
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">Overview of content and entities</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {models.map((section: { name: string, count: number, link: string }, i: number) => (
          <AdminDashboardCard key={(section.link ?? section.name) + '-' + i} model={section} />
        ))}
      </div>
    </div>
  );
};

export default AdminPage;