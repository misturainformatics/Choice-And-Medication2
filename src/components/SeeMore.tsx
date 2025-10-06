import React from 'react';
import { apiClient } from '@/lib/api-client';
import { Medication, Section, Question, Criteria, Answer } from '@/app/mistura-admin/medications/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SeeMore = async ({ medication: medicationName }: { medication: string }) => {
  let details: Medication | null = null;

  try {
    const res = await apiClient.get(`search/medications/filtered?name=${medicationName}`);
    details = res.data;
    console.log('Fetched details:', JSON.stringify(details, null, 2));
  } catch (error) {
    console.error('Error fetching medication details:', error);
    return <div className="p-6 text-red-500">Error loading medication details.</div>;
  }

  if (!details) {
    console.log('Details is null or undefined.');
    return <div className="p-6">Medication details not found.</div>;
  }

  console.log('Details.sections:', details.sections);
  if (details.sections) {
    details.sections.forEach((section, sIdx) => {
      console.log(`Section ${sIdx}:`, section);
      if (section.questions) {
        section.questions.forEach((question, qIdx) => {
          console.log(`  Question ${qIdx}:`, question);
          if (question.criteria) {
            question.criteria.forEach((criteria, cIdx) => {
              console.log(`    Criteria ${cIdx}:`, criteria);
              if (criteria.answers) {
                criteria.answers.forEach((answer, aIdx) => {
                  console.log(`Answer ${aIdx}:`, answer);
                });
              }
            });
          }
        });
      }
    });
  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">{details.name}</CardTitle>
          <p className="text-gray-600">{details.description}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {details.sections && details.sections.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Sections</h3>
              <Accordion type="multiple" className="w-full">
                {details.sections.map((section: Section, sectionIndex: number) => (
                  <AccordionItem value={`section-${sectionIndex}`} key={sectionIndex}>
                    <AccordionTrigger className="text-lg font-medium">{section.name} (Order: {section.order})</AccordionTrigger>
                    <AccordionContent className="pl-4 space-y-4">
                      <p className="text-gray-700">{section.description}</p>

                      {section.questions && section.questions.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-lg font-semibold">Questions</h4>
                          <Accordion type="multiple" className="w-full">
                            {section.questions.map((question: Question, questionIndex: number) => (
                              <AccordionItem value={`question-${sectionIndex}-${questionIndex}`} key={questionIndex}>
                                <AccordionTrigger className="font-medium">{question.question_text} (Order: {question.order})</AccordionTrigger>
                                <AccordionContent className="pl-4 space-y-3">
                                  {question.related_medication_ids && question.related_medication_ids.length > 0 && (
                                    <div>
                                      <p className="font-medium">Related Medication IDs:</p>
                                      <div className="flex flex-wrap gap-2">
                                        {question.related_medication_ids.map((medId: number) => (
                                          <Badge key={medId} variant="secondary">{medId}</Badge>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {question.criteria && question.criteria.length > 0 && (
                                    <div className="space-y-3">
                                      <h5 className="text-md font-semibold">Criteria</h5>
                                      <Accordion type="multiple" className="w-full">
                                        {question.criteria.map((criteria: Criteria, criteriaIndex: number) => (
                                          <AccordionItem value={`criteria-${sectionIndex}-${questionIndex}-${criteriaIndex}`} key={criteriaIndex}>
                                            <AccordionTrigger className="font-normal bg-gray-50 hover:bg-gray-100 rounded-t-md p-2">{criteria.name} (Order: {criteria.order})</AccordionTrigger>
                                            <AccordionContent className="pl-4 space-y-3">
                                              <p className="text-gray-700">{criteria.description}</p>

                                              {criteria.answers && criteria.answers.length > 0 && (
                                                <div className="space-y-3">
                                                  <h6 className="text-sm font-semibold">Answers</h6>
                                                  {criteria.answers.map((answer: Answer, answerIndex: number) => (
                                                    <Card key={answerIndex} className="p-3">
                                                      <CardContent className="p-0 space-y-2">
                                                        <p className="text-sm">{answer.answer_text}</p>
                                                        {answer.region_ids && answer.region_ids.length > 0 && (
                                                          <div>
                                                            <p className="text-xs font-medium">Regions:</p>
                                                            <div className="flex flex-wrap gap-1">
                                                              {answer.region_ids.map((regionId: number) => (
                                                                <Badge key={regionId} variant="outline">{regionId}</Badge>
                                                              ))}
                                                            </div>
                                                          </div>
                                                        )}
                                                        {answer.screen_type_ids && answer.screen_type_ids.length > 0 && (
                                                          <div>
                                                            <p className="text-xs font-medium">Screen Types:</p>
                                                            <div className="flex flex-wrap gap-1">
                                                              {answer.screen_type_ids.map((screenTypeId: number) => (
                                                                <Badge key={screenTypeId} variant="outline">{screenTypeId}</Badge>
                                                              ))}
                                                            </div>
                                                          </div>
                                                        )}
                                                      </CardContent>
                                                    </Card>
                                                  ))}
                                                </div>
                                              )}
                                            </AccordionContent>
                                          </AccordionItem>
                                        ))}
                                      </Accordion>
                                    </div>
                                  )}
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SeeMore;
