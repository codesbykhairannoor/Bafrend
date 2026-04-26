"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, ChevronDown, Rocket, BookOpen, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass-navbar py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Collab<span className="text-primary">Skill</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none">
              Platform <ChevronDown className="w-4 h-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white dark:bg-slate-900 border-border rounded-xl p-2 mt-2 shadow-xl min-w-[200px]">
              <Link href="/cara-kerja">
                <DropdownMenuItem className="rounded-lg focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer gap-2 py-2">
                  <Rocket className="w-4 h-4 text-primary" /> 
                  <span>Cara Kerja</span>
                </DropdownMenuItem>
              </Link>
              <Link href="/skill-directory">
                <DropdownMenuItem className="rounded-lg focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer gap-2 py-2 mt-1">
                  <BookOpen className="w-4 h-4 text-primary" /> 
                  <span>Direktori Skill</span>
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/cohorts" className="hover:text-primary transition-colors">Komunitas</Link>
          <Link href="/badges" className="hover:text-primary transition-colors">Lencana</Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">Harga</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex font-semibold text-slate-600 hover:text-primary">
            Masuk
          </Button>
          <Button className="rounded-full px-6 font-semibold bg-primary text-white hover:opacity-90 transition-all shadow-md">
            Mulai Sekarang
          </Button>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
