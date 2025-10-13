import React from "react";
import DrugClassForm from "../components/drug-class-form";
import { apiClient } from "@/lib/api-client";
import AdminPageMenu from "../../components/admin-page-menu";

const NewDrugClassPage = async () => {
  //const medications = await apiClient.get("medications");
  return (
    <div>
      <AdminPageMenu
          subtitle="Manage Drug Class"
          title="Add Drug Class"
        />
      <DrugClassForm onSave={async (data) => {
        'use server';
        // Handle saving drug class data
        await apiClient.post('drug-classes', data);
      }} />
    </div>
  );
};

export default NewDrugClassPage;
