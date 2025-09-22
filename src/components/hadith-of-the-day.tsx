"use client";

import type { Hadith } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { MessageSquareQuote, Star } from "lucide-react";
import { Badge } from "./ui/badge";

type HadithOfTheDayCardProps = {
    hadith: Hadith;
    onExplain: () => void;
};

export function HadithOfTheDayCard({ hadith, onExplain }: HadithOfTheDayCardProps) {
  return (
    <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
            <Star className="text-accent fill-accent" />
            Hadith of the Day
        </CardTitle>
      </CardHeader>
      <CardContent>
        <blockquote className="italic text-lg text-foreground">
          <p>&ldquo;{hadith.text}&rdquo;</p>
        </blockquote>
        <p className="text-sm text-muted-foreground mt-4">- {hadith.narrator}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <Badge variant="outline" className="text-xs">{hadith.source}</Badge>
        <Button variant="outline" size="sm" onClick={onExplain}>
          <MessageSquareQuote className="mr-2 h-4 w-4" />
          Explain
        </Button>
      </CardFooter>
    </Card>
  );
}
