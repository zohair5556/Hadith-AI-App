import { config } from 'dotenv';
config();

import '@/ai/flows/explain-hadith-interpretations.ts';
import '@/ai/flows/categorize-hadith-themes.ts';
import '@/ai/flows/compare-hadiths-flow.ts';
import '@/ai/flows/generate-audio-flow.ts';
import '@/ai/flows/thematic-analysis-flow.ts';
import '@/ai/flows/semantic-search-flow.ts';
