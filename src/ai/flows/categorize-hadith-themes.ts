'use server';
/**
 * @fileOverview Automatically categorizes hadith based on themes and suggests the best category when conflicts arise.
 *
 * - categorizeHadithThemes - A function that handles the hadith categorization process.
 * - CategorizeHadithThemesInput - The input type for the categorizeHadithThemes function.
 * - CategorizeHadithThemesOutput - The return type for the categorizeHadithThemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeHadithThemesInputSchema = z.object({
  hadithText: z.string().describe('The text of the hadith to categorize.'),
  existingCategories: z.array(z.string()).optional().describe('Existing categories to consider.'),
});
export type CategorizeHadithThemesInput = z.infer<typeof CategorizeHadithThemesInputSchema>;

const CategorizeHadithThemesOutputSchema = z.object({
  category: z.string().describe('The most appropriate category for the hadith.'),
  conflictDetected: z.boolean().describe('Whether a conflict with existing categories was detected.'),
  suggestedCategory: z.string().optional().describe('A suggested category if a conflict is detected.'),
});
export type CategorizeHadithThemesOutput = z.infer<typeof CategorizeHadithThemesOutputSchema>;

export async function categorizeHadithThemes(input: CategorizeHadithThemesInput): Promise<CategorizeHadithThemesOutput> {
  return categorizeHadithThemesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeHadithThemesPrompt',
  input: {schema: CategorizeHadithThemesInputSchema},
  output: {schema: CategorizeHadithThemesOutputSchema},
  prompt: `You are an expert in Islamic studies and hadith categorization.

You will be provided with the text of a hadith and a list of existing categories (if any).
Your task is to determine the most appropriate category for the hadith.

If the hadith clearly fits into one of the existing categories, select that category.
If the hadith does not fit into any of the existing categories, suggest a new category.
If the hadith could potentially fit into multiple categories, identify the conflict and suggest the best category based on the hadith's primary theme.

Hadith Text: {{{hadithText}}}
Existing Categories: {{#if existingCategories}}{{#each existingCategories}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}

Output a JSON object with the following fields:
- category: The most appropriate category for the hadith.
- conflictDetected: true if there's a conflict with existing categories, false otherwise.
- suggestedCategory: A suggested category if a conflict is detected or if no suitable category exists.`, // Changed to triple curly braces
});

const categorizeHadithThemesFlow = ai.defineFlow(
  {
    name: 'categorizeHadithThemesFlow',
    inputSchema: CategorizeHadithThemesInputSchema,
    outputSchema: CategorizeHadithThemesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
