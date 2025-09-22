"use client";

import { useState, useEffect } from 'react';
import type { Hadith } from '@/lib/types';
import { getThematicAnalysis } from '@/app/actions';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { BrainCircuit, Terminal } from 'lucide-react';
import { Separator } from './ui/separator';

type ThematicAnalysisSheetProps = {
  hadiths: Hadith[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ThematicAnalysisSheet({
  hadiths,
  open,
  onOpenChange,
}: ThematicAnalysisSheetProps) {
    const [analysis, setAnalysis] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open && hadiths.length > 1) {
            const fetchAnalysis = async () => {
                setIsLoading(true);
                setError(null);
                setAnalysis('');
                const result = await getThematicAnalysis(hadiths);
                if (result.startsWith('I am sorry')) {
                    setError(result);
                } else {
                    setAnalysis(result);
                }
                setIsLoading(false);
            };
            fetchAnalysis();
        }
    }, [open, hadiths]);


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full md:w-2/3 lg:w-1/2">
        <ScrollArea className="h-full pr-6">
            <SheetHeader className="text-center mb-4">
              <SheetTitle className="text-2xl font-headline">Thematic Analysis</SheetTitle>
              <SheetDescription>
                AI-powered insights into the themes of {hadiths.length} selected hadiths.
              </SheetDescription>
            </SheetHeader>
            
            <Separator />
            
            <div className="p-4">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><BrainCircuit className="mr-2 h-5 w-5 text-accent" /> AI Analysis</h3>
                {isLoading && (
                    <div className="space-y-4 pt-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                )}
                {error && (
                    <Alert variant="destructive" className="mt-4">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Analysis Error</AlertTitle>
                        <AlertDescription>
                            {error}
                        </AlertDescription>
                    </Alert>
                )}
                {analysis && (
                     <div
                        className="prose prose-sm dark:prose-invert"
                        dangerouslySetInnerHTML={{ __html: analysis.replace(/\n/g, '<br />') }}
                    />
                )}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
