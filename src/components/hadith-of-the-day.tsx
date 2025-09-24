"use client";

import type { Hadith } from "@/lib/types";
import { narrators } from "@/lib//narrators";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { MessageSquareQuote, Star, LoaderCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import { useAuth } from "@/context/auth-context";
import { addFavorite, removeFavorite } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";


type HadithOfTheDayCardProps = {
    hadith: Hadith;
    onExplain: () => void;
    isFavorite: boolean;
    onFavoriteChange: (hadithId: number, isFavorited: boolean) => void;
    isFavoritesLoading: boolean;
};

export function HadithOfTheDayCard({ hadith, onExplain, isFavorite, onFavoriteChange, isFavoritesLoading }: HadithOfTheDayCardProps) {
  const narrator = narrators.find(n => n.name === hadith.narrator);
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);

  const handleFavoriteToggle = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to save your favorite hadiths.",
        action: <Button onClick={() => router.push('/login')}>Login</Button>
      });
      return;
    }
    
    setIsTogglingFavorite(true);
    try {
      if (isFavorite) {
        await removeFavorite(user.uid, hadith.id);
        onFavoriteChange(hadith.id, false);
        toast({ title: "Removed from Favorites" });
      } else {
        await addFavorite(user.uid, hadith.id);
        onFavoriteChange(hadith.id, true);
        toast({ title: "Added to Favorites" });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsTogglingFavorite(false);
    }
  };


  return (
    <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/20 shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2 text-xl font-headline">
                <Star className="text-accent fill-accent" />
                Hadith of the Day
            </CardTitle>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-accent"
                          onClick={handleFavoriteToggle}
                          disabled={isTogglingFavorite || isFavoritesLoading}
                        >
                          {isTogglingFavorite ? (
                            <LoaderCircle className="animate-spin" />
                          ) : (
                            <Star className={isFavorite ? 'fill-accent text-accent' : ''} />
                          )}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                        <p>{isFavorite ? 'Remove from favorites' : 'Add to favorites'}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
      </CardHeader>
      <CardContent>
        <blockquote className="italic text-lg text-foreground">
          <p>&ldquo;{hadith.text}&rdquo;</p>
        </blockquote>
         {narrator ? (
            <Link href={`/narrators/${narrator.slug}`} className="text-sm text-muted-foreground mt-4 hover:underline">- {hadith.narrator}</Link>
        ) : (
            <div className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <Badge variant="outline" className="text-xs">{hadith.source}</Badge>
        <Button variant="outline" size="sm" onClick={onExplain}>
          <MessageSquareQuote className="mr-2 h-4 w-4" />
          Explain
        </Button>
      </CardFooter>
    </Card>
  );
}
