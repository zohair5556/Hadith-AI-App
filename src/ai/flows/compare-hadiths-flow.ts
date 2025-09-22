'use server';

/**
 * @fileOverview An AI agent that compares hadiths and provides a summary of similarities and differences.
 *
 * - compareHadiths - A function that handles the hadith comparison process.
 * - CompareHadithsInput - The input type for the compareHadiths function.
 * - CompareHadithsOutput - The return type for the compareHadiths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HadithSchema = z.object({
  text: z.string(),
  narrator: z.string(),
  source: z.string(),
});

const CompareHadithsInputSchema = z.object({
  hadiths: z.array(HadithSchema).describe('The hadiths to compare.'),
});
export type CompareHadithsInput = z.infer<typeof CompareHadithsInputSchema>;

const CompareHadithsOutputSchema = z.object({
  comparisonSummary: z.string().describe('A summary of the similarities and differences between the hadiths.'),
});
export type CompareHadithsOutput = z.infer<typeof CompareHadithsOutputSchema>;

export async function compareHadiths(input: CompareHadithsInput): Promise<CompareHadithsOutput> {
  return compareHadithsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'compareHadithsPrompt',
  input: {schema: CompareHadithsInputSchema},
  output: {schema: CompareHadithsOutputSchema},
  prompt: `You are an expert in Islamic studies, specializing in hadith comparison.

You will be provided with a list of hadiths. Your task is to compare them and provide a summary of their similarities and differences. Consider their themes, narrators, and sources.

Hadiths:
{{#each hadiths}}
- "{{this.text}}" (Narrated by {{this.narrator}}, Source: {{this.source}})
{{/each}}
`,
});

const compareHadithsFlow = ai.defineFlow(
  {
    name: 'compareHadithsFlow',
    inputSchema: CompareHadithsInputSchema,
    outputSchema: CompareHadithsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
