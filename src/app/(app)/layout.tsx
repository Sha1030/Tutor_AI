import { GraduationCap } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import { MainNav } from '@/components/main-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="border-b border-sidebar-border">
            <div className="flex items-center gap-2 p-2">
                <GraduationCap className="size-8 text-primary" />
                <span className="font-headline text-xl font-semibold">TutorAI</span>
            </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <MainNav />
        </SidebarContent>
        <SidebarFooter>
          {/* Footer content can go here */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <SidebarTrigger />
            <GraduationCap className="size-6 text-primary" />
            <span className="font-headline text-lg font-semibold">TutorAI</span>
          </div>
          <div className="flex-1">
            {/* Can add a global search here */}
          </div>
          <UserNav />
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
