"use client";

import { useState, useEffect } from 'react';
import type { Hadith } from '@/lib/types';
import { getHadithExplanation } from '@/app/actions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal } from 'lucide-react';

type HadithExplanationDialogProps = {
  hadith: Hadith | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function HadithExplanationDialog({ hadith, open, onOpenChange }: HadithExplanationDialogProps) {
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && hadith) {
      const fetchExplanation = async () => {
        setIsLoading(true);
        setError(null);
        setExplanation('');
        const result = await getHadithExplanation(hadith.text);
        if (result.startsWith('I am sorry')) {
            setError(result);
        } else {
            setExplanation(result);
        }
        setIsLoading(false);
      };
      fetchExplanation();
    }
  }, [open, hadith]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      );
    }
    if (error) {
        return (
            <Alert variant="destructive" className="mt-4">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Explanation Error</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )
    }
    return (
        <ScrollArea className="max-h-[60vh] mt-4 pr-6">
            <div
                className="prose prose-sm dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: explanation.replace(/\n/g, '<br />') }}
            />
        </ScrollArea>
    );
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Hadith Explanation</DialogTitle>
          <DialogDescription>
            AI-generated insights based on classic sources.
          </DialogDescription>
        </DialogHeader>
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
