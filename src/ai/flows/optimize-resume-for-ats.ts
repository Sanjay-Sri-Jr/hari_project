'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing a resume to optimize it for Applicant Tracking Systems (ATS).
 *
 * - optimizeResumeForATS - A function that analyzes resume text for ATS compatibility, missing keywords, skill gaps, and improvement suggestions.
 * - OptimizeResumeForATSInput - The input type for the optimizeResumeForATS function.
 * - OptimizeResumeForATSOutput - The return type for the optimizeResumeForATS function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const OptimizeResumeForATSInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The full text content of the resume to be analyzed.'),
});
export type OptimizeResumeForATSInput = z.infer<
  typeof OptimizeResumeForATSInputSchema
>;

const OptimizeResumeForATSOutputSchema = z.object({
  atsScore: z
    .number()
    .min(0)
    .max(100)
    .describe('An ATS compatibility score ranging from 0 to 100.'),
  missingKeywords: z
    .array(z.string())
    .describe(
      'A list of important keywords commonly found in job descriptions that are missing from the resume.'
    ),
  skillGaps: z
    .array(z.string())
    .describe(
      'A list of crucial skills that are commonly required for relevant roles but are not present or sufficiently highlighted in the resume.'
    ),
  improvementSuggestions: z
    .array(z.string())
    .describe(
      'Concrete suggestions to improve the resume for better ATS compatibility and overall impact.'
    ),
});
export type OptimizeResumeForATSOutput = z.infer<
  typeof OptimizeResumeForATSOutputSchema
>;

export async function optimizeResumeForATS(
  input: OptimizeResumeForATSInput
): Promise<OptimizeResumeForATSOutput> {
  return optimizeResumeForATSFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeResumeForATSPrompt',
  input: { schema: OptimizeResumeForATSInputSchema },
  output: { schema: OptimizeResumeForATSOutputSchema },
  prompt: `You are an expert resume analyst specializing in Applicant Tracking Systems (ATS).
Your task is to analyze the provided resume text and provide a structured JSON response to help the user optimize their resume for ATS.

Critically evaluate the resume for:
- Overall ATS compatibility.
- Keywords typically expected for common professional roles (e.g., software engineer, project manager, data analyst, marketing specialist).
- Potential skill gaps based on general industry expectations for professional roles.
- Areas for improvement to increase its ATS score and appeal.

Return ONLY the JSON object. Do NOT include any additional text, markdown formatting outside the JSON, or explanations.

Resume Text:
---
{{{resumeText}}}
---
`,
});

const optimizeResumeForATSFlow = ai.defineFlow(
  {
    name: 'optimizeResumeForATSFlow',
    inputSchema: OptimizeResumeForATSInputSchema,
    outputSchema: OptimizeResumeForATSOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
