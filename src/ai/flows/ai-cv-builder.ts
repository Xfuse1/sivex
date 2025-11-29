'use server';

/**
 * @fileOverview An AI-powered CV builder flow.
 *
 * - aiCVBuilder - A function that generates a CV based on user input.
 * - AiCVBuilderInput - The input type for the aiCVBuilder function.
 * - AiCVBuilderOutput - The return type for the aiCVBuilder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCVBuilderInputSchema = z.object({
  skills: z.string().describe('List of skills.'),
  experience: z.string().describe('Description of professional experience.'),
  stylePreferences: z.string().optional().describe('Optional style preferences for the CV.'),
});
export type AiCVBuilderInput = z.infer<typeof AiCVBuilderInputSchema>;

const AiCVBuilderOutputSchema = z.object({
  cv: z.string().describe('The generated CV in text format.'),
});
export type AiCVBuilderOutput = z.infer<typeof AiCVBuilderOutputSchema>;

export async function aiCVBuilder(input: AiCVBuilderInput): Promise<AiCVBuilderOutput> {
  return aiCVBuilderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCVBuilderPrompt',
  input: {schema: AiCVBuilderInputSchema},
  output: {schema: AiCVBuilderOutputSchema},
  prompt: `You are an AI-powered CV builder. Generate a professional-looking CV based on the following information:

Skills: {{{skills}}}
Experience: {{{experience}}}

{{#if stylePreferences}}
Style Preferences: {{{stylePreferences}}}
{{/if}}

Ensure the CV is well-structured, concise, and highlights the key skills and experience provided.`,
});

const aiCVBuilderFlow = ai.defineFlow(
  {
    name: 'aiCVBuilderFlow',
    inputSchema: AiCVBuilderInputSchema,
    outputSchema: AiCVBuilderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
