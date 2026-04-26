"use client";

import { motion } from "framer-motion";
import { UserPlus, Cpu, Users, Award, ChevronRight } from "lucide-react";
import { PremiumBadge } from "./Sections";

const STEPS = [
  {
    title: "Buat Identitas Digital",
    description: "AI memetakan keahlian dan passion-mu ke dalam sistem matching semantik.",
    icon: <UserPlus className="w-10 h-10" />,
    color: "bg-blue-500",
  },
  {
    title: "AI Semantic Match",
    description: "Cari partner dengan skill yang saling melengkapi secara otomatis.",
    icon: <Cpu className="w-10 h-10" />,
    color: "bg-indigo-600",
  },
  {
    title: "Project Kolaborasi",
    description: "Selesaikan 4-week micro-syllabus dengan partner pilihanmu.",
    icon: <Users className="w-10 h-10" />,
    color: "bg-blue-700",
  },
  {
    title: "Reputasi & Lencana",
    description: "Dapatkan Proof of Collaboration dan lencana verifikasi industri.",
    icon: <Award className="w-10 h-10" />,
    color: "bg-slate-900",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-32">
          <PremiumBadge text="METODE AKSELERASI" />
          <h2 className="mb-8">Empat Langkah Menuju <br /><span className="text-primary">Karir Profesional.</span></h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Sistem kami dirancang untuk meminimalkan gesekan dan memaksimalkan hasil pembelajaran praktek secara nyata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 relative">
          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10 text-center lg:text-left"
            >
              <div className={`${step.color} w-20 h-20 rounded-[2.5rem] flex items-center justify-center text-white mb-10 shadow-2xl shadow-blue-200 mx-auto lg:mx-0 group hover:scale-110 transition-transform duration-500`}>
                {step.icon}
              </div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6">Langkah 0{index + 1}</p>
              <h3 className="mb-6 text-2xl">{step.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
          
          {/* Subtle Line Connector for Desktop */}
          <div className="hidden lg:block absolute top-10 left-20 right-20 h-px bg-slate-100 -z-0"></div>
        </div>
      </div>
    </section>
  );
}
