'use client'

import Link from 'next/link'
import { Trophy } from 'lucide-react'
import HowToPlayDialog from '@/components/game/HowToPlayDialog'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0f1117]/80 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-green-600 flex items-center justify-center">
              <Trophy className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-white/70">Who Are Ya?</span>
          </div>

          <nav className="flex items-center gap-4 text-xs text-white/40">
            <Link href="/" className="hover:text-white/70 transition-colors">Football</Link>
            <Link href="/celebs" className="hover:text-white/70 transition-colors">Celebs</Link>
            <Link href="/cricketer" className="hover:text-white/70 transition-colors">Cricketers</Link>
            <HowToPlayDialog className="hover:text-white/70 transition-colors cursor-pointer">
              How to Play
            </HowToPlayDialog>
            <Link href="/contact-us" className="hover:text-white/70 transition-colors">Contact</Link>
          </nav>

          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Who Are Ya? All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
