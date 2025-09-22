"use client";

import type { Hadith } from '@/lib/types';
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
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-4/5">
        <ScrollArea className="h-full">
            <SheetHeader className="px-4 text-center">
              <SheetTitle className="text-2xl font-headline">Hadith Comparison</SheetTitle>
              <SheetDescription>
                Reviewing {hadiths.length} hadiths side-by-side.
              </SheetDescription>
            </SheetHeader>
            <div className={`grid grid-cols-1 md:grid-cols-${hadiths.length > 1 ? '2' : '1'} lg:grid-cols-${hadiths.length} gap-6 p-4`}>
              {hadiths.map((hadith) => (
                <div key={hadith.id} className="bg-muted/50 p-6 rounded-lg">
                  <blockquote className="italic">
                    <p>&ldquo;{hadith.text}&rdquo;</p>
                  </blockquote>
                  <p className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</p>
                  <Separator className="my-4" />
                  <div className="text-xs text-muted-foreground space-y-2">
                    <p><Badge variant="outline">Source</Badge> {hadith.source}</p>
                  </div>
                </div>
              ))}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
