"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  Cpu, 
  Users, 
  Award, 
  ChevronRight,
  Target,
  Sparkles,
  ArrowRight
} from "lucide-react";

const STEPS = [
  {
    title: "Bangun Identitas",
    description: "AI memetakan keahlian dan minatmu untuk mencari partner paling kompatibel.",
    icon: <UserPlus className="w-10 h-10" />,
    color: "bg-blue-600",
  },
  {
    title: "Semantic Matching",
    description: "Algoritma kami mencari partner yang memiliki kepingan puzzle skill yang kamu butuhkan.",
    icon: <Cpu className="w-10 h-10" />,
    color: "bg-indigo-600",
  },
  {
    title: "Aksi Nyata",
    description: "Kerjakan projek 4 minggu dengan dukungan roadmap yang disusun khusus oleh AI.",
    icon: <Users className="w-10 h-10" />,
    color: "bg-blue-800",
  },
  {
    title: "Proof of Work",
    description: "Selesaikan misi dan dapatkan lencana yang tervalidasi untuk portofolio kerjamu.",
    icon: <Award className="w-10 h-10" />,
    color: "bg-slate-900",
  },
];

export default function CaraKerjaPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      {/* UNIQUE CARA KERJA HERO */}
      <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-64 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.05),transparent_70%)] -z-10"></div>
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-black/[0.03] text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-10">
                <Target className="w-3 h-3" /> Metodologi CollabSkill
             </div>
             <h1 className="text-6xl md:text-8xl font-[900] tracking-tight leading-[0.95] mb-12">Belajar Lewat <br /><span className="text-primary italic">Aksi Nyata.</span></h1>
             <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xl mb-12">
               Kami memecah hambatan antara teori dan industri dengan alur kerja terstruktur yang dirancang untuk membangun portofolio tim secara instan.
             </p>
             <div className="flex gap-4">
                <Button size="lg" className="rounded-2xl px-10 py-8 font-black text-lg bg-primary text-white shadow-xl hover:scale-105 transition-all">Mulai Sekarang</Button>
                <div className="flex -space-x-4 pt-2">
                   {[1,2,3,4].map(i => <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-100 shadow-sm"></div>)}
                </div>
             </div>
          </motion.div>

          <div className="relative">
             <div className="bg-slate-50 p-12 rounded-[4rem] border border-black/[0.03] shadow-3xl rotate-3 relative overflow-hidden group">
                <div className="flex items-center gap-6 mb-12">
                   <div className="w-16 h-16 rounded-2xl bg-white shadow-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <Sparkles className="w-8 h-8" />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Live Milestone</p>
                      <h3 className="text-2xl font-black">Project Dashboard 2.0</h3>
                   </div>
                </div>
                <div className="space-y-6">
                   {[
                     { l: "Phase 1: Discovery", c: "bg-primary w-full" },
                     { l: "Phase 2: Architecture", c: "bg-primary w-3/4" },
                     { l: "Phase 3: Development", c: "bg-slate-200 w-1/2" }
                   ].map((p, i) => (
                     <div key={i} className="bg-white p-5 rounded-2xl border border-black/5 flex items-center gap-6">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                           <ChevronRight className="w-3 h-3 text-white" />
                        </div>
                        <div className="flex-1 space-y-2">
                           <p className="text-xs font-bold text-slate-400">{p.l}</p>
                           <div className={`h-2 rounded-full ${p.c}`}></div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* UNIQUE VERTICAL PROCESS SECTION */}
      <section className="section-padding bg-slate-50/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-32">
             <h2 className="text-5xl md:text-7xl font-[900] mb-8">Empat Langkah <br /> Menuju <span className="text-primary underline decoration-8 decoration-primary/10">Keunggulan.</span></h2>
             <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">Proses kami dirancang untuk menghilangkan kebingungan dan fokus pada hasil akhir yang nyata.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
             {STEPS.map((step, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1, duration: 0.8 }}
                 viewport={{ once: true }}
                 className="relative group text-center lg:text-left"
               >
                 <div className={`${step.color} w-24 h-24 rounded-[2.5rem] flex items-center justify-center text-white mb-10 shadow-2xl mx-auto lg:mx-0 group-hover:scale-110 transition-transform duration-500`}>
                    {step.icon}
                 </div>
                 <p className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6">Phase 0{i+1}</p>
                 <h3 className="text-2xl font-black mb-6">{step.title}</h3>
                 <p className="text-slate-500 font-medium leading-relaxed">{step.description}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* FINAL UNIQUE CALL FOR PROCESS PAGE */}
      <section className="py-40">
        <div className="container mx-auto px-6">
           <div className="max-w-6xl mx-auto bg-slate-900 rounded-[5rem] p-20 md:p-32 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.1),transparent)]"></div>
              <h2 className="text-white text-5xl md:text-7xl font-[900] mb-12">Siap untuk Beraksi?</h2>
              <p className="text-slate-400 text-xl font-medium mb-16 max-w-3xl mx-auto leading-relaxed italic">
                 "Jangan tunggu kesempatan datang, buatlah kesempatanmu melalui kolaborasi nyata."
              </p>
              <Button size="lg" className="rounded-3xl px-16 py-10 text-2xl font-black bg-primary text-white shadow-2xl hover:scale-105 transition-all group">
                 Mulai Barter Pertama <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </Button>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
