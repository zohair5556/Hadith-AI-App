
'use client';

import {HadithCard} from '@/components/hadith-card';
import {HadithExplanationDialog} from '@/components/hadith-explanation-dialog';
import {hadiths} from '@/lib/hadith-data';
import {narrators} from '@/lib/narrators';
import {notFound} from 'next/navigation';
import {useState, useMemo, useEffect, useCallback} from 'react';
import type {Hadith, FavoriteHadith} from '@/lib/types';
import { useAuth } from '@/context/auth-context';
import { getFavoriteHadiths } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type NarratorPageProps = {
  params: {
    slug: string;
  };
};

export default function NarratorPage({params}: NarratorPageProps) {
  const [explainingHadith, setExplainingHadith] = useState<Hadith | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const [favoriteHadiths, setFavoriteHadiths] = useState<Map<number, FavoriteHadith>>(new Map());
  const [isFavoritesLoading, setIsFavoritesLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setIsFavoritesLoading(true);
      getFavoriteHadiths(user.uid)
        .then(favs => {
          const favMap = new Map(favs.map(f => [f.id, f]));
          setFavoriteHadiths(favMap);
        })
        .catch(() => {
          toast({
            title: "Error",
            description: "Could not load your favorites.",
            variant: "destructive"
          });
        })
        .finally(() => {
          setIsFavoritesLoading(false);
        });
    } else {
      setFavoriteHadiths(new Map());
      setIsFavoritesLoading(false);
    }
  }, [user, toast]);
  
  const narrator = useMemo(
    () => narrators.find(n => n.slug === params.slug),
    [params.slug]
  );

  const narratorHadiths = useMemo(
    () => hadiths.filter(h => h.narrator === narrator?.name),
    [narrator]
  );

  if (!narrator) {
    notFound();
  }

  // Dummy state for selection as it's not used here but required by HadithCard
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const handleSelect = (id: number, isSelected: boolean) => {
    // No-op for this page
  };

  const onFavoriteChange = useCallback((hadithId: number, isFavorited: boolean) => {
    setFavoriteHadiths(prev => {
        const newMap = new Map(prev);
        if (isFavorited) {
            const hadith = narratorHadiths.find(h => h.id === hadithId);
            if (hadith) {
              const fav: FavoriteHadith = { ...hadith, note: '', addedAt: new Date() };
              newMap.set(hadithId, fav);
            }
        } else {
            newMap.delete(hadithId);
        }
        return newMap;
    });
  }, [narratorHadiths]);


  return (
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <section className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              {narrator.name}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {narrator.bio}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {narratorHadiths.map(hadith => (
              <HadithCard
                key={hadith.id}
                hadith={hadith}
                onExplain={() => setExplainingHadith(hadith)}
                onSelect={(isSelected) => handleSelect(hadith.id, isSelected)}
                isSelected={selectedIds.has(hadith.id)}
                isFavorite={favoriteHadiths.has(hadith.id)}
                onFavoriteChange={onFavoriteChange}
                isFavoritesLoading={isFavoritesLoading}
              />
            ))}
          </div>

           {narratorHadiths.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg">No hadiths found for this narrator.</p>
            </div>
          )}
        </div>

      <HadithExplanationDialog
        hadith={explainingHadith}
        open={!!explainingHadith}
        onOpenChange={() => setExplainingHadith(null)}
      />
      </main>
  );
}
