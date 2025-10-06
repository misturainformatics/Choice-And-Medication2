'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Plus } from 'lucide-react';
import { DrugClassQA } from '../types';
import DrugClassQAForm from './drug-class-qa-form';

interface DrugClassQAListProps {
  drugClassId: number;
  qas: DrugClassQA[];
  onAdd: (qa: Omit<DrugClassQA, 'id'>) => void;
  onEdit: (id: number, qa: Omit<DrugClassQA, 'id'>) => void;
  onDelete: (id: number) => void;
}

export const DrugClassQAList: React.FC<DrugClassQAListProps> = ({
  drugClassId,
  qas,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingQA, setEditingQA] = useState<DrugClassQA | null>(null);

  const handleAdd = (qaData: Omit<DrugClassQA, 'id'>) => {
    onAdd(qaData);
    setShowForm(false);
  };

  const handleEdit = (qaData: Omit<DrugClassQA, 'id'>) => {
    if (editingQA) {
      onEdit(editingQA.id, qaData);
      setEditingQA(null);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingQA(null);
  };

  const startEdit = (qa: DrugClassQA) => {
    setEditingQA(qa);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Questions & Answers</h3>
        <Button
          onClick={() => setShowForm(true)}
          disabled={showForm || editingQA !== null}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Q&A
        </Button>
      </div>

      {(showForm || editingQA) && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingQA ? 'Edit Question & Answer' : 'Add New Question & Answer'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DrugClassQAForm
              drugClassQA={editingQA || undefined}
              drugClassId={drugClassId}
              onSave={async (qaData) => editingQA ? await handleEdit(qaData) : await handleAdd(qaData)}
              onCancel={handleCancel}
            />
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {qas.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No questions and answers yet. Click &quot;Add Q&A&quot; to get started.
            </CardContent>
          </Card>
        ) : (
          qas.map((qa) => (
            <Card key={qa.id}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-base font-medium mb-2">
                      {qa.question}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Badge variant="secondary">
                        Priority: {qa.priority}
                      </Badge>
                      <Badge variant={qa.is_active ? 'default' : 'secondary'}>
                        {qa.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => startEdit(qa)}
                      disabled={showForm || editingQA !== null}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(qa.id)}
                      disabled={showForm || editingQA !== null}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div 
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: qa.answer }}
                />
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};