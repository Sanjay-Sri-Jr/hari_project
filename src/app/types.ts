import type { AnalyzeResumeContentOutput } from '@/ai/flows/analyze-resume-content';
import type { OptimizeResumeForATSOutput } from '@/ai/flows/optimize-resume-for-ats';
import type { RecommendJobRolesAndToolsOutput } from '@/ai/flows/recommend-job-roles-and-tools';

export type AnalysisResult = AnalyzeResumeContentOutput &
  OptimizeResumeForATSOutput &
  RecommendJobRolesAndToolsOutput;
