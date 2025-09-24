"use client";

import { useState, useEffect } from 'react';
import type { Hadith } from '@/lib/types';
import { narrators } from '@/lib/narrators';
import { getHadithComparison } from '@/app/actions';
import Link from 'next/link';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Lightbulb, Terminal } from 'lucide-react';

type HadithComparisonSheetProps = {
  hadiths: Hadith[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function HadithComparisonSheet({
  hadiths,
  open,
  onOpenChange,
}: HadithComparisonSheetProps) {
    const [comparison, setComparison] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open && hadiths.length > 1) {
            const fetchComparison = async () => {
                setIsLoading(true);
                setError(null);
                setComparison('');
                const result = await getHadithComparison(hadiths);
                if (result.startsWith('I am sorry')) {
                    setError(result);
                } else {
                    setComparison(result);
                }
                setIsLoading(false);
            };
            fetchComparison();
        }
    }, [open, hadiths]);


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-4/5">
        <ScrollArea className="h-full">
            <SheetHeader className="px-4 text-center">
              <SheetTitle className="text-2xl font-headline">Hadith Comparison</SheetTitle>
              <SheetDescription>
                Reviewing {hadiths.length} hadiths side-by-side with AI-powered insights.
              </SheetDescription>
            </SheetHeader>
            <div className={`grid grid-cols-1 md:grid-cols-${hadiths.length > 1 ? '2' : '1'} lg:grid-cols-${hadiths.length} gap-6 p-4`}>
              {hadiths.map((hadith) => {
                 const narrator = narrators.find(n => n.name === hadith.narrator);
                return (
                <div key={hadith.id} className="bg-muted/50 p-6 rounded-lg">
                  <blockquote className="italic">
                    <p>&ldquo;{hadith.text}&rdquo;</p>
                  </blockquote>
                   {narrator ? (
                        <Link href={`/narrators/${narrator.slug}`} className="text-sm text-muted-foreground mt-4 hover:underline">- {hadith.narrator}</Link>
                    ) : (
                        <div className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</div>
                    )}
                  <Separator className="my-4" />
                  <div className="text-xs text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2"><Badge variant="outline">Source</Badge> <span>{hadith.source}</span></div>
                  </div>
                </div>
              )})}
            </div>

            <div className="p-4">
                <Separator />
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Lightbulb className="mr-2 h-5 w-5 text-accent" /> AI Comparison</h3>
                {isLoading && (
                    <div className="space-y-4 pt-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                )}
                {error && (
                    <Alert variant="destructive" className="mt-4">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Comparison Error</AlertTitle>
                        <AlertDescription>
                            {error}
                        </AlertDescription>
                    </Alert>
                )}
                {comparison && (
                     <div
                        className="prose prose-sm dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: comparison.replace(/\n/g, '<br />') }}
                    />
                )}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
