'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BrainCircuit } from 'lucide-react';

interface SkillsDisplayProps {
  technicalSkills: string[];
  softSkills: string[];
}

export default function SkillsDisplay({
  technicalSkills,
  softSkills,
}: SkillsDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6" />
            <span>Skills Identified</span>
        </CardTitle>
        <CardDescription>
            Technical and soft skills extracted from your resume.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2 text-sm">Technical Skills</h4>
          <div className="flex flex-wrap gap-2">
            {technicalSkills.length > 0 ? (
              technicalSkills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No technical skills found.</p>
            )}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm">Soft Skills</h4>
          <div className="flex flex-wrap gap-2">
            {softSkills.length > 0 ? (
            softSkills.map((skill, index) => (
              <Badge key={index} variant="outline">
                {skill}
              </Badge>
            ))
            ) : (
                <p className="text-sm text-muted-foreground">No soft skills found.</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
