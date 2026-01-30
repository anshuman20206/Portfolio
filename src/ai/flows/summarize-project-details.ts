'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing project details using AI.
 *
 * - summarizeProjectDetails - A function that takes project details as input and returns a summarized version.
 * - SummarizeProjectDetailsInput - The input type for the summarizeProjectDetails function.
 * - SummarizeProjectDetailsOutput - The return type for the summarizeProjectDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProjectDetailsInputSchema = z.object({
  projectDetails: z.string().describe('The detailed description of the project.'),
  code: z.string().optional().describe('Optional code related to the project.'),
});
export type SummarizeProjectDetailsInput = z.infer<typeof SummarizeProjectDetailsInputSchema>;

const SummarizeProjectDetailsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the project details.'),
});
export type SummarizeProjectDetailsOutput = z.infer<typeof SummarizeProjectDetailsOutputSchema>;

const summarizeProjectDetailsPrompt = ai.definePrompt({
  name: 'summarizeProjectDetailsPrompt',
  input: {schema: SummarizeProjectDetailsInputSchema},
  output: {schema: SummarizeProjectDetailsOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing project details. Please provide a concise summary of the following project description:  {{{projectDetails}}}. {\n  {#if code}\n  Here is the code for the project. Please understand what the code does and incorporate that into the summary:\n  {{{code}}}\n  {/if}\n}`,
});

export async function summarizeProjectDetails(input: SummarizeProjectDetailsInput): Promise<SummarizeProjectDetailsOutput> {
  return summarizeProjectDetailsFlow(input);
}

const summarizeProjectDetailsFlow = ai.defineFlow(
  {
    name: 'summarizeProjectDetailsFlow',
    inputSchema: SummarizeProjectDetailsInputSchema,
    outputSchema: SummarizeProjectDetailsOutputSchema,
  },
  async input => {
    const {output} = await summarizeProjectDetailsPrompt(input);
    return output!;
  }
);
