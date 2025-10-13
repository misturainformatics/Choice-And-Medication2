import { apiClient } from "@/lib/api-client";
import React from "react";
import { DrugClassQAList } from "../../components/drug-class-qa-list";
import Link from "next/link";
import AdminPageMenu from "@/app/mistura-admin/components/admin-page-menu";

const DrugClassQA = async ({ params }: { params: Promise<{ id: number }> }) => {
  //get the qa for this id
  const data = await apiClient.get(`drug-class-qas/${(await params).id}`);

  //return <pre>{JSON.stringify(data, null, 2)}</pre>;
  const onAdd = async (qa: Omit<typeof DrugClassQA, "id">) => {
    "use server";
    apiClient.post(`drug-class-qas`, qa);
  };
  const onEdit = async (id: number, qa: Omit<typeof DrugClassQA, "id">) => {
    "use server";
    apiClient.put(`drug-class-qas/${id}`, qa);
  };
  const onDelete = async (id: number) => {
    "use server";
    apiClient.delete(`drug-class-qas/${id}`);
  };

  return (
    <div>
      {/* <Link 
        href={`/mistura-admin/drug-class/${(await params).id}`}
        className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >
        ← Back
      </Link> */}
      <AdminPageMenu
          subtitle="Manage Drug Class"
          title="Questions & Answers"
          
        />
      <DrugClassQAList
        qas={data.qas}
        drugClassId={(await params).id}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
};

export default DrugClassQA;
