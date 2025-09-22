'use server';

/**
 * @fileOverview An AI agent that performs semantic search on hadiths.
 *
 * - semanticSearch - A function that finds relevant hadiths based on a natural language query.
 * - SemanticSearchInput - The input type for the semanticSearch function.
 * - SemanticSearchOutput - The return type for the semanticSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Hadith } from '@/lib/types';

const SemanticSearchInputSchema = z.object({
  query: z.string().describe('The natural language search query.'),
  hadiths: z.array(z.object({
    id: z.number(),
    text: z.string(),
  })).describe('The list of hadiths to search through.'),
});
export type SemanticSearchInput = z.infer<typeof SemanticSearchInputSchema>;

const SemanticSearchOutputSchema = z.object({
  relevantHadithIds: z.array(z.number()).describe('An array of hadith IDs that are most relevant to the query, sorted by relevance.'),
});
export type SemanticSearchOutput = z.infer<typeof SemanticSearchOutputSchema>;

export async function semanticSearch(input: SemanticSearchInput): Promise<SemanticSearchOutput> {
  return semanticSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'semanticSearchPrompt',
  input: {schema: SemanticSearchInputSchema},
  output: {schema: SemanticSearchOutputSchema},
  prompt: `You are an expert in Islamic studies and a powerful search engine. Your task is to find the most relevant hadiths from the provided list based on the user's query.

User Query: "{{query}}"

Analyze the query's semantic meaning, not just keywords. Identify the hadiths that best answer or relate to the user's query. Return a list of the hadith IDs, sorted from most to least relevant.

Only return hadiths from this list:
{{#each hadiths}}
- ID: {{this.id}}, Text: "{{this.text}}"
{{/each}}

If no hadiths are relevant, return an empty array.
`,
});

const semanticSearchFlow = ai.defineFlow(
  {
    name: 'semanticSearchFlow',
    inputSchema: SemanticSearchInputSchema,
    outputSchema: SemanticSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
