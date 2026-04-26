"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Check, Plus, ArrowRight, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  { 
    name: "Talent", 
    price: "Gratis", 
    desc: "Untuk talenta yang ingin mulai membangun portofolio.",
    features: ["1 Active Matchmaking", "Community Access", "Public Portfolio", "Basic AI Chat"],
    highlight: false
  },
  { 
    name: "Pro Talent", 
    price: "Rp 49k", 
    desc: "Akselerasi penuh dengan dukungan AI syllabus generator.",
    features: ["Unlimited Matches", "AI Syllabus Generator", "Priority AI Search", "Expert Badge", "Early Access"],
    highlight: true,
    priceLabel: "/bulan"
  },
  { 
    name: "Enterprise", 
    price: "Custom", 
    desc: "Solusi rekrutmen berbasis data kolaborasi nyata.",
    features: ["Recruitment Dashboard", "Team Performance Data", "Custom Pipeline", "Dedicated Support"],
    highlight: false
  }
];

export default function PricingPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      {/* UNIQUE PRICING HERO */}
      <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-64 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.03),transparent_70%)] -z-10"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-black/[0.03] text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-12">
                <ShieldCheck className="w-3 h-3" /> Investasi Karir
             </div>
             <h1 className="text-6xl md:text-8xl font-[900] tracking-tight leading-[0.95] mb-12">Pilih Jalur <br /><span className="text-primary italic">Akselerasimu.</span></h1>
             <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
               Kami percaya kolaborasi dasar harus gratis. Opsi Pro hadir bagi mereka yang ingin hasil lebih cepat dan terukur.
             </p>
          </motion.div>
        </div>
      </section>

      {/* UNIQUE PRICING GRID */}
      <section className="pb-40 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLANS.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className={cn(
                  "p-12 rounded-[4rem] border transition-all duration-500 flex flex-col group relative",
                  plan.highlight 
                    ? "bg-white border-primary shadow-3xl scale-105 z-10" 
                    : "bg-white border-black/[0.03] shadow-xl hover:shadow-2xl"
                )}
              >
                {plan.highlight && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                    Most Recommended
                  </div>
                )}
                
                <div className="mb-12">
                  <h3 className="text-2xl font-black mb-4 text-slate-900">{plan.name}</h3>
                  <p className="text-sm font-medium text-slate-400 mb-8">{plan.desc}</p>
                  <p className="text-5xl font-[900] text-slate-900 tracking-tighter">
                    {plan.price}
                    {plan.priceLabel && <span className="text-sm font-bold text-slate-300 ml-1">{plan.priceLabel}</span>}
                  </p>
                </div>

                <div className="space-y-6 mb-16 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-sm font-bold text-slate-500">
                      <Check className="w-5 h-5 text-primary" />
                      {f}
                    </div>
                  ))}
                </div>

                <Button size="lg" className={cn(
                  "rounded-3xl py-8 text-xl font-black transition-all",
                  plan.highlight ? "bg-primary text-white shadow-xl hover:scale-105" : "bg-slate-50 text-slate-900 hover:bg-slate-100"
                )}>
                  {plan.highlight ? "Dapatkan Pro" : "Mulai Gratis"}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUE FAQ SECTION FOR PRICING */}
      <section className="section-padding bg-slate-50/50">
        <div className="container mx-auto px-6 max-w-4xl">
           <div className="text-center mb-24">
              <h2 className="text-5xl font-[900] mb-8">Pertanyaan Umum.</h2>
           </div>
           <div className="space-y-6">
              {[
                { q: "Mengapa ada paket berbayar?", a: "Paket Pro mendanai infrastruktur AI kami agar fitur matchmaking dasar tetap bisa dinikmati secara gratis oleh semua orang." },
                { q: "Apakah bisa refund?", a: "Kami menyediakan jaminan kepuasan 14 hari. Jika Anda tidak mendapatkan partner dalam periode tersebut, Anda bisa meminta pengembalian dana penuh." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 rounded-[3rem] border border-black/[0.03] hover:border-primary/20 transition-all cursor-pointer group">
                  <div className="flex items-center justify-between">
                     <h4 className="text-2xl font-black text-slate-900">{item.q}</h4>
                     <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <Plus className="w-5 h-5" />
                     </div>
                  </div>
                  <p className="mt-8 text-slate-500 font-medium text-lg leading-relaxed hidden group-hover:block animate-in fade-in slide-in-from-top-1">
                    {item.a}
                  </p>
                </div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
