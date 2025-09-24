"use client";

import { useState, useEffect } from 'react';
import type { Hadith } from '@/lib/types';
import { getHadithExplanation, getHadithAudio } from '@/app/actions';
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
import { Button } from '@/components/ui/button';
import { Terminal, Volume2, LoaderCircle } from 'lucide-react';

type HadithExplanationDialogProps = {
  hadith: Hadith | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function HadithExplanationDialog({ hadith, open, onOpenChange }: HadithExplanationDialogProps) {
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    if (open && hadith) {
      // Reset states on open
      setExplanation('');
      setError(null);
      setAudioDataUri(null);
      setAudioError(null);
      setIsGeneratingAudio(false);

      const fetchExplanation = async () => {
        setIsLoading(true);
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

  const handleListen = async () => {
    if (!explanation) return;
    setIsGeneratingAudio(true);
    setAudioError(null);
    setAudioDataUri(null);

    const result = await getHadithAudio(explanation);
    if (result.startsWith('data:audio/wav;base64,')) {
        setAudioDataUri(result);
    } else {
        setAudioError(result);
    }
    setIsGeneratingAudio(false);
  }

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
                className="prose prose-sm dark:prose-invert max-w-none"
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

        <div className="mt-4 flex flex-col gap-4">
            {explanation && !error && (
                <div className='flex items-center gap-4'>
                     <Button onClick={handleListen} disabled={isGeneratingAudio}>
                        {isGeneratingAudio ? (
                            <LoaderCircle className="mr-2 animate-spin" />
                        ) : (
                            <Volume2 className="mr-2" />
                        )}
                        {isGeneratingAudio ? 'Generating...' : 'Listen'}
                    </Button>
                </div>
            )}
            {audioDataUri && (
                <audio controls autoPlay src={audioDataUri} className="w-full">
                    Your browser does not support the audio element.
                </audio>
            )}
            {audioError && (
                 <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Audio Error</AlertTitle>
                    <AlertDescription>
                        {audioError}
                    </AlertDescription>
                </Alert>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
