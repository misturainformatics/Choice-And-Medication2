"use client";
import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Region } from "../types";
//import router from 'next/router'
import { useRouter } from "next/navigation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const RegionList = ({
  regions,
  onDelete,
}: {
  regions: Region[];
  onDelete: (id: number) => void;
}) => {
  const router = useRouter();
  //const [regions, setRegions] = useState<Region[]>(regions)
  //const [loading, setLoading] = useState(true)
  const [error] = useState<string | null>(null);

  return (
    <div className="container mx-auto p-6">
      {/* <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Regions</h1>
        <Button onClick={() => router.push("/mistura-admin/regions/new")}>
          Add Region
        </Button>
      </div> */}

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          {error}
        </div>
      )}

      <div className="border rounded-md">
        <Table className="w-full">
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="text-left p-4 font-medium">Name</TableHead>
              <TableHead className="text-left p-4 font-medium">Code</TableHead>
              <TableHead className="text-left p-4 font-medium">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {regions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center p-8 text-muted-foreground"
                >
                  No regions found
                </TableCell>
              </TableRow>
            ) : (
              regions.map((region) => (
                <tr key={region.id} className="border-t">
                  <TableCell className="p-4">{region.name}</TableCell>
                  <TableCell className="p-4">{region.code || "-"}</TableCell>
                  <TableCell className="p-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          router.push(
                            `/mistura-admin/regions/${region.id}/edit`
                          )
                        }
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(region.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </tr>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default RegionList;
