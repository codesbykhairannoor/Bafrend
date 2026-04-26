"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Talent",
    price: "Gratis",
    description: "Cocok untuk yang baru mulai barter skill.",
    features: ["Standard AI Matchmaking", "1 Sesi Barter Aktif", "Public Profile", "Badge Explorer"],
    button: "Mulai Sekarang",
    highlight: false,
  },
  {
    name: "Pro Talent",
    price: "Rp 49k",
    period: "/bulan",
    description: "Untuk akselerasi karir dan portofolio.",
    features: ["Unlimited AI Matchmaking", "Unlimited Active Quests", "AI Syllabus Generator", "Priority Matching", "Expert Dashboard"],
    button: "Berlangganan Pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Untuk HRD & Perusahaan yang mencari talenta.",
    features: ["Recruitment Dashboard", "Proof of Collaboration Access", "Verified Peer-Review Data", "Custom Skill Pipeline"],
    button: "Hubungi Kami",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Pilih Jalur Akselerasimu</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Gratis untuk semua talenta. Opsi premium untuk fitur AI yang lebih cerdas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-[3rem] border flex flex-col h-full transition-all duration-300 ${
                plan.highlight 
                  ? "bg-primary/5 border-primary/50 shadow-2xl shadow-primary/20 scale-105 z-10" 
                  : "bg-white/5 border-white/10 hover:border-white/20"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                  Paling Populer
                </div>
              )}
              
              <div className="mb-8 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm">
                    <div className={`p-1 rounded-full ${plan.highlight ? "bg-primary/20 text-primary" : "bg-white/10 text-white"}`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.highlight ? "default" : "outline"} 
                className={`w-full rounded-full py-6 font-bold text-base ${plan.highlight ? "shadow-lg shadow-primary/30" : ""}`}
              >
                {plan.button}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center glass p-12 rounded-[3rem] border-white/5">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-primary/10 p-4 rounded-2xl">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">Value Proposition untuk Perusahaan</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Rekrut kandidat yang telah terbukti mampu berkolaborasi lintas disiplin, berdasarkan data Proof of Collaboration dan Peer-Review nyata. Bukan sekadar resume, tapi rekam jejak kerja tim yang tervalidasi AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
