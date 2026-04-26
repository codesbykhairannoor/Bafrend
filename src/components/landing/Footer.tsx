"use client";

import Link from "next/link";
import { Zap, Globe, Mail, Phone, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-white fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Collab<span className="text-primary">Skill</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Platform Peer-to-Peer Knowledge Reinforcement pertama di Indonesia untuk talenta digital.
            </p>
            <div className="flex gap-4">
               <Globe className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
               <Mail className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
               <Phone className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/cara-kerja" className="hover:text-white">Cara Kerja</Link></li>
              <li><Link href="/skill-directory" className="hover:text-white">Direktori Skill</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Harga</Link></li>
              <li><Link href="/cohorts" className="hover:text-white">Komunitas</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Layanan</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white">B2B Partnership</Link></li>
              <li><Link href="#" className="hover:text-white">Rekrutmen Talenta</Link></li>
              <li><Link href="#" className="hover:text-white">Sponsorship</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white">Kebijakan Privasi</Link></li>
              <li><Link href="#" className="hover:text-white">Syarat & Ketentuan</Link></li>
              <li><Link href="#" className="hover:text-white">Bantuan</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 CollabSkill Ecosystem. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex gap-8">
            <span>Jakarta, Indonesia</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> 
              Sistem Operasional
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
