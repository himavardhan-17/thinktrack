'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  BookOpenText,
  BrainCircuit,
  HelpCircle,
  LayoutDashboard,
  Route,
  Target,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-sidebar-border">
      <SidebarHeader>
        <div className="flex h-12 items-center gap-2 px-2">
          <Route className="text-primary" size={24} />
          <span className="text-lg font-semibold">ThinkTrack</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              href="/dashboard"
              isActive={pathname.startsWith('/dashboard')}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              href="/exam-questions"
              isActive={pathname.startsWith('/exam-questions')}
              tooltip="Exam Questions"
            >
              <Link href="/exam-questions">
                <HelpCircle />
                <span>Exam Questions</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              href="/resources"
              isActive={pathname.startsWith('/resources')}
              tooltip="Career Path"
            >
              <Link href="/resources">
                <BookOpenText />
                <span>Career Path</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              href="/knowledge-assessment"
              isActive={pathname.startsWith('/knowledge-assessment')}
              tooltip="Knowledge Assessment"
            >
              <Link href="/knowledge-assessment">
                <BrainCircuit />
                <span>Knowledge Assessment</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              href="/skill-assessment"
              isActive={pathname.startsWith('/skill-assessment')}
              tooltip="Skill Assessment"
            >
              <Link href="/skill-assessment">
                <Target />
                <span>Skill Assessment</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        {/* Can add footer items here if needed */}
      </SidebarFooter>
    </Sidebar>
  );
}
