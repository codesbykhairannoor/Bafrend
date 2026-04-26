"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Radar as RadarIcon, 
  LayoutDashboard, 
  MessageSquare, 
  Trophy, 
  Settings, 
  LogOut,
  Zap,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Radar", icon: RadarIcon, href: "/dashboard" },
  { name: "My Forge", icon: Trophy, href: "/dashboard/profile" },
  { name: "My Quests", icon: LayoutDashboard, href: "/dashboard/quests" },
  { name: "Cohorts", icon: Users, href: "/dashboard/cohorts" },
  { name: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-white/5 flex flex-col items-center md:items-stretch py-8 px-4">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="bg-primary p-2 rounded-xl">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="hidden md:block text-xl font-heading font-bold tracking-tight">
            Collab<span className="text-primary">Skill</span>
          </span>
        </div>

        <nav className="flex-1 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-200 group",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-primary")} />
                <span className="hidden md:block font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 pt-8 border-t border-white/5">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-3 rounded-2xl text-muted-foreground hover:bg-white/5 hover:text-white transition-all"
          >
            <Settings className="w-5 h-5" />
            <span className="hidden md:block font-medium text-sm">Settings</span>
          </Link>
          <button
            className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:block font-medium text-sm text-left">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.05),transparent_50%)]">
        <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 flex-shrink-0">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">User Name</p>
              <p className="text-xs text-muted-foreground">Expert Mentor</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30" />
          </div>
        </header>

        <div className="flex-1 p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
