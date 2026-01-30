'use server';

import { summarizeProjectWithCode, type SummarizeProjectWithCodeInput } from '@/ai/flows/understand-code';

export async function summarizeProject(input: SummarizeProjectWithCodeInput) {
  try {
    const result = await summarizeProjectWithCode(input);
    return result;
  } catch (error) {
    console.error("Error summarizing project:", error);
    // Return a structured error to the client
    return { error: 'Failed to generate a summary. Please try again later.' };
  }
}
