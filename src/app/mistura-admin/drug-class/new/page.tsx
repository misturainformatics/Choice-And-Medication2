import React from "react";
import DrugClassForm from "../components/drug-class-form";
import { apiClient } from "@/lib/api-client";

const NewDrugClassPage = async () => {
  //const medications = await apiClient.get("medications");
  return (
    <div>
      <DrugClassForm onSave={async (data) => {
        'use server';
        // Handle saving drug class data
        await apiClient.post('drug-classes', data);
      }} />
    </div>
  );
};

export default NewDrugClassPage;
