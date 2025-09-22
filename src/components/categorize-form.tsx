"use client";

import * as React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { getHadithCategory } from "@/app/actions";
import { categories } from "@/lib/categories";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Sparkles, Terminal } from "lucide-react";

const formSchema = z.object({
  hadithText: z.string().min(20, {
    message: "Hadith text must be at least 20 characters.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

type CategorizationResult = {
    category: string;
    conflictDetected: boolean;
    suggestedCategory?: string;
};

export function CategorizeForm() {
  const [result, setResult] = useState<CategorizationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hadithText: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const existingCategoryNames = categories.map(c => c.name);
    const response = await getHadithCategory(values.hadithText, existingCategoryNames);

    if (response.category === 'Error' && response.suggestedCategory) {
        setError(response.suggestedCategory);
    } else {
        setResult(response);
    }

    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="hadithText"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Hadith Text</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter the full text of the hadith here..."
                    className="min-h-[200px] text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" size="lg" disabled={isLoading}>
            {isLoading ? "Analyzing..." : "Categorize with AI"}
            {!isLoading && <Sparkles className="ml-2" />}
          </Button>
        </form>
      </Form>
      
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Analysis Result</h3>
        {isLoading && (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
        )}
        {error && (
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Analysis Error</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )}
        {result && (
             <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="text-accent" />
                        AI Suggestion
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground mb-1">Best Fit Category</p>
                        <Badge>{result.category}</Badge>
                    </div>
                    {result.conflictDetected && (
                         <Alert>
                            <AlertTitle>Potential Conflict</AlertTitle>
                            <AlertDescription>
                                This hadith may fit into multiple categories. Based on its primary theme, the AI suggests 
                                <span className="font-semibold mx-1">{`"${result.suggestedCategory || result.category}"`}</span> 
                                as the best fit.
                            </AlertDescription>
                        </Alert>
                    )}
                    {!result.conflictDetected && result.suggestedCategory && (
                        <Alert>
                            <AlertTitle>New Category Suggestion</AlertTitle>
                            <AlertDescription>
                                This hadith doesn't seem to fit existing categories. The AI suggests a new category:
                                <span className="font-semibold mx-1">{`"${result.suggestedCategory}"`}</span>.
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        )}
        {!isLoading && !result && !error && (
            <Card className="flex items-center justify-center p-8 border-dashed">
                <p className="text-muted-foreground text-center">Your analysis will appear here.</p>
            </Card>
        )}
      </div>
    </div>
  );
}
