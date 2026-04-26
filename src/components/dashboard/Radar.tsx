"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Heart, Sparkles, MessageSquare } from "lucide-react";

const DUMMY_CANDIDATES = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Senior Backend Developer",
    skillsHave: ["Node.js", "PostgreSQL", "Docker"],
    skillsWant: ["UI/UX", "Figma", "Framer Motion"],
    matchScore: 94,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    bio: "Looking to polish my design skills while helping you build robust backends.",
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "UI/UX Designer",
    skillsHave: ["Figma", "Adobe XD", "User Research"],
    skillsWant: ["React", "Tailwind CSS", "Next.js"],
    matchScore: 88,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    bio: "Design is my passion. I want to learn how to bring my designs to life with code.",
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Fullstack Developer",
    skillsHave: ["Python", "Django", "React"],
    skillsWant: ["Data Science", "PyTorch", "AI"],
    matchScore: 91,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
    bio: "Lagi pengen dalemin AI buat proyek personal. Siap bantu debugging React!",
  },
];

export function Radar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleSwipe = (newDirection: number) => {
    setDirection(newDirection);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % DUMMY_CANDIDATES.length);
      setDirection(0);
    }, 300);
  };

  const current = DUMMY_CANDIDATES[currentIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] w-full max-w-md mx-auto relative px-4">
      <div className="text-center mb-8">
        <Badge variant="outline" className="mb-2 bg-primary/10 text-primary border-primary/20">AI Matchmaker</Badge>
        <h2 className="text-3xl font-heading font-bold">The Radar</h2>
        <p className="text-muted-foreground text-sm">Temukan partner belajar terbaikmu hari ini.</p>
      </div>

      <div className="relative w-full aspect-[3/4]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              x: direction * 500,
              rotate: direction * 20,
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="absolute inset-0"
          >
            <Card className="h-full w-full overflow-hidden glass border-white/10 flex flex-col shadow-2xl">
              <div className="relative h-2/3 bg-zinc-900 flex items-center justify-center p-8 overflow-hidden">
                <img src={current.avatar} alt={current.name} className="w-48 h-48 rounded-full shadow-2xl relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <Badge className="bg-primary text-white border-0 mb-2">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {current.matchScore}% Match
                  </Badge>
                  <h3 className="text-2xl font-bold text-white">{current.name}</h3>
                  <p className="text-zinc-400 text-sm font-medium">{current.role}</p>
                </div>
              </div>

              <div className="flex-1 p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Expert In</span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.skillsHave.map(s => <Badge key={s} variant="secondary" className="bg-cyan-500/10 text-cyan-400 border-0">{s}</Badge>)}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Wants to Learn</span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.skillsWant.map(s => <Badge key={s} variant="secondary" className="bg-purple-500/10 text-purple-400 border-0">{s}</Badge>)}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6 mt-8">
        <Button 
          size="lg" 
          variant="outline" 
          className="w-16 h-16 rounded-full border-red-500/20 hover:bg-red-500/10 hover:border-red-500 transition-all text-red-500"
          onClick={() => handleSwipe(-1)}
        >
          <X className="w-8 h-8" />
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="w-16 h-16 rounded-full border-primary/20 hover:bg-primary/10 hover:border-primary transition-all text-primary"
          onClick={() => handleSwipe(1)}
        >
          <Heart className="w-8 h-8 fill-current" />
        </Button>
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
        <MessageSquare className="w-3 h-3" />
        <span>Kirim pesan setelah kalian Match!</span>
      </div>
    </div>
  );
}
