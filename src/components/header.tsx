'use client';

import * as React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { User, LogIn, Menu, BookHeart, Home, LayoutDashboard, Star, Search, Sparkles, FolderKanban, BookOpenCheck } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from 'next/navigation';
import { ThemeToggleButton } from './theme-toggle-button';
import { Logo } from './ui/logo';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/duas', label: 'Duas', icon: BookOpenCheck },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/favorites', label: 'Favorites', icon: Star, auth: true },
];

const aiLinks = [
    { href: '/ai-search', label: 'Semantic Search', icon: Search },
    { href: '/thematic-analysis', label: 'Thematic Analysis', icon: Sparkles },
    { href: '/ai-categorizer', label: 'Hadith Categorizer', icon: FolderKanban },
];


export function Header() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  }

  const getInitials = (email: string | undefined | null) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  const renderLink = (link: {href: string, label: string, icon: React.ElementType, auth?: boolean}) => {
    if (link.auth && !user) return null;
    const isActive = pathname === link.href;

    return (
        <Button asChild variant={isActive ? "secondary" : "ghost"} size="sm" key={link.href}>
            <Link href={link.href} >
                {link.label}
            </Link>
        </Button>
    )
  }
  
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-3 font-semibold mr-4">
          <Logo />
          <span className="text-xl font-headline tracking-tight hidden md:inline-block">Hadith</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-2">
            {navLinks.map(renderLink)}
             <div className="w-px h-6 bg-border mx-2" />
            {aiLinks.map(renderLink)}
        </nav>

        <div className="w-full flex-1" />
          
        <div className="flex items-center gap-2">
            <ThemeToggleButton />
            <div className="w-px h-6 bg-border mx-2" />
            {loading ? (
              <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
              </Button>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                          <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                      </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogIn className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                  <Button asChild size="sm">
                      <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild variant="secondary" size="sm">
                      <Link href="/signup">Sign Up</Link>
                  </Button>
              </>
            )}
          </div>
      </header>
  );
}
