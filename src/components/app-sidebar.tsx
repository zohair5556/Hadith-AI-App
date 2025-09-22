'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import {
  BookCopy,
  LayoutDashboard,
  BrainCircuit,
  Star,
  Home,
  Search,
} from 'lucide-react';
import {
  SidebarHeader,
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from './ui/logo';

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { state } = useSidebar();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
      <>
        <SidebarHeader>
          <div className="flex items-center gap-3">
            <Logo />
            <h1
              className={`text-xl font-bold font-headline tracking-tight transition-opacity duration-200 ${
                state === 'collapsed' ? 'opacity-0' : 'opacity-100'
              }`}
            >
              Hadith
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/')} tooltip="Home">
                    <Link href="/">
                        <Home />
                        <span>Home</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/dashboard')} tooltip="Dashboard">
                    <Link href="/dashboard">
                        <LayoutDashboard />
                        <span>Dashboard</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/ai-search')} tooltip="AI Search">
                    <Link href="/ai-search">
                        <Search />
                        <span>AI Search</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/thematic-analysis')} tooltip="Thematic Analysis">
                    <Link href="/thematic-analysis">
                        <BrainCircuit />
                        <span>Thematic Analysis</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/categorize')} tooltip="AI Categorizer">
                    <Link href="/categorize">
                        <BookCopy />
                        <span>AI Categorizer</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            {user && (
                 <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={isActive('/favorites')} tooltip="My Favorites">
                        <Link href="/favorites">
                            <Star />
                            <span>My Favorites</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            {/* Can add elements to the footer here */}
        </SidebarFooter>
    </>
  );
}
