"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  ChevronRight, 
  Code, 
  Palette, 
  Globe, 
  BarChart, 
  ArrowUpRight,
  Sparkles,
  Zap
} from "lucide-react";

const CATEGORIES = [
  { name: "Programming", count: "1,200+ Talenta", icon: <Code />, color: "text-blue-600", bg: "bg-blue-50" },
  { name: "Design", count: "850+ Talenta", icon: <Palette />, color: "text-indigo-600", bg: "bg-indigo-50" },
  { name: "Marketing", count: "600+ Talenta", icon: <Globe />, color: "text-cyan-600", bg: "bg-cyan-50" },
  { name: "Data Science", count: "450+ Talenta", icon: <BarChart />, color: "text-blue-800", bg: "bg-blue-100/50" },
];

export default function SkillDirectoryPage() {
  return (
    <main className="relative min-h-screen bg-[#fbfcfe]">
      <Navbar />

      {/* UNIQUE DIRECTORY HERO */}
      <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-64 overflow-hidden">
        <div className="glow-subtle top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary/5 blur-[120px]"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.03] shadow-sm mb-12">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">The Largest Peer-to-Peer Repository</span>
             </div>
             <h1 className="text-6xl md:text-9xl font-[900] tracking-tight leading-[0.9] mb-16">Eksplorasi <br /><span className="text-primary italic">Talenta Terbaik.</span></h1>
             
             <div className="max-w-3xl mx-auto relative group">
                <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-8 h-8 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity" />
                <input 
                  type="text" 
                  placeholder="Cari partner untuk membangun 'SaaS Dashboard'..." 
                  className="w-full bg-white border border-black/[0.05] rounded-[2.5rem] py-10 pl-20 pr-12 shadow-2xl focus:outline-none focus:ring-8 focus:ring-primary/5 transition-all text-xl font-bold placeholder:text-slate-300"
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 bg-primary text-white p-4 rounded-2xl shadow-xl hover:scale-105 transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </button>
             </div>

             <div className="flex flex-wrap justify-center gap-4 mt-12">
                {["React", "Figma AI", "Prompt Engineering", "Fullstack", "Copywriting"].map(tag => (
                  <span key={tag} className="px-6 py-2 rounded-full bg-white border border-black/5 text-sm font-bold text-slate-400 hover:text-primary hover:border-primary transition-all cursor-pointer shadow-sm">
                    {tag}
                  </span>
                ))}
             </div>
          </motion.div>
        </div>
      </section>

      {/* UNIQUE CATEGORY GRID */}
      <section className="section-padding bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-32 gap-12">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-7xl font-[900] leading-none mb-8">Pilih Jalur <br /> Kolaborasimu.</h2>
              <p className="text-xl text-slate-500 font-medium">Kami membagi talenta ke dalam spesialisasi yang saling melengkapi satu sama lain.</p>
            </div>
            <div className="flex items-center gap-8">
               <div className="text-right">
                  <p className="text-3xl font-[900] text-slate-900">24+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Kategori</p>
               </div>
               <div className="h-12 w-px bg-slate-100"></div>
               <button className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-primary group">
                  Lihat Semua <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -15 }}
                className="bg-white p-12 rounded-[3.5rem] border border-black/[0.03] shadow-xl hover:shadow-2xl transition-all duration-500 group flex flex-col h-full"
              >
                <div className={`${cat.bg} ${cat.color} w-20 h-20 rounded-[2rem] flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-black mb-4">{cat.name}</h3>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-12">{cat.count}</p>
                <button className="mt-auto flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-primary opacity-40 group-hover:opacity-100 transition-all">
                  Eksplorasi <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL SEARCH CTA */}
      <section className="section-padding">
        <div className="container mx-auto px-6">
           <div className="bg-slate-50 p-20 md:p-32 rounded-[5rem] border border-black/[0.03] text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px]"></div>
              <Zap className="w-20 h-20 text-primary mb-12 mx-auto animate-pulse" />
              <h2 className="text-4xl md:text-6xl font-[900] mb-8">Tidak Menemukan yang Kamu Cari?</h2>
              <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-16">
                Algoritma AI kami dapat mencarikan partner di luar direktori utama berdasarkan deskripsi projekmu.
              </p>
              <Button size="lg" className="rounded-3xl px-12 py-8 text-xl font-black bg-primary text-white shadow-xl hover:scale-105 transition-all">Hubungi AI Scout</Button>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
