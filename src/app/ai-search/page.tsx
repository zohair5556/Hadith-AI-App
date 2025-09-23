
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getSemanticSearchResults } from '../actions';
import { LoaderCircle, Search, AlertCircle, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { hadiths as allHadiths } from '@/lib/hadith-data';
import type { Hadith, FavoriteHadith } from '@/lib/types';
import { HadithCard } from '@/components/hadith-card';
import { useAuth } from '@/context/auth-context';
import { getFavoriteHadiths } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { HadithExplanationDialog } from '@/components/hadith-explanation-dialog';

const hadithMap = new Map(allHadiths.map(h => [h.id, h]));

export default function AISearchPage() {
  const [query, setQuery] = React.useState('');
  const [results, setResults] = React.useState<Hadith[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasSearched, setHasSearched] = React.useState(false);

  const { user } = useAuth();
  const { toast } = useToast();
  const [favoriteHadiths, setFavoriteHadiths] = React.useState<Map<number, FavoriteHadith>>(new Map());
  const [isFavoritesLoading, setIsFavoritesLoading] = React.useState(true);
  const [explainingHadith, setExplainingHadith] = React.useState<Hadith | null>(null);

  React.useEffect(() => {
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

  const onFavoriteChange = React.useCallback((hadithId: number, isFavorited: boolean) => {
    setFavoriteHadiths(prev => {
        const newMap = new Map(prev);
        if (isFavorited) {
            const hadith = results.find(h => h.id === hadithId);
            if (!hadith) return prev;
            const fav: FavoriteHadith = { ...hadith, note: '', addedAt: new Date() };
            newMap.set(hadithId, fav);
        } else {
            newMap.delete(hadithId);
        }
        return newMap;
    });
  }, [results]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please enter a search query.');
      return;
    }
    setIsLoading(true);
    setResults([]);
    setError(null);
    setHasSearched(true);

    const response = await getSemanticSearchResults(query);
    if ('error' in response) {
      setError(response.error);
    } else {
      const foundHadiths = response.relevantHadithIds
        .map(id => hadithMap.get(id))
        .filter((h): h is Hadith => h !== undefined);
      setResults(foundHadiths);
    }

    setIsLoading(false);
  };

  const renderResults = () => {
    if (isLoading) {
        return (
            <div className="text-center text-muted-foreground flex items-center justify-center gap-2">
                <LoaderCircle className="animate-spin" />
                <p>Searching for relevant hadiths...</p>
            </div>
        )
    }

    if (error) {
        return (
            <Alert variant="destructive" className="max-w-2xl mx-auto">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Search Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )
    }

    if (!hasSearched) {
        return (
            <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                <Wand2 className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-medium">Search for Wisdom</h3>
                <p className="mt-1 text-sm">Ask a question or enter a topic to find relevant hadiths.</p>
            </div>
        )
    }

    if (results.length === 0) {
        return <p className="text-center text-muted-foreground">No relevant hadiths found for your query.</p>
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(hadith => (
                <HadithCard
                    key={hadith.id}
                    hadith={hadith}
                    onExplain={() => setExplainingHadith(hadith)}
                    onSelect={() => {}}
                    isSelected={false}
                    isFavorite={favoriteHadiths.has(hadith.id)}
                    onFavoriteChange={onFavoriteChange}
                    isFavoritesLoading={isFavoritesLoading}
                />
            ))}
        </div>
    )
  }

  return (
    <>
    <div className="flex-1 p-4 md:p-8 space-y-8">
      <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
            Semantic Search
          </h2>
          <p className="text-lg text-muted-foreground">
            Ask a natural language question to find the most relevant hadiths.
          </p>
      </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
                type="search"
                placeholder="What did the Prophet say about charity?"
                className="w-full pl-10 text-base py-6 rounded-full shadow-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isLoading}
            />
          </form>
        </div>
      
      <div className="mt-8">
        {renderResults()}
      </div>

    </div>
     <HadithExplanationDialog
        hadith={explainingHadith}
        open={!!explainingHadith}
        onOpenChange={() => setExplainingHadith(null)}
      />
    </>
  );
}
