'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Search, GraduationCap } from 'lucide-react';
import type { OptimizeResumeForATSOutput } from '@/ai/flows/optimize-resume-for-ats';

interface ImprovementsDisplayProps {
  suggestions: OptimizeResumeForATSOutput['improvementSuggestions'];
  missingKeywords: OptimizeResumeForATSOutput['missingKeywords'];
  skillGaps: OptimizeResumeForATSOutput['skillGaps'];
}

export default function ImprovementsDisplay({
  suggestions,
  missingKeywords,
  skillGaps,
}: ImprovementsDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6" />
            <span>Actionable Feedback</span>
        </CardTitle>
        <CardDescription>
            Improve your resume with these AI-powered suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={['suggestions']}>
          <AccordionItem value="suggestions">
            <AccordionTrigger className="text-base font-semibold">Improvement Suggestions</AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc space-y-2 pl-5 text-sm">
                {suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="keywords">
            <AccordionTrigger className="text-base font-semibold">
                <div className="flex items-center gap-2">
                    <Search className="w-4 h-4" /> Missing Keywords
                </div>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-3">Consider adding these keywords to pass through ATS filters for relevant roles.</p>
              <div className="flex flex-wrap gap-2">
                {missingKeywords.map((keyword, index) => (
                  <Badge key={index} variant="destructive">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="gaps">
            <AccordionTrigger className="text-base font-semibold">
                <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> Skill Gaps
                </div>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-3">Highlighting these skills could make you a more competitive candidate.</p>
               <div className="flex flex-wrap gap-2">
                {skillGaps.map((gap, index) => (
                  <Badge key={index} variant="outline">
                    {gap}
                  </Badge>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
