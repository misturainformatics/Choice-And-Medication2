import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/api-client";
import Link from "next/link";
import React from "react";
import { ArrowLeft, Pill, MessageSquare, Calendar } from "lucide-react";
import AdminPageMenu from "../../components/admin-page-menu";

const DrugClassItem = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  //now get the details of this drug class
  const drugClass = await apiClient.get(`drug-classes/${id}`);
  
  return (
    <div className="p-6">
      <AdminPageMenu
          subtitle="Manage Drug Class"
          title={drugClass.name}
          actionHref="/mistura-admin/medications/new"
          actionLabel="Add New"
        />
      {/* Header Section */}
      {/* <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/mistura-admin/drug-class">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Drug Classes
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold"></h1>
            <p className="text-muted-foreground">Drug Class Details</p>
          </div>
        </div>
        <Badge variant="default">Active</Badge>
      </div> */}

      {/* Main Content */}
      <div className="grid gap-6">
        {/* Drug Class Information Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5" />
              Drug Class Information
            </CardTitle>
            <CardDescription>
              Basic information about this drug class
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Name</Label>
              <p className="text-lg font-semibold">{drugClass.name}</p>
            </div>
            {drugClass.description && (
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: drugClass.description || '-' }}></p>
              </div>
            )}
            <div className="flex gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Created: {new Date(drugClass.created_at).toLocaleDateString()}
              </div>
              {drugClass.updated_at !== drugClass.created_at && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Updated: {new Date(drugClass.updated_at).toLocaleDateString()}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions Card */}
        <Card>
          <CardHeader>
            <CardTitle>Manage Drug Class</CardTitle>
            <CardDescription>
              Access medications and Q&A content for this drug class
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button asChild className="h-auto p-4 flex-col items-start">
                <Link href={`/mistura-admin/drug-class/${id}/drug-class-medications`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Pill className="h-5 w-5" />
                    <span className="font-semibold">Medications</span>
                  </div>
                  <p className="text-sm text-muted-foreground text-left">
                    View and manage medications in this drug class
                  </p>
                </Link>
              </Button>
              
              <Button asChild variant="outline" className="h-auto p-4 flex-col items-start">
                <Link href={`/mistura-admin/drug-class/${id}/drug-class-qa`}>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-5 w-5" />
                    <span className="font-semibold">Q&A</span>
                  </div>
                  <p className="text-sm text-muted-foreground text-left">
                    Manage questions and answers for this drug class
                  </p>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DrugClassItem;
