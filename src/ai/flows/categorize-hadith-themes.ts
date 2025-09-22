'use server';

/**
 * @fileOverview An AI agent that categorizes a hadith into predefined themes.
 *
 * - categorizeHadithThemes - A function that suggests a category for a given hadith.
 * - CategorizeHadithThemesInput - The input type for the categorizeHadithThemes function.
 * - CategorizeHadithThemesOutput - The return type for the categorizeHadithThemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { categories } from '@/lib/categories';

const CategorizeHadithThemesInputSchema = z.object({
  hadithText: z.string().describe('The text of the hadith to categorize.'),
  // We pass the categories in the input schema to make them available in the prompt
  categories: z.array(z.object({
      slug: z.string(),
      name: z.string(),
  })).describe('The available categories to choose from.')
});
export type CategorizeHadithThemesInput = z.infer<typeof CategorizeHadithThemesInputSchema>;

const CategorizeHadithThemesOutputSchema = z.object({
    suggestedCategory: z.enum(categories.map(c => c.slug) as [string, ...string[]]).describe('The most relevant category slug for the hadith.'),
    reasoning: z.string().describe('A brief explanation for why this category was chosen.'),
});
export type CategorizeHadithThemesOutput = z.infer<typeof CategorizeHadithThemesOutputSchema>;


export async function categorizeHadithThemes(input: {hadithText: string}): Promise<CategorizeHadithThemesOutput> {
  const fullInput = {
      ...input,
      categories: categories.map(c => ({slug: c.slug, name: c.name}))
  };
  return categorizeHadithThemesFlow(fullInput);
}

const prompt = ai.definePrompt({
  name: 'categorizeHadithPrompt',
  input: {schema: CategorizeHadithThemesInputSchema},
  output: {schema: CategorizeHadithThemesOutputSchema},
  prompt: `You are an expert in Islamic studies, specializing in hadith categorization.

  Your task is to analyze the following hadith text and determine the most appropriate category from the provided list.

  Hadith Text: {{{hadithText}}}

  Available Categories:
  {{#each categories}}
  - {{this.slug}}: {{this.name}}
  {{/each}}
  
  Please provide the slug of the most relevant category and a brief reasoning for your choice.
  `,
});

const categorizeHadithThemesFlow = ai.defineFlow(
  {
    name: 'categorizeHadithThemesFlow',
    inputSchema: CategorizeHadithThemesInputSchema,
    outputSchema: CategorizeHadithThemesOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
