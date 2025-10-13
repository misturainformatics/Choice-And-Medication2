import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "./components/admin-sidebar";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="w-full">
        <SidebarTrigger />
        <div className="flex flex-1 flex-col px-6 w-full">
          <div className="@container/main flex flex-1 flex-col gap-2">
              {children}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
};

export default AdminLayout;
