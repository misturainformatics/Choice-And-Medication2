import { apiClient } from "@/lib/api-client";
import AdminDashboardCard from "./components/admin-dashboard.card";


const AdminPage = async () => {
    const models = await apiClient.get('admin/dashboard')
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {models.map((section: { name: string, count: number, link: string }, i: number) => (
                    <AdminDashboardCard key={i} model={section} />
                ))}
            </div>
        </div>
    );
};

export default AdminPage;