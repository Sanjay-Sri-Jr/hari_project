'use server';

import {
  analyzeResumeContent,
  type AnalyzeResumeContentOutput,
} from '@/ai/flows/analyze-resume-content';
import {
  optimizeResumeForATS,
  type OptimizeResumeForATSOutput,
} from '@/ai/flows/optimize-resume-for-ats';
import {
  recommendJobRolesAndTools,
  type RecommendJobRolesAndToolsOutput,
} from '@/ai/flows/recommend-job-roles-and-tools';
import { z } from 'zod';
import mammoth from 'mammoth';
import pdf from 'pdf-parse';
import type { AnalysisResult } from '@/app/types';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
];

const FormSchema = z.object({
  resume: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'Please upload your resume.')
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      `File size should be less than 5MB.`
    )
    .refine(
      (file) => ACCEPTED_FILE_TYPES.includes(file.type),
      'Invalid file type. Please upload a PDF, DOCX, or TXT file.'
    ),
});

export interface State {
  message: string | null;
  result: AnalysisResult | null;
  error: boolean;
}

async function getResumeText(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());

  if (file.type === 'application/pdf') {
    const data = await pdf(buffer);
    return data.text;
  }

  if (
    file.type ===
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const { value } = await mammoth.extractRawText({ buffer });
    return value;
  }

  return buffer.toString('utf-8');
}

export async function analyzeResumeAction(
  prevState: State | undefined,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    resume: formData.get('resume'),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.resume?.[0] ||
        'Invalid input.',
      error: true,
      result: null,
    };
  }

  const { resume } = validatedFields.data;

  try {
    const resumeText = await getResumeText(resume);

    if (!resumeText.trim()) {
      return {
        message:
          'Could not extract text from the resume. The file might be empty or corrupted.',
        error: true,
        result: null,
      };
    }

    // Call all three AI flows in parallel
    const [analysisResponse, atsResponse, recommendationsResponse] =
      await Promise.all([
        analyzeResumeContent({ resumeText }),
        optimizeResumeForATS({ resumeText }),
        recommendJobRolesAndTools({ rawResumeText: resumeText }),
      ]);
    
    const result: AnalysisResult = {
      ...analysisResponse,
      ...atsResponse,
      ...recommendationsResponse,
    };
    
    return { result, message: 'Analysis complete.', error: false };
  } catch (e) {
    console.error('Error in analyzeResumeAction:', e);
    // Provide a more generic error message to the user
    return {
      message: 'An unexpected error occurred during analysis. The AI model may be temporarily unavailable. Please try again later.',
      error: true,
      result: null,
    };
  }
}
