"use client";

import * as React from 'react';
import { useState, useMemo, useEffect } from 'react';
import { hadiths } from '@/lib/hadith-data';
import { categories } from '@/lib/categories';
import { narrators } from '@/lib/narrators';
import type { Hadith, FavoriteHadith } from '@/lib/types';
import { Header } from '@/components/header';
import { HadithCard } from '@/components/hadith-card';
import { HadithExplanationDialog } from '@/components/hadith-explanation-dialog';
import { HadithComparisonSheet } from '@/components/hadith-comparison-sheet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, GitCompareArrows, X } from 'lucide-react';
import { HadithOfTheDayCard } from '@/components/hadith-of-the-day';
import { CategoryFilters } from '@/components/category-filters';
import { useAuth } from '@/context/auth-context';
import { getFavoriteHadiths } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedNarrator, setSelectedNarrator] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [explainingHadith, setExplainingHadith] = useState<Hadith | null>(null);
  const [isComparisonOpen, setComparisonOpen] = useState(false);
  const [hadithOfTheDay, setHadithOfTheDay] = useState<Hadith | null>(null);
  const [favoriteHadiths, setFavoriteHadiths] = useState<Map<number, FavoriteHadith>>(new Map());
  const [isFavoritesLoading, setIsFavoritesLoading] = useState(true);

  useEffect(() => {
    // Select a random hadith on client-side mount to avoid hydration mismatch
    const randomHadith = hadiths[Math.floor(Math.random() * hadiths.length)];
    setHadithOfTheDay(randomHadith);
  }, []);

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

  const sources = useMemo(() => {
    const allSources = hadiths.flatMap(h => h.source.split(',').map(s => s.trim().replace(/ \d+$/, '')));
    return [...new Set(allSources)].sort();
  }, []);

  const filteredHadiths = useMemo(() => {
    let results = hadiths;

    if (selectedCategory) {
      results = results.filter((h) => h.categorySlug === selectedCategory);
    }
    if (selectedNarrator) {
      results = results.filter((h) => h.narrator === selectedNarrator);
    }
    if (selectedSource) {
      results = results.filter((h) => h.source.includes(selectedSource));
    }
    
    if (!searchQuery) return results;

    const lowercasedQuery = searchQuery.toLowerCase();
    return results.filter(
      (hadith) =>
        hadith.text.toLowerCase().includes(lowercasedQuery) ||
        hadith.narrator.toLowerCase().includes(lowercasedQuery) ||
        hadith.source.toLowerCase().includes(lowercasedQuery) ||
        categories
          .find((c) => c.slug === hadith.categorySlug)
          ?.name.toLowerCase()
          .includes(lowercasedQuery)
    );
  }, [searchQuery, selectedCategory, selectedNarrator, selectedSource]);

  const handleSelect = (id: number, isSelected: boolean) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };

  const selectedHadiths = useMemo(() => {
    return hadiths.filter((h) => selectedIds.has(h.id));
  }, [selectedIds]);

  const onFavoriteChange = (hadithId: number, isFavorited: boolean) => {
    if (isFavorited) {
      const fav = { id: hadithId, note: '', addedAt: new Date() };
      setFavoriteHadiths(prev => new Map(prev).set(hadithId, fav));
    } else {
      setFavoriteHadiths(prev => {
        const newMap = new Map(prev);
        newMap.delete(hadithId);
        return newMap;
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <section className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              Discover the Wisdom of Prophetic Traditions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Search, compare, and understand hadith from various collections with AI-powered insights.
            </p>
          </section>

          {hadithOfTheDay && (
            <div className="mb-12">
              <HadithOfTheDayCard 
                hadith={hadithOfTheDay} 
                onExplain={() => setExplainingHadith(hadithOfTheDay)}
                isFavorite={favoriteHadiths.has(hadithOfTheDay.id)}
                onFavoriteChange={onFavoriteChange}
                isFavoritesLoading={isFavoritesLoading}
               />
            </div>
          )}

          <div className="mb-8 p-4 border rounded-lg bg-card space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium mb-2">Filter by Narrator</p>
                   <Select onValueChange={(value) => setSelectedNarrator(value === 'all' ? null : value)} value={selectedNarrator || 'all'}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a narrator" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Narrators</SelectItem>
                        {narrators.map(narrator => (
                          <SelectItem key={narrator.slug} value={narrator.name}>{narrator.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Filter by Source</p>
                  <Select onValueChange={(value) => setSelectedSource(value === 'all' ? null : value)} value={selectedSource || 'all'}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Sources</SelectItem>
                        {sources.map(source => (
                          <SelectItem key={source} value={source}>{source}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                </div>
                <div className="md:col-span-3">
                  <p className="text-sm font-medium mb-2">Filter by Category</p>
                  <CategoryFilters
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />
                </div>
            </div>
          </div>

          <div className="relative max-w-2xl mx-auto mb-12">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by topic, narrator, or keyword..."
              className="w-full pl-10 text-base py-6 rounded-full shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHadiths.map((hadith) => (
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

          {filteredHadiths.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg">No hadiths found matching your criteria.</p>
              <p>Try a different keyword or clear the filters.</p>
            </div>
          )}
        </div>
      </main>

      {selectedIds.size > 0 && (
        <div className="sticky bottom-4 inset-x-0 flex justify-center z-20">
            <div className="bg-card p-3 rounded-full shadow-lg border flex items-center gap-4 animate-in fade-in zoom-in-95">
                <p className="text-sm font-medium pl-2">
                    {selectedIds.size} hadith selected
                </p>
                <Button 
                    onClick={() => setComparisonOpen(true)}
                    disabled={selectedIds.size < 2}
                    size="sm"
                >
                    <GitCompareArrows />
                    Compare {selectedIds.size > 1 ? `(${selectedIds.size})` : ''}
                </Button>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-full h-8 w-8"
                    onClick={() => setSelectedIds(new Set())}
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Clear selection</span>
                </Button>
            </div>
        </div>
      )}

      <HadithExplanationDialog
        hadith={explainingHadith}
        open={!!explainingHadith}
        onOpenChange={() => setExplainingHadith(null)}
      />

      <HadithComparisonSheet
        hadiths={selectedHadiths}
        open={isComparisonOpen}
        onOpenChange={setComparisonOpen}
      />
    </div>
  );
}
