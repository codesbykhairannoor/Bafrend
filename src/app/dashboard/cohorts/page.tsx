"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, MessageSquare, Calendar, Zap, Star } from "lucide-react";

const COHORTS = [
  {
    id: 1,
    name: "Web App 30 Hari",
    members: 42,
    topic: "Fullstack Development",
    status: "Active",
    aiSummary: "Grup sedang fokus pada integrasi Supabase Auth. Target deployment: 5 hari lagi.",
  },
  {
    id: 2,
    name: "Azure Certification Squad",
    members: 15,
    topic: "Cloud Computing",
    status: "Upcoming",
    aiSummary: "Sesi review AZ-900 akan dimulai besok jam 19:00 WIB.",
  },
  {
    id: 3,
    name: "UI/UX Case Study Group",
    members: 28,
    topic: "Product Design",
    status: "Active",
    aiSummary: "Minggu ini fokus pada User Testing. 80% anggota sudah menyelesaikan Prototype.",
  },
];

export default function CohortsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-heading">Study Cohorts</h1>
          <p className="text-muted-foreground">Belajar lebih cepat dalam pasukan yang dipandu oleh AI.</p>
        </div>
        <Button className="rounded-full px-8 gap-2">
          <Users className="w-4 h-4" />
          Buat Cohort Baru
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COHORTS.map((cohort, i) => (
          <motion.div
            key={cohort.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass border-white/5 p-6 flex flex-col h-full hover:border-primary/30 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <Badge variant={cohort.status === "Active" ? "default" : "secondary"} className={cohort.status === "Active" ? "bg-primary/20 text-primary border-primary/20" : ""}>
                  {cohort.status}
                </Badge>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="w-3 h-3" />
                  {cohort.members} Members
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{cohort.name}</h3>
              <p className="text-xs text-zinc-500 mb-6 font-medium uppercase tracking-wider">{cohort.topic}</p>

              <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 mb-6 relative">
                <div className="absolute -top-3 left-4 bg-zinc-950 px-2 flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase">AI Scrum Master</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed italic">
                  "{cohort.aiSummary}"
                </p>
              </div>

              <div className="mt-auto flex items-center gap-3">
                <Button variant="outline" className="flex-1 rounded-xl text-xs gap-2 border-white/10">
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl border-white/10">
                  <Calendar className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="glass border-dashed border-white/10 p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <Star className="w-8 h-8 text-zinc-600" />
        </div>
        <h3 className="text-xl font-bold mb-2">Ingin membuat kurikulum khusus?</h3>
        <p className="text-muted-foreground max-w-md text-sm mb-8">
          AI kami dapat menyusun jadwal belajar 30 hari untuk grup belajarmu berdasarkan target yang ingin dicapai.
        </p>
        <Button variant="outline" className="rounded-full px-8 border-white/10">
          Coba AI Cohort Architect
        </Button>
      </Card>
    </div>
  );
}
