"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Send, Zap, MoreVertical } from "lucide-react";

const CONTACTS = [
  { id: 1, name: "Siti Rahma", role: "UI/UX Designer", lastMsg: "Udah dikirim filenya di Kanban ya!", time: "10m", online: true },
  { id: 2, name: "Andi Wijaya", role: "Frontend Guru", lastMsg: "Siapp, nanti malam kita review.", time: "2h", online: true },
  { id: 3, name: "Budi Santoso", role: "Backend Expert", lastMsg: "Makasih atas feedback-nya.", time: "1d", online: false },
];

export default function MessagesPage() {
  const [selected, setSelected] = useState(1);

  return (
    <div className="flex h-[calc(100vh-10rem)] gap-6">
      {/* Sidebar Contacts */}
      <Card className="w-80 glass border-white/5 flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-white/5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Cari partner..." className="bg-white/5 border-0 pl-10 text-xs rounded-xl" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {CONTACTS.map((contact) => (
            <div 
              key={contact.id}
              onClick={() => setSelected(contact.id)}
              className={`p-4 flex items-center gap-4 cursor-pointer transition-colors ${selected === contact.id ? 'bg-primary/10' : 'hover:bg-white/5'}`}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  <span className="text-xs font-bold">{contact.name[0]}</span>
                </div>
                {contact.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-950" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold truncate">{contact.name}</h4>
                  <span className="text-[10px] text-muted-foreground">{contact.time}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{contact.lastMsg}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Main Chat Area */}
      <Card className="flex-1 glass border-white/5 flex flex-col h-full overflow-hidden relative">
        {/* Chat Header */}
        <header className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">{CONTACTS.find(c => c.id === selected)?.name[0]}</span>
            </div>
            <div>
              <h3 className="text-sm font-bold">{CONTACTS.find(c => c.id === selected)?.name}</h3>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">{CONTACTS.find(c => c.id === selected)?.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 text-[10px]">Active Quest</Badge>
            <Button variant="ghost" size="icon" className="rounded-xl"><MoreVertical className="w-4 h-4" /></Button>
          </div>
        </header>

        {/* Chat Body */}
        <div className="flex-1 p-8 overflow-y-auto space-y-6">
          <div className="flex justify-center">
            <Badge variant="secondary" className="bg-white/5 text-[10px] text-muted-foreground font-normal px-4">Minggu 2: Integration & Refinement</Badge>
          </div>

          <div className="flex items-start gap-4 max-w-lg">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
              <span className="text-[10px] font-bold">S</span>
            </div>
            <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 text-sm leading-relaxed">
              Halo! Aku udah selesaiin mockup Hi-Fi di Figma buat modul Produk. Bisa tolong dicek bagian integrasi API-nya?
            </div>
          </div>

          <div className="flex items-start gap-4 max-w-lg ml-auto flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
              <span className="text-[10px] font-bold text-white">A</span>
            </div>
            <div className="bg-primary text-white rounded-2xl rounded-tr-none p-4 text-sm leading-relaxed">
              Mantap! Udah kulihat, layout-nya keren. Sekarang lagi kuproses endpoint-nya, target sore ini kelar.
            </div>
          </div>

          <div className="flex justify-center">
            <div className="glass p-4 rounded-2xl border-primary/20 bg-primary/5 flex items-center gap-3 max-w-md">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary uppercase">AI Scrum Master Advice</p>
                <p className="text-xs text-zinc-300">Jangan lupa untuk menandai tugas integrasi API sebagai Selesai di Kanban Board setelah testing!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-white/5 flex gap-4">
          <Input placeholder="Tulis pesan..." className="flex-1 bg-white/5 border-0 rounded-xl" />
          <Button size="icon" className="rounded-xl shadow-lg shadow-primary/20"><Send className="w-4 h-4" /></Button>
        </div>
      </Card>
    </div>
  );
}
