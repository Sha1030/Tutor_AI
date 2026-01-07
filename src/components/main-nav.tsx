'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navLinks, settingsLink } from '@/lib/nav-links';
import type { UserRole } from '@/lib/types';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from '@/components/ui/sidebar';

// In a real app, you'd get this from your auth context
const mockUserRole: UserRole = 'student';

export function MainNav() {
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    return pathname === href;
  };

  const visibleLinks = navLinks.filter(link => link.roles.includes(mockUserRole));

  return (
    <div className="flex flex-1 flex-col justify-between">
      <SidebarMenu>
        {visibleLinks.map(link => (
          <SidebarMenuItem key={link.href}>
             <Link href={link.href} passHref>
                <SidebarMenuButton
                as="a"
                isActive={isLinkActive(link.href)}
                tooltip={link.label}
                href={link.href}
                >
                <div>
                    <link.icon />
                    <span>{link.label}</span>
                    {link.badge && <SidebarMenuBadge>{link.badge}</SidebarMenuBadge>}
                </div>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      
      <SidebarMenu>
        <SidebarMenuItem>
           <Link href={settingsLink.href} passHref>
                <SidebarMenuButton
                    as="a"
                    isActive={isLinkActive(settingsLink.href)}
                    tooltip={settingsLink.label}
                    href={settingsLink.href}
                >
                    <div>
                    <settingsLink.icon />
                    <span>{settingsLink.label}</span>
                    </div>
                </SidebarMenuButton>
            </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
