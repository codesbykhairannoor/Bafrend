"use client";

import { motion } from "framer-motion";
import { Search, ChevronRight, Globe, Code, Palette, BarChart } from "lucide-react";
import { PremiumBadge } from "./Sections";

const CATEGORIES = [
  { name: "Programming", count: "1,200+ Talenta", icon: <Code />, color: "text-blue-600", bg: "bg-blue-50" },
  { name: "Design", count: "850+ Talenta", icon: <Palette />, color: "text-indigo-600", bg: "bg-indigo-50" },
  { name: "Marketing", count: "600+ Talenta", icon: <Globe />, color: "text-cyan-600", bg: "bg-cyan-50" },
  { name: "Data Science", count: "450+ Talenta", icon: <BarChart />, color: "text-blue-800", bg: "bg-blue-100/50" },
];

export function SkillDirectory() {
  return (
    <section id="directory" className="section-padding bg-slate-50/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-32 gap-12">
          <div className="max-w-3xl">
            <PremiumBadge text="EKOSISTEM TALENTA" />
            <h2 className="mb-8">Jelajahi Peluang Kolaborasi <br /><span className="text-gradient">Tanpa Batas.</span></h2>
            <p className="text-xl text-slate-500 font-medium">
              Cari partner berdasarkan teknologi atau hasil akhir projek yang kamu targetkan.
            </p>
          </div>
          <button className="flex items-center gap-4 text-sm font-black uppercase tracking-[0.2em] text-primary hover:gap-6 transition-all">
             Lihat Semua Kategori <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="premium-card p-12 flex flex-col bg-white"
            >
              <div className={`${cat.bg} ${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-sm`}>
                {cat.icon}
              </div>
              <h3 className="mb-4 text-2xl font-extrabold">{cat.name}</h3>
              <p className="text-sm font-bold text-slate-400 mb-10 uppercase tracking-widest">{cat.count}</p>
              <button className="mt-auto flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-primary group">
                  Eksplorasi <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
