
"use client";

import type { Hadith } from '@/lib/types';
import { categories } from '@/lib/categories';
import { narrators } from '@/lib/narrators';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MessageSquareQuote, Network, Star, LoaderCircle } from 'lucide-react';
import { Separator } from './ui/separator';
import Link from 'next/link';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useAuth } from '@/context/auth-context';
import { addFavorite, removeFavorite } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

type HadithCardProps = {
  hadith: Hadith;
  onExplain: () => void;
  onSelect: (isSelected: boolean) => void;
  isSelected: boolean;
  isFavorite: boolean;
  onFavoriteChange: (hadithId: number, isFavorited: boolean) => void;
  isFavoritesLoading: boolean;
};

export function HadithCard({ hadith, onExplain, onSelect, isSelected, isFavorite, onFavoriteChange, isFavoritesLoading }: HadithCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);

  const category = categories.find((c) => c.slug === hadith.categorySlug);
  const narrator = narrators.find((n) => n.name === hadith.narrator);
  const Icon = category?.icon;

  const handleCheckedChange = (checked: boolean | 'indeterminate') => {
    onSelect(checked === true);
  };
  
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
        const result = await removeFavorite(user.uid, hadith.id);
        if (result.success) {
          onFavoriteChange(hadith.id, false);
          toast({ title: "Removed from Favorites" });
        } else {
            throw new Error(result.error);
        }
      } else {
        const result = await addFavorite(user.uid, hadith.id);
         if (result.success) {
          onFavoriteChange(hadith.id, true);
          toast({ title: "Added to Favorites" });
        } else {
            throw new Error(result.error);
        }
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
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-300">
       <CardHeader className="flex-row justify-between items-start">
        <div className="flex-1">
        {category && Icon && (
             <Badge variant="secondary" className="capitalize">
              <Icon className="mr-1.5 h-3.5 w-3.5" />
              {category.name}
            </Badge>
        )}
        </div>
          <TooltipProvider>
              <Tooltip>
                  <TooltipTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-accent flex-shrink-0"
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
      </CardHeader>
      <CardContent className="flex-1">
        <blockquote className="italic text-lg">
          <p>&ldquo;{hadith.text}&rdquo;</p>
        </blockquote>
        {narrator ? (
            <Link href={`/narrators/${narrator.slug}`} className="text-sm text-muted-foreground mt-4 hover:underline">- {hadith.narrator}</Link>
        ) : (
            <div className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</div>
        )}
      </CardContent>
      <Separator className="my-0" />
      <CardFooter className="flex justify-between items-center p-4 bg-muted/50">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`compare-${hadith.id}`}
                    checked={isSelected}
                    onCheckedChange={handleCheckedChange}
                  />
                  <Label
                    htmlFor={`compare-${hadith.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Compare
                  </Label>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Select multiple hadiths to compare them.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <div className="flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Network className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top" align="center" className="max-w-xs">
                  <p className="font-bold mb-1">Isnad (Chain of Narration)</p>
                  <p className="text-xs text-muted-foreground">{hadith.isnad}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Button variant="outline" size="sm" onClick={onExplain}>
              <MessageSquareQuote className="mr-2 h-4 w-4" />
              Explain
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
