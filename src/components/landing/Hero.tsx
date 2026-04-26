"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Sparkles } from "lucide-react";

const MATCHES = [
  { name: "Budi", skillH: "React", skillW: "UI/UX", score: 95 },
  { name: "Siti", skillH: "Figma", skillW: "Backend", score: 88 },
  { name: "Andi", skillH: "Node.js", skillW: "Data Science", score: 92 },
  { name: "Rina", skillH: "Python", skillW: "Marketing", score: 85 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col items-center justify-center">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-cyan-500/10 blur-[100px] rounded-full animate-float" />
        <div className="absolute inset-0 bg-grid-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="container px-4 mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary gap-2 animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Driven Matchmaking Platform</span>
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1]">
            Jangan Belajar Sendirian. <br />
            <span className="text-gradient">Tukar Skill-mu, Bangun Portofolio.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Platform AI-Matchmaking pertama di Indonesia untuk barter skill dan kolaborasi project lintas disiplin. Didukung oleh Microsoft Azure.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="rounded-full px-8 text-lg h-14 group">
              Mulai Barter Skill (Gratis)
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-lg h-14">
              Lihat Cara Kerjanya
            </Button>
          </div>
        </motion.div>

        {/* Live Matching Ticker (Bento Style) */}
        <div className="mt-12 max-w-5xl mx-auto w-full px-4 overflow-hidden">
          <div className="flex gap-4 animate-[marquee_20s_linear_infinite]">
            {[...MATCHES, ...MATCHES].map((match, i) => (
              <div 
                key={i}
                className="flex-shrink-0 glass p-4 rounded-2xl w-72 flex flex-col gap-3 text-left border-primary/10"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">{match.name}</span>
                  <Badge className="bg-primary/20 text-primary border-0">{match.score}% Matched</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-[10px] uppercase font-bold">Have</span>
                    <span className="text-cyan-400 font-medium">{match.skillH}</span>
                  </div>
                  <div className="h-8 w-px bg-white/10 mx-2" />
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-[10px] uppercase font-bold">Want</span>
                    <span className="text-purple-400 font-medium">{match.skillW}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
