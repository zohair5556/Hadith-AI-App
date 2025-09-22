import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { BookCopy, LayoutDashboard, BrainCircuit } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <h1 className="text-xl font-bold font-headline tracking-tight">
            Hadith
          </h1>
        </Link>
        <nav className="flex items-center gap-2">
           <Button asChild variant="outline">
            <Link href="/dashboard">
              <LayoutDashboard />
              Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/thematic-analysis">
              <BrainCircuit />
              Thematic Analysis
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/categorize">
              <BookCopy />
              AI Categorizer
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
