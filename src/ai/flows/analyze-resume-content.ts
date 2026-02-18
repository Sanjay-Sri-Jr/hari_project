'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing resume content.
 * It extracts and categorizes key information from a given resume text into a structured JSON format.
 *
 * - analyzeResumeContent - The main function to call the resume analysis flow.
 * - AnalyzeResumeContentInput - The input type for the analyzeResumeContent function.
 * - AnalyzeResumeContentOutput - The return type for the analyzeResumeContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeResumeContentInputSchema = z.object({
  resumeText: z.string().describe('The full text content of the resume.'),
});
export type AnalyzeResumeContentInput = z.infer<typeof AnalyzeResumeContentInputSchema>;

const AnalyzeResumeContentOutputSchema = z.object({
  technicalSkills: z
    .array(z.string())
    .describe('A list of technical skills identified in the resume.'),
  softSkills: z
    .array(z.string())
    .describe('A list of soft skills identified in the resume.'),
  education: z
    .array(
      z.object({
        institution: z.string().describe('The name of the educational institution.'),
        degree: z.string().describe('The degree obtained (e.g., Bachelor of Science).'),
        fieldOfStudy: z.string().describe('The field of study or major.'),
        dates: z.string().describe('The start and end dates of attendance (e.g., "2015-2019").'),
      })
    )
    .describe('A list of educational background entries.'),
  certifications: z
    .array(
      z.object({
        name: z.string().describe('The name of the certification.'),
        issuingBody: z.string().describe('The organization that issued the certification.'),
        dateIssued: z.string().describe('The date the certification was issued (e.g., "Jan 2022").'),
      })
    )
    .describe('A list of certifications obtained.'),
  workExperience: z
    .array(
      z.object({
        title: z.string().describe('The job title.'),
        company: z.string().describe('The company name.'),
        duration: z
          .string()
          .describe('The duration of employment (e.g., "Jan 2020 - Dec 2022").'),
        description: z
          .string()
          .describe('A summary or key responsibilities/achievements of the role.'),
      })
    )
    .describe('A list of work experience entries.'),
  projects: z
    .array(
      z.object({
        name: z.string().describe('The name of the project.'),
        description: z.string().describe('A description of the project and your role/contributions.'),
        technologiesUsed: z
          .array(z.string())
          .describe('A list of technologies or tools used in the project.'),
      })
    )
    .describe('A list of personal or professional projects.'),
});
export type AnalyzeResumeContentOutput = z.infer<typeof AnalyzeResumeContentOutputSchema>;

export async function analyzeResumeContent(
  input: AnalyzeResumeContentInput
): Promise<AnalyzeResumeContentOutput> {
  return analyzeResumeContentFlow(input);
}

const analyzeResumeContentPrompt = ai.definePrompt({
  name: 'analyzeResumeContentPrompt',
  input: { schema: AnalyzeResumeContentInputSchema },
  output: { schema: AnalyzeResumeContentOutputSchema },
  prompt: `You are an expert resume analyzer. Your task is to extract key information from the provided resume text.

Strictly output the response in JSON format only. Do not include any additional text, explanations, or markdown formatting outside of the JSON object.

Extract the following categories of information:
- Technical Skills: List all technical skills (e.g., programming languages, frameworks, tools, software).
- Soft Skills: List all soft skills (e.g., communication, teamwork, leadership).
- Education: For each educational entry, provide the institution, degree, field of study, and dates attended.
- Certifications: For each certification, provide its name, the issuing body, and the date it was issued.
- Work Experience: For each work experience entry, provide the job title, company name, duration of employment, and a brief description of responsibilities or achievements.
- Projects: For each project, provide its name, a description, and a list of technologies used.

If a category is not found or empty, provide an empty array for that category. Ensure all dates are extracted as strings as they appear in the resume or in a consistent readable format.

Resume Text:
{{resumeText}}`,
});

const analyzeResumeContentFlow = ai.defineFlow(
  {
    name: 'analyzeResumeContentFlow',
    inputSchema: AnalyzeResumeContentInputSchema,
    outputSchema: AnalyzeResumeContentOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeResumeContentPrompt(input);
    return output!;
  }
);
