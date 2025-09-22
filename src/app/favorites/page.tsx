'use client';

import * as React from 'react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { getFavoriteHadiths, updateNote } from '../actions';
import { Header } from '@/components/header';
import { FavoriteHadithCard } from '@/components/favorite-hadith-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { FavoriteHadith } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function FavoritesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [favorites, setFavorites] = React.useState<FavoriteHadith[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(true);
    getFavoriteHadiths(user.uid)
      .then(setFavorites)
      .catch(() => {
        toast({
          title: 'Error',
          description: 'Failed to load your favorite hadiths.',
          variant: 'destructive',
        });
      })
      .finally(() => setIsLoading(false));
  }, [user, authLoading, router, toast]);

  const handleNoteSave = async (hadithId: number, note: string) => {
    if (!user) return;
    const originalFavorites = [...favorites];
    
    // Optimistic update
    setFavorites(prev => prev.map(fav => fav.id === hadithId ? {...fav, note} : fav));

    const result = await updateNote(user.uid, hadithId, note);
    if (!result.success) {
      toast({
        title: 'Error Saving Note',
        description: result.error,
        variant: 'destructive',
      });
      // Rollback on failure
      setFavorites(originalFavorites);
    } else {
        toast({
            title: "Note Saved",
            description: "Your personal reflection has been saved."
        })
    }
  };

  const renderContent = () => {
    if (isLoading || authLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      );
    }
    if (favorites.length === 0) {
      return (
         <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
            <Star className="mx-auto h-12 w-12" />
            <h3 className="mt-4 text-lg font-medium">No Favorites Yet</h3>
            <p className="mt-1 text-sm">You haven&apos;t saved any favorite hadiths.</p>
            <div className="mt-6">
                <Button asChild>
                    <Link href="/">Explore Hadiths</Link>
                </Button>
            </div>
        </div>
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {favorites.map((fav) => (
          <FavoriteHadithCard
            key={fav.id}
            hadith={fav}
            onNoteSave={handleNoteSave}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <section className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              My Favorite Hadiths
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Your personal collection of inspiring traditions. Add notes to capture your reflections.
            </p>
          </section>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
