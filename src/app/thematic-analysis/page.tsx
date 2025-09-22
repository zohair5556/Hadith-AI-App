'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { getThematicAnalysis } from '../actions';
import { LoaderCircle, AlertCircle, Wand2, Lightbulb } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { hadiths as allHadiths } from '@/lib/hadith-data';
import type { Hadith } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import type { AnalyzeThemesOutput } from '@/ai/flows/thematic-analysis-flow';

const hadithMap = new Map(allHadiths.map(h => [h.id, h]));

export default function ThematicAnalysisPage() {
  const [selectedIds, setSelectedIds] = React.useState<Set<number>>(new Set());
  const [result, setResult] = React.useState<AnalyzeThemesOutput | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  
  const handleSelect = (id: number, isSelected: boolean) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };

  const selectedHadiths = React.useMemo(() => {
    return Array.from(selectedIds).map(id => hadithMap.get(id)).filter((h): h is Hadith => h !== undefined);
  }, [selectedIds]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHadiths.length < 2) {
      setError('Please select at least two hadiths to analyze.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await getThematicAnalysis(selectedHadiths);
    if ('error' in response) {
      setError(response.error);
    } else {
      setResult(response);
    }

    setIsLoading(false);
  };
  
  return (
    <div className="grid md:grid-cols-[350px_1fr] flex-1">
      <div className="flex flex-col border-r bg-muted/40">
        <div className="p-4 border-b">
            <h3 className="text-lg font-semibold">Select Hadiths</h3>
            <p className="text-sm text-muted-foreground">Choose at least two hadiths to analyze for common themes.</p>
        </div>
        <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
                {allHadiths.map(hadith => (
                    <div key={hadith.id} className="flex items-start space-x-3 bg-background p-3 rounded-md border">
                        <Checkbox 
                            id={`hadith-${hadith.id}`}
                            checked={selectedIds.has(hadith.id)}
                            onCheckedChange={(checked) => handleSelect(hadith.id, checked === true)}
                        />
                        <div className="grid gap-1.5 leading-none">
                            <Label htmlFor={`hadith-${hadith.id}`} className="cursor-pointer">
                                <p className="text-sm font-medium">{hadith.text.substring(0, 100)}...</p>
                                <p className="text-xs text-muted-foreground">- {hadith.narrator}</p>
                            </Label>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
        <div className="p-4 border-t mt-auto bg-background">
            <Button onClick={handleSubmit} disabled={isLoading || selectedIds.size < 2} className="w-full">
              {isLoading ? (
                <>
                  <LoaderCircle className="mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2" />
                  Analyze Themes ({selectedIds.size})
                </>
              )}
            </Button>
        </div>
      </div>
      
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2 text-center">
                Thematic Analysis
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-8">
                Discover the underlying themes connecting the selected hadiths.
            </p>

            {error && (
                <Alert variant="destructive" className="max-w-4xl mx-auto">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Analysis Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {!isLoading && !result && !error && (
                <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                    <Lightbulb className="mx-auto h-12 w-12" />
                    <h3 className="mt-4 text-lg font-medium">Awaiting Analysis</h3>
                    <p className="mt-1 text-sm">Select hadiths from the left panel and click &quot;Analyze Themes&quot;.</p>
                </div>
            )}
            
            {isLoading && (
                 <div className="space-y-4 pt-4">
                    <Card><CardHeader><CardTitle><div className="h-6 w-1/2 bg-muted animate-pulse rounded-md" /></CardTitle></CardHeader><CardContent><div className="h-4 w-full bg-muted animate-pulse rounded-md" /><div className="h-4 w-3/4 bg-muted animate-pulse rounded-md mt-2" /></CardContent></Card>
                    <Card><CardHeader><CardTitle><div className="h-6 w-1/2 bg-muted animate-pulse rounded-md" /></CardTitle></CardHeader><CardContent><div className="h-4 w-full bg-muted animate-pulse rounded-md" /><div className="h-4 w-3/4 bg-muted animate-pulse rounded-md mt-2" /></CardContent></Card>
                </div>
            )}

            {result && (
                <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                    {result.analysis.map((theme, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-xl hover:no-underline">
                                <div className="flex items-center gap-3">
                                <Badge variant="secondary">{theme.relatedHadithIds.length} Hadiths</Badge>
                                <span>{theme.theme}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-6 pt-4 text-base">
                                <p>{theme.description}</p>
                                <div>
                                    <h4 className="font-semibold mb-2">Related Hadiths in this Theme:</h4>
                                    <div className="space-y-4">
                                        {theme.relatedHadithIds.map(id => {
                                            const hadith = hadithMap.get(id);
                                            if (!hadith) return null;
                                            return (
                                                <div key={id} className="p-3 bg-muted/50 rounded-md border text-sm">
                                                    <p className="italic">&ldquo;{hadith.text}&rdquo;</p>
                                                    <p className="text-xs text-muted-foreground mt-1">- {hadith.narrator}</p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            )}

        </div>
      </main>
    </div>
  );
}
