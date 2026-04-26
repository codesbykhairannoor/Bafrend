"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Clock, MessageSquare, Zap } from "lucide-react";

const SYLLABUS = [
  {
    week: 1,
    title: "Foundation & Exchange",
    tasks: [
      { id: 1, text: "Budi ajari Siti Dasar React (Hooks & Props)", done: true },
      { id: 2, text: "Siti ajari Budi Figma Wireframe (Auto Layout)", done: true },
    ],
  },
  {
    week: 2,
    title: "Structure & Implementation",
    tasks: [
      { id: 3, text: "Budi bangun API endpoints untuk Produk", done: false },
      { id: 4, text: "Siti buat desain Hi-Fi mockup (Mobile First)", done: true },
    ],
  },
  {
    week: 3,
    title: "Integration & Refinement",
    tasks: [
      { id: 5, text: "Hubungkan Frontend ke Backend API", done: false },
      { id: 6, text: "Review aksesibilitas dan micro-interactions", done: false },
    ],
  },
  {
    week: 4,
    title: "Final Review & Deployment",
    tasks: [
      { id: 7, text: "Demo hasil kolaborasi ke komunitas", done: false },
      { id: 8, text: "Saling memberikan Peer-Review & Rating", done: false },
    ],
  },
];

export function QuestBoard() {
  const [activeWeek, setActiveWeek] = useState(2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Sidebar Syllabus */}
      <div className="lg:col-span-1 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-xl font-bold">AI Micro-Syllabus</h3>
        </div>

        <div className="space-y-4 relative">
          <div className="absolute left-6 top-8 bottom-8 w-px bg-white/10" />
          {SYLLABUS.map((week) => (
            <div 
              key={week.week} 
              className={`relative pl-12 cursor-pointer transition-all ${activeWeek === week.week ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              onClick={() => setActiveWeek(week.week)}
            >
              <div className={`absolute left-4 top-1 w-4 h-4 rounded-full border-2 z-10 transition-colors ${
                week.week < activeWeek ? 'bg-primary border-primary' : 
                week.week === activeWeek ? 'bg-zinc-950 border-primary' : 'bg-zinc-950 border-zinc-700'
              }`} />
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Minggu {week.week}</p>
              <h4 className="text-sm font-bold">{week.title}</h4>
            </div>
          ))}
        </div>

        <Card className="glass border-primary/20 p-6 bg-primary/5 mt-8">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-bold uppercase">Deadline: 4 Hari Lagi</span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            AI Scrum Master menyarankan untuk fokus menyelesaikan integrasi API di Minggu ke-2.
          </p>
        </Card>
      </div>

      {/* Main Kanban/Task Board */}
      <div className="lg:col-span-2 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Active Collaboration</h2>
            <p className="text-sm text-muted-foreground">Partner: Siti Rahma (UI/UX Designer)</p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="outline" className="rounded-full gap-2 border-white/10">
              <MessageSquare className="w-4 h-4" />
              Chat
            </Button>
            <Button size="sm" className="rounded-full px-6">Check-in</Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Todo Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">To Do</h4>
              <Badge variant="outline" className="text-[10px] opacity-50">3</Badge>
            </div>
            {SYLLABUS.find(w => w.week === activeWeek)?.tasks.filter(t => !t.done).map(task => (
              <Card key={task.id} className="glass border-white/5 p-4 hover:border-white/20 transition-all group">
                <div className="flex items-start gap-3">
                  <Circle className="w-5 h-5 text-zinc-700 mt-0.5 group-hover:text-primary cursor-pointer transition-colors" />
                  <p className="text-sm font-medium">{task.text}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Completed Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Completed</h4>
              <Badge variant="outline" className="text-[10px] opacity-50">5</Badge>
            </div>
            {SYLLABUS.find(w => w.week === activeWeek)?.tasks.filter(t => t.done).map(task => (
              <Card key={task.id} className="glass border-primary/10 p-4 opacity-60">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm font-medium line-through decoration-primary/50">{task.text}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
