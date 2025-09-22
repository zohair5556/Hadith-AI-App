'use server';

/**
 * @fileOverview An AI agent that performs semantic search over a collection of hadiths.
 *
 * - semanticSearch - A function that handles the semantic search process.
 * - SemanticSearchInput - The input type for the semanticSearch function.
 * - SemanticSearchOutput - The return type for the semanticSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {hadiths} from '@/lib/hadith-data';
import type {Hadith} from '@/lib/types';

const SemanticSearchInputSchema = z.object({
  query: z.string().describe('The natural language query to search for.'),
});
export type SemanticSearchInput = z.infer<typeof SemanticSearchInputSchema>;

const SemanticSearchOutputSchema = z.object({
  hadithIds: z.array(z.number()).describe('An array of hadith IDs that are relevant to the query.'),
});
export type SemanticSearchOutput = z.infer<typeof SemanticSearchOutputSchema>;

// Provide a string representation of hadiths for the prompt
const hadithCorpus = hadiths.map(h => `ID: ${h.id}\nText: ${h.text}`).join('\n\n');


export async function semanticSearch(input: SemanticSearchInput): Promise<SemanticSearchOutput> {
  return semanticSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'semanticSearchPrompt',
  input: {schema: SemanticSearchInputSchema},
  output: {schema: SemanticSearchOutputSchema},
  prompt: `You are an expert in Islamic studies and semantic search. You will be given a user's query and a collection of hadiths. Your task is to identify the hadiths that are most semantically relevant to the user's query.

Return an array of hadith IDs that best match the query. Order the IDs by relevance, with the most relevant hadith first. Do not include hadiths that are not relevant.

User Query:
"{{{query}}}"

Collection of Hadiths:
---
${hadithCorpus}
---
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
