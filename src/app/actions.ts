"use server";

import { explainHadith } from "@/ai/flows/explain-hadith-interpretations";
import { compareHadiths } from "@/ai/flows/compare-hadiths-flow";
import type { Hadith } from "@/lib/types";

export async function getHadithExplanation(hadithText: string) {
  try {
    const result = await explainHadith({ hadithText });
    return result.explanation;
  } catch (error) {
    console.error("Error getting hadith explanation:", error);
    // Provide a user-friendly error message
    return "I am sorry, but I was unable to generate an explanation for this hadith at this time. This could be due to a temporary issue with the service. Please try again later.";
  }
}

export async function getHadithComparison(hadiths: Hadith[]) {
    try {
        const result = await compareHadiths({ hadiths });
        return result.comparisonSummary;
    } catch (error) {
        console.error("Error getting hadith comparison:", error);
        return "I am sorry, but I was unable to generate a comparison for these hadiths at this time. This could be due to a temporary issue with the service. Please try again later.";
    }
}
