import {
  LayoutGrid,
  BarChart3,
  BookOpen,
  FlaskConical,
  Lightbulb,
  FileText,
  Network,
  Settings,
  Users,
} from "lucide-react";
import type { NavLink } from "./types";

export const navLinks: NavLink[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutGrid,
    roles: ["student", "instructor", "admin"],
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: BarChart3,
    roles: ["instructor", "admin"],
  },
  {
    href: "/users",
    label: "User Management",
    icon: Users,
    roles: ["admin"],
  },
  {
    href: "/content",
    label: "Content",
    icon: BookOpen,
    roles: ["admin"],
  },
  {
    href: "/performance",
    label: "Performance",
    icon: FlaskConical,
    roles: ["student"],
  },
  {
    href: "/recommendations",
    label: "Recommendations",
    icon: Lightbulb,
    roles: ["student"],
    badge: 3,
  },
  {
    href: "/assessments/1",
    label: "Assessments",
    icon: FileText,
    roles: ["student"],
  },
  {
    href: "/paths",
    label: "Learning Paths",
    icon: Network,
    roles: ["admin"],
  },
];

export const settingsLink: NavLink = {
  href: "/settings",
  label: "Settings",
  icon: Settings,
  roles: ["student", "instructor", "admin"],
};
