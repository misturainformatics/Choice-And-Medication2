"use client";

import { useRouter } from "next/navigation";
import { RegionForm } from "../components/region-form";
import AdminPageMenu from "../../components/admin-page-menu";

export default function NewRegionPage() {
  const router = useRouter();

  return (
    <div className="">
      <AdminPageMenu title="Add New Region" subtitle="Manage region" />

      <div className="container mx-auto">
        <RegionForm
          onSubmitSuccess={() => router.push("/mistura-admin/regions")}
        />
      </div>
    </div>
  );
}
