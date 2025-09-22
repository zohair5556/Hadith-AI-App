import { Logo } from '@/components/ui/logo';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <Logo />
        <h1 className="text-xl font-bold font-headline tracking-tight">
          Hadith Harmonizer
        </h1>
      </div>
    </header>
  );
}
