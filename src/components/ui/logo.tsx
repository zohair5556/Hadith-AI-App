import { BookHeart } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center justify-center size-9 bg-primary text-primary-foreground rounded-lg shadow-sm">
      <BookHeart className="size-5" />
    </div>
  );
}
