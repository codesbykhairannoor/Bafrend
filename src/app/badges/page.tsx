"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Award, ShieldCheck, Sparkles, Trophy } from "lucide-react";

export default function BadgesPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      {/* UNIQUE BADGES HERO */}
      <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-64 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.03),transparent_70%)] -z-10"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] mb-12">
                <Award className="w-3 h-3" /> Lencana Verifikasi
             </div>
             <h1 className="text-6xl md:text-9xl font-[900] tracking-tight leading-[0.9] mb-12">Bukti Nyata <br /><span className="text-primary italic">Keahlianmu.</span></h1>
             <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
               Ubah hasil kolaborasimu menjadi aset digital yang diakui oleh industri dan partner rekrutmen kami.
             </p>
          </motion.div>
        </div>
      </section>

      {/* UNIQUE BADGE GRID LOOK */}
      <section className="section-padding bg-slate-50/50">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { name: "Master Collaborator", icon: <Trophy className="w-12 h-12" />, color: "bg-yellow-500" },
                { name: "Problem Solver", icon: <ShieldCheck className="w-12 h-12" />, color: "bg-blue-600" },
                { name: "AI Explorer", icon: <Sparkles className="w-12 h-12" />, color: "bg-indigo-600" }
              ].map((badge, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-16 rounded-[4rem] border border-black/[0.03] shadow-2xl text-center group"
                >
                   <div className={`${badge.color} w-24 h-24 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-3xl shadow-slate-200 group-hover:rotate-12 transition-transform`}>
                      {badge.icon}
                   </div>
                   <h3 className="text-2xl font-black mb-4">{badge.name}</h3>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Verified Badge</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
