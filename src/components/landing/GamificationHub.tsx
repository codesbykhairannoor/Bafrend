"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Zap, Users, GraduationCap } from "lucide-react";

const BADGES = [
  {
    title: "Dicoding Elite",
    description: "Lulusan kelas Expert Dicoding Academy.",
    icon: GraduationCap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
    tier: "Tier 1",
  },
  {
    title: "The Catalyst",
    description: "Selesai 5 sesi barter dengan rating 100%.",
    icon: Zap,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
    tier: "Tier 2",
  },
  {
    title: "5-Star Mentor",
    description: "Mendapat rating sempurna dari 10 partner.",
    icon: Star,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    tier: "Tier 2",
  },
  {
    title: "Cohort Captain",
    description: "Memimpin grup belajar hingga selesai.",
    icon: Users,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    tier: "Tier 4",
  },
];

export function GamificationHub() {
  return (
    <section id="badges" className="py-24 relative bg-zinc-950">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Gamification Hub</Badge>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Bukti Nyata Kemampuanmu</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kumpulkan lencana dan tingkatkan Trust Score-mu. Di CollabSkill, reputasi adalah mata uang utama.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BADGES.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`glass p-8 rounded-[2.5rem] text-center group hover:scale-105 transition-all duration-500 ${badge.border}`}
            >
              <div className={`w-20 h-20 mx-auto rounded-3xl ${badge.bg} flex items-center justify-center mb-6 relative group-hover:rotate-12 transition-transform duration-500`}>
                <badge.icon className={`w-10 h-10 ${badge.color}`} />
                <div className={`absolute inset-0 rounded-3xl blur-xl ${badge.bg} opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">{badge.tier}</span>
              <h3 className="text-xl font-bold mb-3">{badge.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{badge.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 glass p-10 rounded-[3rem] border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent flex flex-col md:flex-row items-center gap-10">
          <div className="flex-shrink-0 w-24 h-24 bg-yellow-500/20 rounded-3xl flex items-center justify-center border border-yellow-500/30">
            <Trophy className="w-12 h-12 text-yellow-500" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-2xl font-bold mb-2">Integrasi Dicoding Verified</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
              Tautkan akun Dicoding-mu untuk mengubah sertifikat kelulusan menjadi Golden Badge. Tunjukkan pada dunia bahwa skill-mu telah tervalidasi oleh institusi terpercaya.
            </p>
          </div>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-full transition-all whitespace-nowrap">
            Tautkan Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}
