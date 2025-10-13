"use client";

import { useRouter } from "next/navigation";
import { ScreenTypeForm } from "../components/screen-type-form";
import AdminPageMenu from "../../components/admin-page-menu";

export default function NewScreenTypePage() {
  const router = useRouter();

  return (
    <div className="">
      <AdminPageMenu title="Add Screen Type" subtitle="Screen Types"  />
      <div className="max-w-md">
        <ScreenTypeForm
          onSubmitSuccess={() => router.push("/mistura-admin/screen-types")}
        />
      </div>
    </div>
  );
}
