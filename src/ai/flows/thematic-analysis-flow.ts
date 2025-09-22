'use server';

/**
 * @fileOverview An AI agent that analyzes the themes of selected hadiths.
 *
 * - analyzeThemes - A function that handles the thematic analysis process.
 * - ThematicAnalysisInput - The input type for the analyzeThemes function.
 * - ThematicAnalysisOutput - The return type for the analyzeThemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HadithSchema = z.object({
  text: z.string(),
  narrator: z.string(),
  source: z.string(),
});

const ThematicAnalysisInputSchema = z.object({
  hadiths: z
    .array(HadithSchema)
    .describe('An array of hadiths to analyze.'),
});
export type ThematicAnalysisInput = z.infer<
  typeof ThematicAnalysisInputSchema
>;

const ThematicAnalysisOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A detailed analysis of the themes present in the provided hadiths.'
    ),
});
export type ThematicAnalysisOutput = z.infer<
  typeof ThematicAnalysisOutputSchema
>;

export async function analyzeThemes(
  input: ThematicAnalysisInput
): Promise<ThematicAnalysisOutput> {
  return thematicAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'thematicAnalysisPrompt',
  input: {schema: ThematicAnalysisInputSchema},
  output: {schema: ThematicAnalysisOutputSchema},
  prompt: `You are an expert in Islamic jurisprudence and hadith studies.

You will be provided with a list of hadiths. Your task is to perform a thematic analysis. Identify the core themes, explain the principles they convey, and discuss how they relate to each other. Provide a comprehensive summary of the shared values and nuances.

Hadiths to analyze:
{{#each hadiths}}
- "{{this.text}}" (Narrated by {{this.narrator}}, Source: {{this.source}})
{{/each}}
`,
});

const thematicAnalysisFlow = ai.defineFlow(
  {
    name: 'thematicAnalysisFlow',
    inputSchema: ThematicAnalysisInputSchema,
    outputSchema: ThematicAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
