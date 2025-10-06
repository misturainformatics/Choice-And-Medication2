// app/topics/new/page.tsx
import { apiClient } from '@/lib/api-client';
import { MedicationForm } from '../components/medication-form';
import { MedicationFormData } from '../types';
//import { RegionManagement } from '../components/region-management';

/* interface Region {
  id: number;
  name: string;
  description: string | null;
}

interface ScreenType {
  id: number;
  name: string;
  description: string | null;
} */

async function getMedications() {
  // In a real app, you'd fetch from your API
  return await apiClient.get('medications')
  
}

async function getRegions() {
  return await apiClient.get('regions')
}

async function getScreenTypes() {
  return await apiClient.get('screen-types')
}

async function getConditions() {
  return await apiClient.get('conditions')
}

async function getDrugClasses() {
  return await apiClient.get('drug-classes')
}

export default async function NewTopicPage() {
  const [medications, regions, screenTypes, conditions, drugClasses] = await Promise.all([
    getMedications(),
    getRegions(),
    getScreenTypes(),
    getConditions(),
    getDrugClasses()
  ]);

  const handleSave = async (formData: MedicationFormData) => {
    'use server';
    
    // Validate the form data
    if (!formData.name?.trim()) {
      throw new Error('Medication name is required');
    }
    
    if (!formData.sections || formData.sections.length === 0) {
      throw new Error('At least one section is required');
    }
    
    // Validate each section
    for (const [sectionIndex, section] of formData.sections.entries()) {
      if (!section.name?.trim()) {
        throw new Error(`Section ${sectionIndex + 1} name is required`);
      }
      
      if (!section.questions || section.questions.length === 0) {
        throw new Error(`Section ${sectionIndex + 1} must have at least one question`);
      }
      
      // Validate each question
      for (const [questionIndex, question] of section.questions.entries()) {
        if (!question.question_text?.trim()) {
          throw new Error(`Question ${questionIndex + 1} in section ${sectionIndex + 1} is required`);
        }
        
        if (!question.criteria || question.criteria.length === 0) {
          throw new Error(`Question ${questionIndex + 1} must have at least one criteria`);
        }
        
        // Validate each criteria
        for (const [criteriaIndex, criteria] of question.criteria.entries()) {
          if (!criteria.name?.trim()) {
            throw new Error(`Criteria ${criteriaIndex + 1} in question ${questionIndex + 1} is required`);
          }
          
          if (!criteria.answers || criteria.answers.length === 0) {
            throw new Error(`Criteria ${criteriaIndex + 1} must have at least one answer`);
          }
          
          // Validate each answer
          for (const [answerIndex, answer] of criteria.answers.entries()) {
            if (!answer.answer_text?.trim()) {
              throw new Error(`Answer ${answerIndex + 1} in criteria ${criteriaIndex + 1} is required`);
            }
          }
        }
      }
    }
    
    // Log the submission data
    console.log('Medication submission data:', JSON.stringify(formData, null, 2));
    const response = await apiClient.post('medications', formData);
    
    // Return the created medication data
    return response.data;
  };

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Create New Medication</h1>
          <p className="text-muted-foreground">Manage your content with regions and screen types</p>
        </div>
      </div>

      {/* Region and Screen Type Management */}
      {/* <RegionManagement 
        initialRegions={regions}
        initialScreenTypes={screenTypes}
      /> */}

      {/* Topic Form */}
      <MedicationForm
        medications={medications}
        regions={regions}
        screenTypes={screenTypes}
        conditions={conditions}
        drugClasses={drugClasses}
        onSave={handleSave}
      />
    </div>
  );
}
