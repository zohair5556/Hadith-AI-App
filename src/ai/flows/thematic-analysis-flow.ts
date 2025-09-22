'use server';

/**
 * @fileOverview An AI agent that analyzes a collection of hadiths to identify common themes.
 *
 * - analyzeThemes - A function that handles the thematic analysis process.
 * - AnalyzeThemesInput - The input type for the analyzeThemes function.
 * - AnalyzeThemesOutput - The return type for the analyzeThemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HadithTextSchema = z.object({
  id: z.number(),
  text: z.string(),
});

const AnalyzeThemesInputSchema = z.object({
  hadiths: z.array(HadithTextSchema).describe('The hadiths to analyze.'),
});
export type AnalyzeThemesInput = z.infer<typeof AnalyzeThemesInputSchema>;

const ThemeSchema = z.object({
    theme: z.string().describe('A concise name for the identified theme (e.g., "Importance of Charity", "Humility", "Justice in Trade").'),
    description: z.string().describe('A detailed explanation of the theme, synthesizing insights from the provided hadiths.'),
    relatedHadithIds: z.array(z.number()).describe('An array of hadith IDs that are most relevant to this theme.'),
});

const AnalyzeThemesOutputSchema = z.object({
  analysis: z.array(ThemeSchema).describe('An array of common themes found in the hadiths.'),
});
export type AnalyzeThemesOutput = z.infer<typeof AnalyzeThemesOutputSchema>;


export async function analyzeThemes(input: AnalyzeThemesInput): Promise<AnalyzeThemesOutput> {
  return analyzeThemesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'thematicAnalysisPrompt',
  input: {schema: AnalyzeThemesInputSchema},
  output: {schema: AnalyzeThemesOutputSchema},
  prompt: `You are an expert in Islamic studies, specializing in the thematic analysis of hadiths.

You will be provided with a list of hadiths. Your task is to identify the key, overarching themes that connect two or more of these hadiths.

For each theme you identify, you must provide:
1.  A concise name for the theme.
2.  A detailed description of the theme, explaining how the hadiths relate to it.
3.  A list of the hadith IDs that are relevant to this theme.

Do not simply summarize each hadith. Your goal is to synthesize information and find the common threads running through the collection.

Hadiths:
{{#each hadiths}}
- ID {{this.id}}: "{{this.text}}"
{{/each}}
`,
});

const analyzeThemesFlow = ai.defineFlow(
  {
    name: 'analyzeThemesFlow',
    inputSchema: AnalyzeThemesInputSchema,
    outputSchema: AnalyzeThemesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
