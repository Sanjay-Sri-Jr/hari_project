'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { AnalysisResult } from '@/app/types';

interface ResumeContentDisplayProps {
  result: AnalysisResult;
}

export default function ResumeContentDisplay({ result }: ResumeContentDisplayProps) {
  const { workExperience, education, projects, certifications } = result;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Extracted Resume Content</CardTitle>
        <CardDescription>A structured view of the information parsed from your resume.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="experience" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="experience">Work Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="certs">Certifications</TabsTrigger>
          </TabsList>
          
          <TabsContent value="experience" className="mt-4">
            <div className="space-y-6">
              {workExperience.length > 0 ? workExperience.map((exp, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-bold">{exp.title}</h4>
                  <p className="font-semibold text-primary">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-2">{exp.duration}</p>
                  <p className="text-sm">{exp.description}</p>
                </div>
              )) : <p className="text-muted-foreground text-center p-4">No work experience extracted.</p>}
            </div>
          </TabsContent>
          
          <TabsContent value="education" className="mt-4">
            <div className="space-y-4">
              {education.length > 0 ? education.map((edu, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-bold">{edu.institution}</h4>
                  <p className="font-semibold text-sm">{edu.degree}, {edu.fieldOfStudy}</p>
                  <p className="text-sm text-muted-foreground">{edu.dates}</p>
                </div>
              )) : <p className="text-muted-foreground text-center p-4">No education history extracted.</p>}
            </div>
          </TabsContent>

          <TabsContent value="projects" className="mt-4">
            <div className="space-y-6">
              {projects.length > 0 ? projects.map((proj, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-bold">{proj.name}</h4>
                  <p className="text-sm mb-2">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologiesUsed.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                  </div>
                </div>
              )) : <p className="text-muted-foreground text-center p-4">No projects extracted.</p>}
            </div>
          </TabsContent>

          <TabsContent value="certs" className="mt-4">
             <div className="space-y-4">
              {certifications.length > 0 ? certifications.map((cert, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-bold">{cert.name}</h4>
                  <p className="font-semibold text-sm text-primary">{cert.issuingBody}</p>
                  <p className="text-sm text-muted-foreground">{cert.dateIssued}</p>
                </div>
              )) : <p className="text-muted-foreground text-center p-4">No certifications extracted.</p>}
            </div>
          </TabsContent>

        </Tabs>
      </CardContent>
    </Card>
  );
}
