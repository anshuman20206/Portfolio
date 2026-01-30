// UnderstandCode flow to understand the code and include details from the code in the project summarization.
'use server';

/**
 * @fileOverview AI agent that extracts code insights and summarizes project details.
 *
 * - summarizeProjectWithCode - A function that summarizes project details including code understanding.
 * - SummarizeProjectWithCodeInput - The input type for the summarizeProjectWithCode function.
 * - SummarizeProjectWithCodeOutput - The return type for the summarizeProjectWithCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProjectWithCodeInputSchema = z.object({
  projectDescription: z.string().describe('The description of the project.'),
  code: z.string().optional().describe('The code of the project.'),
});
export type SummarizeProjectWithCodeInput = z.infer<typeof SummarizeProjectWithCodeInputSchema>;

const SummarizeProjectWithCodeOutputSchema = z.object({
  summary: z.string().describe('The summary of the project, including details from the code if present.'),
});
export type SummarizeProjectWithCodeOutput = z.infer<typeof SummarizeProjectWithCodeOutputSchema>;

export async function summarizeProjectWithCode(input: SummarizeProjectWithCodeInput): Promise<SummarizeProjectWithCodeOutput> {
  return summarizeProjectWithCodeFlow(input);
}

const understandCodeTool = ai.defineTool({
  name: 'understandCode',
  description: 'Understands the provided code and extracts key information, functionality, and architecture.',
  inputSchema: z.object({
    code: z.string().describe('The code to understand.'),
  }),
  outputSchema: z.string().describe('The key information, functionality, and architecture of the code.'),
}, async (input) => {
  // Placeholder implementation for code understanding.
  // In a real application, this would use a more sophisticated code analysis tool.
  return `Understood the code: Extracted key information, functionality, and architecture from the code: ${input.code}`;
});

const summarizeProjectWithCodePrompt = ai.definePrompt({
  name: 'summarizeProjectWithCodePrompt',
  input: {schema: SummarizeProjectWithCodeInputSchema},
  output: {schema: SummarizeProjectWithCodeOutputSchema},
  tools: [understandCodeTool],
  prompt: `You are an AI expert at summarizing projects. The user will give you a description of the project.

  If the project contains code, the user will provide code as well. Use the understandCode tool to understand the code and include the code insights into the project summarization.
  If no code is provided, summarize based on the description of the project.

  Description: {{{projectDescription}}}
  Code: {{{code}}}
  `,
});

const summarizeProjectWithCodeFlow = ai.defineFlow(
  {
    name: 'summarizeProjectWithCodeFlow',
    inputSchema: SummarizeProjectWithCodeInputSchema,
    outputSchema: SummarizeProjectWithCodeOutputSchema,
  },
  async input => {
    const {output} = await summarizeProjectWithCodePrompt(input);
    return output!;
  }
);
