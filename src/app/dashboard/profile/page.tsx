"use client";

import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trophy, Star, ShieldCheck, ExternalLink, Zap } from "lucide-react";

const SKILL_DATA = [
  { subject: 'Backend', A: 80, fullMark: 100 },
  { subject: 'Frontend', A: 45, fullMark: 100 },
  { subject: 'Design', A: 30, fullMark: 100 },
  { subject: 'DevOps', A: 60, fullMark: 100 },
  { subject: 'Soft Skills', A: 90, fullMark: 100 },
];

export default function ProfilePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Profile */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative group">
          <div className="w-32 h-32 rounded-3xl bg-primary/20 border-2 border-primary/40 flex items-center justify-center overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Profile" className="w-24 h-24" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black p-1.5 rounded-xl border-4 border-zinc-950">
            <Star className="w-4 h-4 fill-current" />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold font-heading">Alex Johnson</h1>
            <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 gap-1">
              <ShieldCheck className="w-3 h-3" />
              Dicoding Verified
            </Badge>
          </div>
          <p className="text-muted-foreground mb-4">Senior Backend Developer • Mentor Level 4</p>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
            Passionate about building scalable systems and sharing knowledge. Currently looking to master UI/UX to bridge the gap between design and development.
          </p>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-xl font-bold">12</p>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Collabs</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-xl font-bold">4.9</p>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Rating</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-xl font-bold">1.2k</p>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">EXP</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Skill Tree */}
        <Card className="md:col-span-2 glass border-white/5 p-8 flex flex-col items-center justify-center">
          <h3 className="text-lg font-bold mb-8 self-start">Skill Distribution</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_DATA}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12 }} />
                <Radar
                  name="Alex"
                  dataKey="A"
                  stroke="#7c3aed"
                  fill="#7c3aed"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Badge Room */}
        <Card className="glass border-white/5 p-8">
          <h3 className="text-lg font-bold mb-6">Badge Gallery</h3>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-zinc-900 rounded-2xl border border-white/5 flex items-center justify-center group hover:border-primary/50 transition-all cursor-help">
                <Trophy className={`w-8 h-8 ${i === 1 ? 'text-yellow-500' : 'text-zinc-600 group-hover:text-primary'}`} />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 text-xs font-bold text-primary hover:underline">Lihat Semua Lencana</button>
        </Card>
      </div>

      {/* Proof of Collaboration */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold font-heading">Proof of Collaboration</h3>
        <div className="space-y-4">
          {[
            { project: "E-Commerce Backend Optimization", partner: "Siti Rahma", date: "April 2024", role: "Backend Guru" },
            { project: "Design System Implementation", partner: "Andi Wijaya", date: "Maret 2024", role: "Coding Buddy" },
          ].map((item, i) => (
            <Card key={i} className="glass border-white/5 p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">{item.project}</h4>
                  <p className="text-xs text-muted-foreground">Partner: {item.partner} • {item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="border-white/10">{item.role}</Badge>
                <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-white cursor-pointer" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
