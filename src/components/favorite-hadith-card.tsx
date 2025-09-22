'use client';

import * as React from 'react';
import type { FavoriteHadith } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Save, LoaderCircle } from 'lucide-react';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { formatDistanceToNow } from 'date-fns';

type FavoriteHadithCardProps = {
  hadith: FavoriteHadith;
  onNoteSave: (hadithId: number, note: string) => Promise<void>;
};

export function FavoriteHadithCard({ hadith, onNoteSave }: FavoriteHadithCardProps) {
  const [note, setNote] = React.useState(hadith.note);
  const [isSaving, setIsSaving] = React.useState(false);
  const [hasChanged, setHasChanged] = React.useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await onNoteSave(hadith.id, note);
    setIsSaving(false);
    setHasChanged(false);
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNote(e.target.value);
    if (!hasChanged) {
        setHasChanged(true);
    }
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <blockquote className="italic text-lg">
            &ldquo;{hadith.text}&rdquo;
        </blockquote>
        <p className="text-sm text-muted-foreground pt-2">- {hadith.narrator}</p>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <Separator className="mb-4" />
        <label htmlFor={`note-${hadith.id}`} className="text-sm font-medium text-muted-foreground mb-2">My Personal Notes</label>
        <Textarea
          id={`note-${hadith.id}`}
          value={note}
          onChange={handleNoteChange}
          placeholder="Write your reflections here..."
          className="flex-1 text-base bg-muted/50"
        />
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/20 py-3 px-4">
         <p className="text-xs text-muted-foreground">
           Added {formatDistanceToNow(hadith.addedAt, { addSuffix: true })}
        </p>
        <Button onClick={handleSave} disabled={isSaving || !hasChanged} size="sm">
          {isSaving ? <LoaderCircle className="animate-spin" /> : <Save />}
          <span className="ml-2">{isSaving ? 'Saving...' : 'Save Note'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
