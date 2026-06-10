"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User, FolderKanban, Server, Gamepad2, Music, Building2,
  Monitor, Lightbulb, Terminal, Rocket, Mail, LayoutDashboard,
  ChevronLeft, Menu, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  User, FolderKanban, Server, Gamepad2, Music, Building2,
  Monitor, Lightbulb, Terminal, Rocket, Mail, LayoutDashboard,
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Sobre Mim", href: "/sobre", icon: "User" },
  { label: "Projetos", href: "/projetos", icon: "FolderKanban" },
  { label: "Servidores", href: "/servidores", icon: "Server" },
  { label: "Games", href: "/games", icon: "Gamepad2" },
  { label: "Música", href: "/musica", icon: "Music" },
  { label: "Templaty", href: "/templaty", icon: "Building2" },
  { label: "Equipamentos", href: "/equipamentos", icon: "Monitor" },
  { label: "Ideias", href: "/ideias", icon: "Lightbulb" },
  { label: "CyberDesk", href: "/cyberdesk", icon: "Terminal" },
  { label: "Futuro", href: "/futuro", icon: "Rocket" },
  { label: "Contato", href: "/contato", icon: "Mail" },
];

function SidebarContent({ collapsed, pathname }: { collapsed: boolean; pathname: string }) {
  return (
    <nav className="flex flex-col gap-1 px-3 py-2">
      {navItems.map((item) => {
        const Icon = iconMap[item.icon];
        const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-accent/10 text-accent-light border border-accent/20"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
            )}
          >
            {Icon && <Icon className={cn("w-[18px] h-[18px] shrink-0", isActive && "text-accent-light")} />}
            {!collapsed && <span className="truncate">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 p-2.5 rounded-xl glass md:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="w-5 h-5 text-text-primary" />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-[260px] z-50 bg-surface border-r border-border md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <Link href="/" className="font-[family-name:var(--font-display)] font-bold text-lg gradient-text">
                  Universo Arthur
                </Link>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-surface-hover">
                  <X className="w-5 h-5 text-text-secondary" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-2" onClick={() => setMobileOpen(false)}>
                <SidebarContent collapsed={false} pathname={pathname} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col h-dvh sticky top-0 border-r border-border bg-surface transition-all duration-300",
          collapsed ? "w-[68px]" : "w-[240px]"
        )}
      >
        {/* Header */}
        <div className={cn("flex items-center px-4 py-5 border-b border-border", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <Link href="/" className="font-[family-name:var(--font-display)] font-bold text-base gradient-text">
              Universo Arthur
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
            aria-label={collapsed ? "Expandir sidebar" : "Recolher sidebar"}
          >
            <ChevronLeft
              className={cn("w-4 h-4 text-text-secondary transition-transform duration-300", collapsed && "rotate-180")}
            />
          </button>
        </div>

        {/* Nav */}
        <div className="flex-1 overflow-y-auto py-2">
          <SidebarContent collapsed={collapsed} pathname={pathname} />
        </div>

        {/* Footer */}
        <div className={cn("px-4 py-3 border-t border-border", collapsed && "px-2")}>
          {!collapsed && (
            <p className="text-xs text-text-muted text-center">
              © {new Date().getFullYear()} Arthur Ardelino
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
