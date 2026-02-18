'use client';

import type { AnalysisResult } from '@/app/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gauge, Target, Lightbulb, FileCheck, BrainCircuit } from 'lucide-react';
import AtsScoreChart from '@/components/results/ats-score-chart';
import SkillsDisplay from '@/components/results/skills-display';
import RecommendationsDisplay from '@/components/results/recommendations-display';
import ImprovementsDisplay from '@/components/results/improvements-display';
import ResumeContentDisplay from '@/components/results/resume-content-display';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  return (
    <Tabs defaultValue="summary" className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-4">
        <TabsTrigger value="summary">
          <Target className="w-4 h-4 mr-2" />
          Analysis Summary
        </TabsTrigger>
        <TabsTrigger value="details">
          <FileCheck className="w-4 h-4 mr-2" />
          Full Report
        </TabsTrigger>
      </TabsList>
      <TabsContent value="summary">
        <div className="grid gap-6 md:grid-cols-2">
            <AtsScoreChart score={result.atsScore} />
            <SkillsDisplay
              technicalSkills={result.technicalSkills}
              softSkills={result.softSkills}
            />
        </div>
        <div className="mt-6">
            <RecommendationsDisplay roles={result.recommendedJobRoles} />
        </div>
         <div className="mt-6">
            <ImprovementsDisplay 
                suggestions={result.improvementSuggestions}
                missingKeywords={result.missingKeywords}
                skillGaps={result.skillGaps}
            />
        </div>

      </TabsContent>
      <TabsContent value="details">
        <ResumeContentDisplay result={result} />
      </TabsContent>
    </Tabs>
  );
}
