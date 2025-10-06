import { apiClient } from '@/lib/api-client';
import { ConditionForm } from '../components/condition-form';
import { ConditionFormData } from '../types';

async function getConditions() {
  return await apiClient.get('conditions')
}

async function getRegions() {
  return await apiClient.get('regions')
}

async function getScreenTypes() {
  return await apiClient.get('screen-types')
}

export default async function NewConditionPage() {
  const [regions, screenTypes] = await Promise.all([
    getConditions(),
    getRegions(),
    getScreenTypes()
  ]);

  const handleSave = async (formData: ConditionFormData) => {
    'use server';
    
    // Validate the form data
    if (!formData.name?.trim()) {
      throw new Error('Condition name is required');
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
    console.log('Condition submission data:', JSON.stringify(formData, null, 2));
    const response = await apiClient.post('conditions', formData);
    
    // Return the created condition data
    return response.data;
  };

  return (
    <div className="">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Create New Condition</h1>
          <p className="text-muted-foreground">Manage your condition content with regions and screen types</p>
        </div>
      </div>

      <ConditionForm
        regions={regions}
        screenTypes={screenTypes}
        onSave={handleSave}
      />
    </div>
  );
}