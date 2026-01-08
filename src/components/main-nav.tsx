'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, settingsLink } from '@/lib/nav-links';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from '@/components/ui/sidebar';
import { useUserRole } from '@/hooks/use-user-role';

export function MainNav() {
  const pathname = usePathname();
  const { role } = useUserRole();

  const isLinkActive = (href: string) => {
    return pathname === href;
  };

  const visibleLinks = navLinks.filter(link => link.roles.includes(role || 'student'));

  return (
    <div className="flex flex-1 flex-col justify-between">
      <SidebarMenu>
        {visibleLinks.map(link => (
          <SidebarMenuItem key={link.href}>
            <Link href={link.href}>
              <SidebarMenuButton
                isActive={isLinkActive(link.href)}
                tooltip={link.label}
              >
                <link.icon />
                <span>{link.label}</span>
                {link.badge && <SidebarMenuBadge>{link.badge}</SidebarMenuBadge>}
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      
      <SidebarMenu>
        <SidebarMenuItem>
          <Link href={settingsLink.href}>
            <SidebarMenuButton
              isActive={isLinkActive(settingsLink.href)}
              tooltip={settingsLink.label}
            >
              <settingsLink.icon />
              <span>{settingsLink.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
