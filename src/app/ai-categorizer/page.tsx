'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getCategorization } from '../actions';
import { LoaderCircle, Wand2, Lightbulb, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { categories } from '@/lib/categories';
import { Badge } from '@/components/ui/badge';
import type { CategorizeHadithThemesOutput } from '@/ai/flows/categorize-hadith-themes';

export default function AICategorizerPage() {
  const [hadithText, setHadithText] = React.useState('');
  const [result, setResult] = React.useState<CategorizeHadithThemesOutput | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hadithText.trim()) {
      setError('Please enter some hadith text to analyze.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await getCategorization(hadithText);
    if ('error' in response) {
      setError(response.error);
    } else {
      setResult(response);
    }

    setIsLoading(false);
  };
  
  const categoryDetails = result ? categories.find(c => c.slug === result.suggestedCategory) : null;
  const CategoryIcon = categoryDetails?.icon;

  return (
    <div className="flex-1 p-4 md:p-8 space-y-8">
      <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
            AI Hadith Categorizer
          </h2>
          <p className="text-lg text-muted-foreground">
            Enter the text of a hadith below, and our AI will suggest the most relevant category for it.
          </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="Enter hadith text here..."
              value={hadithText}
              onChange={(e) => setHadithText(e.target.value)}
              rows={5}
              className="text-base"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !hadithText.trim()} className="w-full md:w-auto">
              {isLoading ? (
                <>
                  <LoaderCircle className="mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2" />
                  Categorize Hadith
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive" className="max-w-4xl mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Analysis Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && categoryDetails && (
        <Card className="max-w-4xl mx-auto animate-in fade-in">
          <CardHeader>
            <CardTitle>Analysis Complete</CardTitle>
            <CardDescription>The AI has suggested the following category.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Suggested Category</h3>
              <Badge variant="secondary" className="text-lg py-2 px-4">
                {CategoryIcon && <CategoryIcon className="mr-2" />}
                {categoryDetails.name}
              </Badge>
            </div>
             <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center">
                <Lightbulb className="mr-2 h-4 w-4 text-accent"/>
                AI Reasoning
              </h3>
              <p className="text-base border-l-4 border-accent pl-4 py-2 bg-muted/50 rounded-r-lg">
                {result.reasoning}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
