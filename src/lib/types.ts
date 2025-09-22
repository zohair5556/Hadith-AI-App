import type { LucideIcon } from 'lucide-react';

export type Category = {
  slug: string;
  name: string;
  icon: LucideIcon;
};

export type Hadith = {
  id: number;
  text: string;
  arabic: string;
  narrator: string;
  isnad: string;
  source: string;
  categorySlug: string;
};

export type Narrator = {
    id: number;
    name:string;
    slug: string;
    bio: string;
};

export type FavoriteHadith = Hadith & {
    note: string;
    addedAt: Date;
};

export type Dua = {
  id: number;
  category: string;
  arabic: string;
  translation: string;
  transliteration: string;
  reference: string;
};

export type DuaCategory = {
  slug: string;
  name: string;
  description: string;
  duas: Dua[];
};
