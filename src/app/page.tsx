"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Zap, 
  Sparkles, 
  Users, 
  Target, 
  ShieldCheck, 
  Rocket, 
  BrainCircuit,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

/* --- UNIQUE HOME PAGE COMPONENTS --- */

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
);

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#fbfcfe] selection:bg-primary/10 selection:text-primary">
      <Navbar />

      {/* 1. UNIQUE HERO SECTION */}
      <section className="relative pt-32 pb-40 md:pt-48 md:pb-64 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.08),transparent_70%)] -z-10"></div>
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05),transparent_60%)] -z-10 animate-pulse"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.03] shadow-sm mb-10">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                Revolutionizing Peer Learning in Indonesia
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-[900] tracking-tight leading-[0.95] text-slate-900 mb-10">
              Tukar Keahlian, <br />
              <span className="text-primary italic">Bangun Legacy.</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-16 font-medium leading-relaxed italic">
              "Satu jam kolaborasi nyata bernilai lebih dari seribu jam menonton tutorial sendirian."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="rounded-2xl px-12 py-10 text-xl font-black bg-primary text-white shadow-[0_20px_50px_-10px_rgba(37,99,235,0.4)] hover:scale-105 transition-all group">
                Mulai Barter Skill <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost" className="rounded-2xl px-12 py-10 text-xl font-bold border border-black/5 hover:bg-white shadow-sm transition-all">
                Jelajahi Projek
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative Floaties */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-48 left-[5%] w-48 h-48 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white/50 shadow-2xl hidden xl:block p-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
            <Zap className="w-6 h-6" />
          </div>
          <div className="space-y-3">
             <div className="h-2 w-full bg-slate-200 rounded-full"></div>
             <div className="h-2 w-3/4 bg-slate-100 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* 2. STATS SECTION (INLINED & UNIQUE) */}
      <section className="py-24 border-y border-black/[0.03] bg-white/50 backdrop-blur-sm relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { val: "10k+", lab: "Talenta Aktif", icon: <Users className="w-4 h-4" /> },
              { val: "2,500+", lab: "Projek Selesai", icon: <Rocket className="w-4 h-4" /> },
              { val: "98%", lab: "Kepuasan User", icon: <Sparkles className="w-4 h-4" /> },
              { val: "50+", lab: "Partner Industri", icon: <ShieldCheck className="w-4 h-4" /> }
            ].map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="inline-flex items-center gap-2 mb-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity">
                    {stat.icon}
                  </div>
                  <p className="text-5xl md:text-6xl font-[900] text-slate-900 tracking-tighter mb-2">{stat.val}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{stat.lab}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM SECTION (UNIQUE LAYOUT) */}
      <section className="section-padding bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
             <FadeIn>
                <div className="max-w-xl">
                   <p className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-8">Urgensi Kolaborasi</p>
                   <h2 className="text-5xl md:text-7xl font-[900] leading-[0.95] mb-12">Berhenti Belajar dalam <br /><span className="text-red-500 underline decoration-8 decoration-red-500/10">Isolasi.</span></h2>
                   <div className="space-y-12">
                      {[
                        { title: "Silo Learning", desc: "Dunia nyata adalah tim. Belajar sendirian adalah jebakan karir yang fatal." },
                        { title: "No Portfolio", desc: "Sertifikat pasif tidak bernilai tanpa bukti kolaborasi lintas disiplin." },
                        { title: "Lost Direction", desc: "Tanpa partner, 85% projek belajar berhenti sebelum mencapai MVP." }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-8 group">
                          <div className="text-4xl font-[900] text-slate-100 group-hover:text-primary transition-colors duration-500 italic">0{i+1}</div>
                          <div>
                            <h4 className="text-2xl font-black mb-3 text-slate-900">{item.title}</h4>
                            <p className="text-slate-500 font-medium text-lg leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
             </FadeIn>
             
             <div className="relative">
                <div className="absolute -inset-10 bg-primary/5 blur-[100px] -z-10"></div>
                <div className="bg-slate-950 p-16 rounded-[4rem] border border-white/5 shadow-3xl rotate-2 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px]"></div>
                   <BrainCircuit className="w-24 h-24 text-primary mb-10 opacity-60 group-hover:scale-110 transition-transform duration-700" />
                   <p className="text-3xl font-black italic text-white/90 leading-tight mb-12">
                     "Teori tanpa praktek hanya akan menjadi tumpukan sertifikat yang tak bernyawa."
                   </p>
                   <div className="h-px w-20 bg-primary mb-6"></div>
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">The Modern Developer's Guide 2024</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURE GRID (UNIQUE HOME STYLE) */}
      <section className="section-padding bg-slate-50/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-32">
             <FadeIn>
                <h2 className="mb-8">Teknologi yang Mempercepat <br /> Pertumbuhanmu.</h2>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">Kami membangun infrastruktur kolaborasi yang paling komprehensif bagi talenta digital.</p>
             </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Semantic Matchmaker", icon: <Zap />, desc: "Azure AI Search mencocokkan Anda dengan partner paling kompatibel berdasarkan visi projek." },
              { title: "AI Micro-Syllabus", icon: <Rocket />, desc: "Setiap match mendapatkan roadmap 4 minggu terukur untuk memastikan projek selesai." },
              { title: "Verified Badges", icon: <ShieldCheck />, desc: "Ubah hasil kolaborasimu menjadi bukti nyata yang diakui industri dan partner kami." }
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-12 rounded-[3rem] border border-black/[0.03] shadow-xl hover:shadow-2xl transition-all duration-500 group h-full">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all">
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-6">{f.title}</h3>
                  <p className="text-slate-500 font-medium text-lg leading-relaxed">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA (IMPACTFUL HOME DESIGN) */}
      <section className="section-padding">
        <div className="container mx-auto px-6">
           <div className="bg-primary p-20 md:p-32 rounded-[5rem] text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3"></div>
              <FadeIn>
                 <h2 className="text-white text-5xl md:text-8xl font-[900] mb-12 tracking-tighter leading-none">Cetak Legacy-mu <br /> Sekarang.</h2>
                 <p className="text-white/80 text-2xl font-medium mb-16 max-w-3xl mx-auto italic">"Satu kolaborasi berkualitas bernilai lebih dari seribu tutorial."</p>
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                    <Button size="lg" variant="secondary" className="rounded-3xl px-16 py-12 text-2xl font-black shadow-2xl hover:scale-105 transition-all">Join the Squad</Button>
                    <Button size="lg" variant="outline" className="rounded-3xl px-16 py-12 text-2xl font-bold border-white/20 text-white hover:bg-white/10">Konsultasi Gratis</Button>
                 </div>
              </FadeIn>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
