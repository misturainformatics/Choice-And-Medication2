// components/RegionManagement.tsx
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  PlusCircle, 
  Trash2,
  Edit,
  Save,
  X
} from "lucide-react";
import { toast } from "sonner"

interface Region {
  id: number;
  name: string;
  description: string | null;
}

interface ScreenType {
  id: number;
  name: string;
  description: string | null;
}

interface RegionManagementProps {
  initialRegions: Region[];
  initialScreenTypes: ScreenType[];
}

export function RegionManagement({ 
  initialRegions, 
  initialScreenTypes 
}: RegionManagementProps) {
  const [regions, setRegions] = useState<Region[]>(initialRegions);
  const [screenTypes, setScreenTypes] = useState<ScreenType[]>(initialScreenTypes);
  const [newRegion, setNewRegion] = useState({ name: '', description: '' });
  const [newScreenType, setNewScreenType] = useState({ name: '', description: '' });
  const [editingRegion, setEditingRegion] = useState<number | null>(null);
  const [editingScreenType, setEditingScreenType] = useState<number | null>(null);
  const [editRegionData, setEditRegionData] = useState({ name: '', description: '' });
  const [editScreenTypeData, setEditScreenTypeData] = useState({ name: '', description: '' });

  const handleCreateRegion = async () => {
    if (!newRegion.name.trim()) return;

    try {
      const response = await fetch('/api/regions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRegion),
      });

      if (response.ok) {
        const result = await response.json();
        setRegions([...regions, result.data]);
        setNewRegion({ name: '', description: '' });
        toast("Success",{
          description: "Region created successfully",
        });
      }
    } catch (error) {
      toast("Error",{
        description: `Failed to create region: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    }
  };

  const handleCreateScreenType = async () => {
    if (!newScreenType.name.trim()) return;

    try {
      const response = await fetch('/api/screen-types', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newScreenType),
      });

      if (response.ok) {
        const result = await response.json();
        setScreenTypes([...screenTypes, result.data]);
        setNewScreenType({ name: '', description: '' });
        toast("Success",{
          
          description: "Screen type created successfully",
        });
      }
    } catch (error) {
      toast("Error",{
        description: `Failed to create screen type: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    }
  };

  const handleDeleteRegion = async (id: number) => {
    try {
      const response = await fetch(`/api/regions/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setRegions(regions.filter(region => region.id !== id));
        toast("Success",{
          
          description: "Region deleted successfully",
        });
      }
    } catch (error) {
      toast("Error",{
        description: `Failed to create screen type: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    }
  };

  const handleDeleteScreenType = async (id: number) => {
    try {
      const response = await fetch(`/api/screen-types/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setScreenTypes(screenTypes.filter(screenType => screenType.id !== id));
        toast("Success",{
          description: "Screen type deleted successfully",
        });
      }
    } catch (error) {
      toast("Error",{ 
        description: `Failed to create screen type: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    }
  };

  const startEditingRegion = (region: Region) => {
    setEditingRegion(region.id);
    setEditRegionData({ name: region.name, description: region.description || '' });
  };

  const startEditingScreenType = (screenType: ScreenType) => {
    setEditingScreenType(screenType.id);
    setEditScreenTypeData({ name: screenType.name, description: screenType.description || '' });
  };

  const cancelEditingRegion = () => {
    setEditingRegion(null);
    setEditRegionData({ name: '', description: '' });
  };

  const cancelEditingScreenType = () => {
    setEditingScreenType(null);
    setEditScreenTypeData({ name: '', description: '' });
  };

  const saveEditingRegion = async (id: number) => {
    if (!editRegionData.name.trim()) return;

    try {
      const response = await fetch(`/api/regions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editRegionData),
      });

      if (response.ok) {
        const result = await response.json();
        setRegions(regions.map(region => 
          region.id === id ? result.data : region
        ));
        setEditingRegion(null);
        toast("Success",{
          description: "Region updated successfully",
        });
      }
    } catch (error) {
      toast("Error",{
        description: `Failed to create screen type: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    }
  };

  const saveEditingScreenType = async (id: number) => {
    if (!editScreenTypeData.name.trim()) return;

    try {
      const response = await fetch(`/api/screen-types/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editScreenTypeData),
      });

      if (response.ok) {
        const result = await response.json();
        setScreenTypes(screenTypes.map(screenType => 
          screenType.id === id ? result.data : screenType
        ));
        setEditingScreenType(null);
        toast( "Success",{ 
          description: "Screen type updated successfully",
        });
      }
    } catch (error) {
      toast("Error",{
        
        description: `Failed to create screen type: ${error instanceof Error ? error.message : 'Unknown error'}`
       
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Regions Management */}
      <Card>
        <CardHeader>
          <CardTitle>Regions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Add New Region</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Region name"
                value={newRegion.name}
                onChange={(e) => setNewRegion({ ...newRegion, name: e.target.value })}
              />
              <Input
                placeholder="Description (optional)"
                value={newRegion.description}
                onChange={(e) => setNewRegion({ ...newRegion, description: e.target.value })}
              />
              <Button onClick={handleCreateRegion} size="sm">
                <PlusCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Existing Regions</Label>
            <div className="flex flex-wrap gap-2">
              {regions.map(region => (
                <div key={region.id} className="flex items-center gap-1">
                  {editingRegion === region.id ? (
                    <div className="flex items-center gap-1 bg-muted p-1 rounded">
                      <Input
                        value={editRegionData.name}
                        onChange={(e) => setEditRegionData({ ...editRegionData, name: e.target.value })}
                        className="h-6 text-xs w-20"
                        size={4}
                      />
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0"
                        onClick={() => saveEditingRegion(region.id)}
                      >
                        <Save className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0"
                        onClick={cancelEditingRegion}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Badge variant="secondary" className="text-xs">
                        {region.name}
                      </Badge>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-4 w-4 p-0"
                        onClick={() => startEditingRegion(region)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-4 w-4 p-0 text-destructive"
                        onClick={() => handleDeleteRegion(region.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Screen Types Management */}
      <Card>
        <CardHeader>
          <CardTitle>Screen Types</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Add New Screen Type</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Screen type name"
                value={newScreenType.name}
                onChange={(e) => setNewScreenType({ ...newScreenType, name: e.target.value })}
              />
              <Input
                placeholder="Description (optional)"
                value={newScreenType.description}
                onChange={(e) => setNewScreenType({ ...newScreenType, description: e.target.value })}
              />
              <Button onClick={handleCreateScreenType} size="sm">
                <PlusCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Existing Screen Types</Label>
            <div className="flex flex-wrap gap-2">
              {screenTypes.map(screenType => (
                <div key={screenType.id} className="flex items-center gap-1">
                  {editingScreenType === screenType.id ? (
                    <div className="flex items-center gap-1 bg-muted p-1 rounded">
                      <Input
                        value={editScreenTypeData.name}
                        onChange={(e) => setEditScreenTypeData({ ...editScreenTypeData, name: e.target.value })}
                        className="h-6 text-xs w-20"
                        size={4}
                      />
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0"
                        onClick={() => saveEditingScreenType(screenType.id)}
                      >
                        <Save className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0"
                        onClick={cancelEditingScreenType}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Badge variant="secondary" className="text-xs">
                        {screenType.name}
                      </Badge>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-4 w-4 p-0"
                        onClick={() => startEditingScreenType(screenType)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-4 w-4 p-0 text-destructive"
                        onClick={() => handleDeleteScreenType(screenType.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
