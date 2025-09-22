'use server';

/**
 * @fileOverview An AI agent that explains hadith interpretations from classic sources.
 *
 * - explainHadith - A function that handles the hadith explanation process.
 * - ExplainHadithInput - The input type for the explainHadith function.
 * - ExplainHadithOutput - The return type for the explainHadith function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainHadithInputSchema = z.object({
  hadithText: z.string().describe('The text of the hadith to explain.'),
});
export type ExplainHadithInput = z.infer<typeof ExplainHadithInputSchema>;

const ExplainHadithOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the hadith interpretation from classic sources.'),
});
export type ExplainHadithOutput = z.infer<typeof ExplainHadithOutputSchema>;

export async function explainHadith(input: ExplainHadithInput): Promise<ExplainHadithOutput> {
  return explainHadithFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainHadithPrompt',
  input: {schema: ExplainHadithInputSchema},
  output: {schema: ExplainHadithOutputSchema},
  prompt: `You are an expert in Islamic studies, specializing in hadith interpretations from classic sources.

  Provide a clear and concise explanation of the following hadith, referencing relevant classic sources where applicable.

  Hadith Text: {{{hadithText}}}
  `,
});

const explainHadithFlow = ai.defineFlow(
  {
    name: 'explainHadithFlow',
    inputSchema: ExplainHadithInputSchema,
    outputSchema: ExplainHadithOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
