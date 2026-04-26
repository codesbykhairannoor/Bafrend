"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Users, Sparkles, Zap, ArrowRight, ChevronRight } from "lucide-react";

export default function CohortsPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      {/* UNIQUE COHORTS HERO */}
      <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-64 overflow-hidden">
        <div className="glow-subtle top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[120px]"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100/50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-12">
                <Users className="w-3 h-3" /> Pasukan CollabSkill
             </div>
             <h1 className="text-6xl md:text-9xl font-[900] tracking-tight leading-[0.9] mb-12">Bergabung dengan <br /><span className="text-primary italic">Squad Terbaik.</span></h1>
             <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
               Jangan berjuang sendirian. Bergabunglah dengan grup belajar intensif (Pasukan) yang dikelola oleh AI Scrum Master.
             </p>
          </motion.div>
        </div>
      </section>

      {/* UNIQUE COHORTS LIST LOOK */}
      <section className="section-padding bg-slate-50/50">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { name: "Frontend Elite", members: "12/15", status: "Active" },
                { name: "UI/UX Masterclass", members: "8/10", status: "Starting Soon" },
                { name: "AI Explorers", members: "5/12", status: "Forming" }
              ].map((squad, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white p-12 rounded-[3.5rem] border border-black/[0.03] shadow-xl hover:shadow-2xl transition-all group"
                >
                   <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all">
                      <Zap className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-black mb-4">{squad.name}</h3>
                   <div className="flex items-center justify-between mt-12">
                      <p className="text-sm font-bold text-slate-400">{squad.members} Anggota</p>
                      <span className="px-4 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest">{squad.status}</span>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
