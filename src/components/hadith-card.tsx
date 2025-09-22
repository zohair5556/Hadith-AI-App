"use client";

import type { Hadith } from '@/lib/types';
import { categories } from '@/lib/categories';
import { narrators } from '@/lib/narrators';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MessageSquareQuote, Network } from 'lucide-react';
import { Separator } from './ui/separator';
import Link from 'next/link';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type HadithCardProps = {
  hadith: Hadith;
  onExplain: () => void;
  onSelect: (isSelected: boolean) => void;
  isSelected: boolean;
};

export function HadithCard({ hadith, onExplain, onSelect, isSelected }: HadithCardProps) {
  const category = categories.find((c) => c.slug === hadith.categorySlug);
  const narrator = narrators.find((n) => n.name === hadith.narrator);
  const Icon = category?.icon;

  const handleCheckedChange = (checked: boolean | 'indeterminate') => {
    onSelect(checked === true);
  };
  
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        {category && Icon && (
          <div className="flex justify-between items-center">
             <Badge variant="secondary" className="capitalize">
              <Icon className="mr-1.5 h-3.5 w-3.5" />
              {category.name}
            </Badge>
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        <blockquote className="italic text-lg">
          <p>&ldquo;{hadith.text}&rdquo;</p>
        </blockquote>
        {narrator ? (
            <Link href={`/narrators/${narrator.slug}`} className="text-sm text-muted-foreground mt-4 hover:underline">- {hadith.narrator}</Link>
        ) : (
            <p className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</p>
        )}
      </CardContent>
      <Separator className="my-0" />
      <CardFooter className="flex justify-between items-center p-4 bg-muted/50">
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
