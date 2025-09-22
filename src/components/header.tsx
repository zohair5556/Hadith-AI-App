// src/components/header.tsx
'use client';

import * as React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { BookCopy, LayoutDashboard, BrainCircuit, User, LogIn, Star } from 'lucide-react';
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


export function Header() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  }

  const getInitials = (email: string | undefined | null) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };
  
  return (
    <header className="py-4 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <h1 className="text-xl font-bold font-headline tracking-tight">
            Hadith
          </h1>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
           <Button asChild variant="ghost">
            <Link href="/dashboard">
              <LayoutDashboard className="size-4" />
              <span className="ml-2">Dashboard</span>
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/thematic-analysis">
              <BrainCircuit className="size-4" />
              <span className="ml-2">Thematic Analysis</span>
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/categorize">
              <BookCopy className="size-4" />
              <span className="ml-2">AI Categorizer</span>
            </Link>
          </Button>
          {user && (
            <Button asChild variant="ghost">
              <Link href="/favorites">
                <Star className="size-4" />
                <span className="ml-2">My Favorites</span>
              </Link>
            </Button>
          )}
          </nav>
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
                  <Button asChild>
                      <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild variant="secondary">
                      <Link href="/signup">Sign Up</Link>
                  </Button>
              </>
            )}
          </div>
      </div>
    </header>
  );
}
