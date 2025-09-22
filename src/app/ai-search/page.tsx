'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getSemanticSearchResults } from '../actions';
import { hadiths } from '@/lib/hadith-data';
import type { Hadith, FavoriteHadith } from '@/lib/types';
import { HadithCard } from '@/components/hadith-card';
import { HadithExplanationDialog } from '@/components/hadith-explanation-dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Brain, Sparkles, Terminal } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { getFavoriteHadiths } from '../actions';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  query: z.string().min(10, {
    message: "Please enter a more detailed question (at least 10 characters).",
  }),
});
type FormValues = z.infer<typeof formSchema>;

const allHadithsMap = new Map(hadiths.map(h => [h.id, h]));

export default function AiSearchPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [results, setResults] = React.useState<Hadith[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [explainingHadith, setExplainingHadith] = React.useState<Hadith | null>(null);
    const [favoriteHadiths, setFavoriteHadiths] = React.useState<Map<number, FavoriteHadith>>(new Map());
    const [isFavoritesLoading, setIsFavoritesLoading] = React.useState(true);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { query: "" },
    });
    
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

    async function onSubmit(values: FormValues) {
        setIsLoading(true);
        setError(null);
        setResults([]);
        
        try {
            const hadithIds = await getSemanticSearchResults(values.query);
            if (hadithIds.length === 0) {
                setError("No relevant hadiths were found for your query. Please try rephrasing your question.");
            } else {
                const foundHadiths = hadithIds.map(id => allHadithsMap.get(id)).filter((h): h is Hadith => !!h);
                setResults(foundHadiths);
            }
        } catch (e) {
            setError("An unexpected error occurred while searching. Please try again later.");
            console.error(e);
        }

        setIsLoading(false);
    }
    
    const onFavoriteChange = (hadithId: number, isFavorited: boolean) => {
        if (isFavorited) {
        const hadith = allHadithsMap.get(hadithId);
        if(hadith){
            const fav: FavoriteHadith = { ...hadith, note: '', addedAt: new Date() };
            setFavoriteHadiths(prev => new Map(prev).set(hadithId, fav));
        }
        } else {
        setFavoriteHadiths(prev => {
            const newMap = new Map(prev);
            newMap.delete(hadithId);
            return newMap;
        });
        }
    };


  return (
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
            <section className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2 flex items-center justify-center gap-2">
                    <Brain className="h-10 w-10 text-primary" />
                    AI-Powered Semantic Search
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Ask a question in your own words, and our AI will find the most relevant hadiths for you.
                </p>
            </section>

            <div className="max-w-2xl mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                        control={form.control}
                        name="query"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="sr-only">Your Question</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                        <Input 
                                            {...field} 
                                            placeholder="What did the Prophet say about kindness?" 
                                            className="w-full pl-10 text-base py-6 rounded-full shadow-sm"
                                        />
                                    </div>
                                </FormControl>
                                <FormMessage className="text-center" />
                            </FormItem>
                        )}
                        />
                        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                            {isLoading ? "Searching..." : "Find Hadiths"}
                            {!isLoading && <Sparkles className="ml-2" />}
                        </Button>
                    </form>
                </Form>
            </div>

            <div className="mt-12">
                {isLoading && (
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Skeleton className="h-72 w-full" />
                        <Skeleton className="h-72 w-full" />
                        <Skeleton className="h-72 w-full" />
                    </div>
                )}

                {error && !isLoading && (
                    <Alert variant="destructive" className="max-w-3xl mx-auto">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Search Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {results.length > 0 && !isLoading && (
                    <>
                        <h3 className="text-2xl font-semibold mb-6 text-center">Search Results ({results.length})</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {results.map((hadith) => (
                                <HadithCard
                                key={hadith.id}
                                hadith={hadith}
                                onExplain={() => setExplainingHadith(hadith)}
                                onSelect={() => {}} // No selection on this page
                                isSelected={false}
                                isFavorite={favoriteHadiths.has(hadith.id)}
                                onFavoriteChange={onFavoriteChange}
                                isFavoritesLoading={isFavoritesLoading}
                                />
                            ))}
                        </div>
                    </>
                )}

                {!isLoading && !error && results.length === 0 && (
                     <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg max-w-3xl mx-auto mt-8">
                        <Sparkles className="mx-auto h-12 w-12" />
                        <h3 className="mt-4 text-lg font-medium">Your Search Results Will Appear Here</h3>
                        <p className="mt-1 text-sm">Ask a question to get started.</p>
                    </div>
                )}
            </div>
            
            <HadithExplanationDialog
                hadith={explainingHadith}
                open={!!explainingHadith}
                onOpenChange={() => setExplainingHadith(null)}
            />
        </div>
      </main>
  );
}
