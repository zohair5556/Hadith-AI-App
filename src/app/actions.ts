"use server";

import { explainHadith } from "@/ai/flows/explain-hadith-interpretations";
import { compareHadiths } from "@/ai/flows/compare-hadiths-flow";
import { categorizeHadithThemes, type CategorizeHadithThemesOutput } from "@/ai/flows/categorize-hadith-themes";
import { generateAudio } from "@/ai/flows/generate-audio-flow";
import { analyzeThemes } from "@/ai/flows/thematic-analysis-flow";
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

export async function getHadithCategory(hadithText: string, existingCategories: string[]): Promise<CategorizeHadithThemesOutput> {
    try {
        const result = await categorizeHadithThemes({ hadithText, existingCategories });
        return result;
    } catch (error) {
        console.error("Error getting hadith category:", error);
        // This is a bit of a hack to fit the error into the return type
        return {
            category: 'Error',
            conflictDetected: false,
            suggestedCategory: `I am sorry, but I was unable to categorize this hadith. This could be due to a temporary issue with the service. Please try again later.`
        };
    }
}

export async function getHadithAudio(text: string) {
  try {
    const result = await generateAudio({ text });
    return result.audioDataUri;
  } catch (error) {
    console.error("Error getting hadith audio:", error);
    return "I am sorry, but I was unable to generate audio for this explanation at this time. This could be due to a temporary issue with the service. Please try again later.";
  }
}

export async function getThematicAnalysis(hadiths: Hadith[]) {
    try {
        const result = await analyzeThemes({ hadiths });
        return result.analysis;
    } catch (error) {
        console.error("Error getting thematic analysis:", error);
        return "I am sorry, but I was unable to generate a thematic analysis at this time. This could be due to a temporary issue with the service. Please try again later.";
    }
}
