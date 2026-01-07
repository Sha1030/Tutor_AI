import type { LucideIcon } from "lucide-react";

export type UserRole = "student" | "instructor" | "admin";

export interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: UserRole[];
  badge?: number;
}
