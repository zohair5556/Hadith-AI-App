"use server";

import { explainHadith } from "@/ai/flows/explain-hadith-interpretations";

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
