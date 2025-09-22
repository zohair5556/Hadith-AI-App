'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutDashboard, Star, Search, Sparkles, FolderKanban } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Logo } from './ui/logo';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/favorites', label: 'Favorites', icon: Star, auth: true },
];

const aiLinks = [
  { href: '/ai-search', label: 'AI Search', icon: Search },
  { href: '/thematic-analysis', label: 'Thematic Analysis', icon: Sparkles },
  { href: '/ai-categorizer', label: 'AI Categorizer', icon: FolderKanban },
];


export function Sidebar() {
    return (
        <div className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
            <SidebarContent />
        </div>
    )
}

export function SidebarContent() {
  const pathname = usePathname();
  const { user } = useAuth();

  const renderLink = (link: {href: string, label: string, icon: React.ElementType, auth?: boolean}) => {
    if (link.auth && !user) return null;
    const Icon = link.icon;
    const isActive = pathname === link.href;

    return (
        <Link 
            key={link.href}
            href={link.href}
            className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
                isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
            )}
        >
            <Icon className="h-5 w-5" />
            {link.label}
        </Link>
    )
  }

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-16 items-center border-b px-4 lg:px-6">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <Logo />
          <span className="text-xl font-headline tracking-tight">Hadith</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start gap-1 px-2 text-sm font-medium lg:px-4">
            {navLinks.map(renderLink)}

            <div className="my-2">
                <h3 className="px-3 text-xs font-semibold uppercase text-muted-foreground/80">AI Tools</h3>
            </div>
            {aiLinks.map(renderLink)}
        </nav>
      </div>
    </div>
  );
}
