"use server";

import { explainHadith } from "@/ai/flows/explain-hadith-interpretations";
import { compareHadiths } from "@/ai/flows/compare-hadiths-flow";
import { categorizeHadithThemes, type CategorizeHadithThemesOutput } from "@/ai/flows/categorize-hadith-themes";
import { generateAudio } from "@/ai/flows/generate-audio-flow";
import { analyzeThemes, type AnalyzeThemesOutput } from "@/ai/flows/thematic-analysis-flow";
import { semanticSearch, type SemanticSearchOutput } from "@/ai/flows/semantic-search-flow";
import { 
    addFavorite as dbAddFavorite, 
    removeFavorite as dbRemoveFavorite,
    getFavoriteHadiths as dbGetFavoriteHadiths,
    updateNote as dbUpdateNote
} from "@/lib/firestore";
import type { Hadith, FavoriteHadith } from "@/lib/types";
import { hadiths as allHadiths } from "@/lib/hadith-data";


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

export async function getHadithAudio(text: string) {
  try {
    const result = await generateAudio({ text });
    return result.audioDataUri;
  } catch (error) {
    console.error("Error getting hadith audio:", error);
    return "I am sorry, but I was unable to generate audio for this explanation at this time. This could be due to a temporary issue with the service. Please try again later.";
  }
}

export async function addFavorite(userId: string, hadithId: number) {
    try {
        await dbAddFavorite(userId, hadithId);
        return { success: true };
    } catch (error) {
        console.error("Error adding favorite:", error);
        return { success: false, error: "Failed to add favorite." };
    }
}

export async function removeFavorite(userId: string, hadithId: number) {
    try {
        await dbRemoveFavorite(userId, hadithId);
        return { success: true };
    } catch (error) {
        console.error("Error removing favorite:", error);
        return { success: false, error: "Failed to remove favorite." };
    }
}

export async function getFavoriteHadiths(userId: string): Promise<FavoriteHadith[]> {
    try {
        const favs = await dbGetFavoriteHadiths(userId);
        return favs;
    } catch (error) {
        console.error("Error fetching favorite hadiths:", error);
        return [];
    }
}

export async function updateNote(userId: string, hadithId: number, note: string) {
    try {
        await dbUpdateNote(userId, hadithId, note);
        return { success: true };
    } catch (error) {
        console.error("Error updating note:", error);
        return { success: false, error: "Failed to update note." };
    }
}


export async function getCategorization(hadithText: string): Promise<CategorizeHadithThemesOutput | { error: string }> {
  try {
    const result = await categorizeHadithThemes({ hadithText });
    return result;
  } catch (error) {
    console.error("Error getting hadith categorization:", error);
    return { error: "I am sorry, but I was unable to categorize this hadith at this time." };
  }
}


export async function getThematicAnalysis(hadiths: Hadith[]): Promise<AnalyzeThemesOutput | { error: string }> {
  try {
    const result = await analyzeThemes({ hadiths: hadiths.map(({ id, text }) => ({ id, text })) });
    return result;
  } catch (error) {
    console.error("Error getting thematic analysis:", error);
    return { error: "I am sorry, but I was unable to analyze these hadiths at this time." };
  }
}

export async function getSemanticSearchResults(query: string): Promise<SemanticSearchOutput | { error: string }> {
    try {
        const hadithsToSearch = allHadiths.map(({ id, text }) => ({ id, text }));
        const result = await semanticSearch({ query, hadiths: hadithsToSearch });
        return result;
    } catch (error) {
        console.error("Error performing semantic search:", error);
        return { error: "I am sorry, but I was unable to perform a search at this time." };
    }
}
