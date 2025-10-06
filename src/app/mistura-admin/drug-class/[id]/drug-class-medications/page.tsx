import { apiClient } from "@/lib/api-client";
import React from "react";
import DrugClassForm from "../../components/drug-class-form";
import { DrugClassFormData } from "../../types";

const EditDrugClass = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const data = await apiClient.get(`drug-classes/${(await params).id}`);

  const onSave = async (formData: DrugClassFormData) => {
    "use server";
    const response = await apiClient.put(
      `drug-classes/${(await params).id}`,
      formData
    );
    console.log("The response: ", response);
  };

  return (
    <div>
      <DrugClassForm onSave={onSave} drugClass={data} />
    </div>
  );
};

export default EditDrugClass;
