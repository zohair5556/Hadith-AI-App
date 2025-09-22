'use client';

import * as React from 'react';
import { duaCategories } from '@/lib/dua-data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Copy } from 'lucide-react';

export default function DuasPage() {
  const { toast } = useToast();

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: "Copied to clipboard!",
    });
  };

  return (
    <main className="flex-1">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <section className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
            Collection of Duas
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A selection of powerful supplications for various occasions.
          </p>
        </section>

        <Accordion type="single" collapsible defaultValue="item-0" className="w-full max-w-4xl mx-auto">
          {duaCategories.map((category, index) => (
            <AccordionItem key={category.slug} value={`item-${index}`}>
              <AccordionTrigger className="text-xl hover:no-underline">
                <div className="flex items-center gap-3">
                  <span>{category.name}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-6 pt-4 text-base">
                <p className="text-muted-foreground">{category.description}</p>
                <div className="space-y-4">
                  {category.duas.map((dua) => (
                    <Card key={dua.id}>
                        <CardHeader>
                            <p dir="rtl" className="text-2xl font-arabic text-right leading-loose">
                                {dua.arabic}
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-sm mb-1 text-muted-foreground">Transliteration</h4>
                                <p className="italic text-muted-foreground">{dua.transliteration}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold text-sm mb-1 text-muted-foreground">Translation</h4>
                                <p>{dua.translation}</p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center bg-muted/20 py-3 px-4">
                            <Badge variant="outline">{dua.reference}</Badge>
                            <Button variant="ghost" size="sm" onClick={() => handleCopy(dua.arabic)}>
                                <Copy className="mr-2" />
                                Copy Arabic
                            </Button>
                        </CardFooter>
                    </Card>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
