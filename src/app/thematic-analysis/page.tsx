'use client';

import * as React from 'react';
import {useState, useMemo} from 'react';
import {hadiths} from '@/lib/hadith-data';
import type {Hadith} from '@/lib/types';
import {Header} from '@/components/header';
import {HadithCard} from '@/components/hadith-card';
import {Button} from '@/components/ui/button';
import {BrainCircuit, X} from 'lucide-react';
import { ThematicAnalysisSheet } from '@/components/thematic-analysis-sheet';

export default function ThematicAnalysisPage() {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [isAnalysisOpen, setAnalysisOpen] = useState(false);

  const handleSelect = (id: number, isSelected: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };

  const selectedHadiths = useMemo(() => {
    return hadiths.filter(h => selectedIds.has(h.id));
  }, [selectedIds]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <section className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              AI-Powered Thematic Analysis
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Select multiple hadiths to uncover and analyze their underlying themes and connections.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hadiths.map(hadith => (
              <HadithCard
                key={hadith.id}
                hadith={hadith}
                onExplain={() => {}} // Explain functionality not needed on this page
                onSelect={isSelected => handleSelect(hadith.id, isSelected)}
                isSelected={selectedIds.has(hadith.id)}
              />
            ))}
          </div>
        </div>
      </main>

      {selectedIds.size > 0 && (
         <div className="sticky bottom-4 inset-x-0 flex justify-center z-20">
            <div className="bg-card p-3 rounded-full shadow-lg border flex items-center gap-4 animate-in fade-in zoom-in-95">
                <p className="text-sm font-medium pl-2">
                    {selectedIds.size} hadith selected
                </p>
                <Button 
                    onClick={() => setAnalysisOpen(true)}
                    disabled={selectedIds.size < 2}
                    size="sm"
                >
                    <BrainCircuit />
                    Analyze Themes {selectedIds.size > 1 ? `(${selectedIds.size})` : ''}
                </Button>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-full h-8 w-8"
                    onClick={() => setSelectedIds(new Set())}
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Clear selection</span>
                </Button>
            </div>
        </div>
      )}
      
      <ThematicAnalysisSheet
        hadiths={selectedHadiths}
        open={isAnalysisOpen}
        onOpenChange={setAnalysisOpen}
      />
    </div>
  );
}
