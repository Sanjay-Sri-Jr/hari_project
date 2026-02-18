'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending job roles and relevant tools
 * based on an analyzed resume.
 *
 * - recommendJobRolesAndTools - A function that handles the job role recommendation process.
 * - RecommendJobRolesAndToolsInput - The input type for the recommendJobRolesAndTools function.
 * - RecommendJobRolesAndToolsOutput - The return type for the recommendJobRolesAndTools function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RecommendJobRolesAndToolsInputSchema = z.object({
  extractedSkills: z.array(z.string()).describe('A list of technical and soft skills extracted from the resume.').optional(),
  workExperienceSummary: z.string().describe('A summary of the work experience from the resume.').optional(),
  educationSummary: z.string().describe('A summary of the education from the resume.').optional(),
  projectsSummary: z.string().describe('A summary of projects from the resume.').optional(),
  rawResumeText: z.string().describe('The raw text content of the resume if structured data is not available.').optional(),
}).describe('Input for recommending job roles and tools based on resume analysis.');

export type RecommendJobRolesAndToolsInput = z.infer<typeof RecommendJobRolesAndToolsInputSchema>;

const RecommendedJobRoleSchema = z.object({
  roleName: z.string().describe('The name of the recommended job role.'),
  matchPercentage: z.number().int().min(0).max(100).describe('The percentage match for this role based on the resume (0-100).'),
  requiredTools: z.array(z.string()).describe('A list of software company tools commonly required for this job role.').max(7).min(1),
}).describe('Details for a single recommended job role.');

const RecommendJobRolesAndToolsOutputSchema = z.object({
  recommendedJobRoles: z.array(RecommendedJobRoleSchema).max(5).describe('A list of up to five recommended job roles with match percentages and required tools.'),
}).describe('Output containing a list of recommended job roles and associated tools.');

export type RecommendJobRolesAndToolsOutput = z.infer<typeof RecommendJobRolesAndToolsOutputSchema>;

export async function recommendJobRolesAndTools(input: RecommendJobRolesAndToolsInput): Promise<RecommendJobRolesAndToolsOutput> {
  return recommendJobRolesAndToolsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendJobRolesAndToolsPrompt',
  input: { schema: RecommendJobRolesAndToolsInputSchema },
  output: { schema: RecommendJobRolesAndToolsOutputSchema },
  prompt: `You are an expert career advisor and job market analyst. Based on the provided resume information, recommend up to five (no more than 5) suitable job roles. For each role, provide a match percentage (0-100) indicating how well the resume fits the role, and list 3 to 7 (no more than 7) of the most important software company tools commonly required for that role. Focus on tools that are software products or platforms rather than generic office applications.

Prioritize roles that are a strong match and provide relevant, actionable tool suggestions.

Your output MUST be a JSON object conforming precisely to the following schema:
{{{outputSchema}}}

Resume Information:
{{#if rawResumeText}}
Raw Resume Text: {{{rawResumeText}}}
{{else}}
Skills: {{{extractedSkills}}}
Work Experience: {{{workExperienceSummary}}}
Education: {{{educationSummary}}}
Projects: {{{projectsSummary}}}
{{/if}}
`,
});

const recommendJobRolesAndToolsFlow = ai.defineFlow(
  {
    name: 'recommendJobRolesAndToolsFlow',
    inputSchema: RecommendJobRolesAndToolsInputSchema,
    outputSchema: RecommendJobRolesAndToolsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get output from job roles recommendation prompt.');
    }
    return output;
  }
);
