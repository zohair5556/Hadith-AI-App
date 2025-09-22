import { hadiths } from './hadith-data';
import type { Narrator } from './types';

// Function to generate a URL-friendly slug
const slugify = (text: string) => {
    return text.toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
};

// Extract unique narrators from hadith data
const narratorNames = [...new Set(hadiths.map(h => h.narrator))];

export const narrators: Narrator[] = narratorNames.map((name, index) => ({
    id: index + 1,
    name: name,
    slug: slugify(name),
    // You can add more detailed bios later
    bio: `A prominent narrator of hadith.`
}));
