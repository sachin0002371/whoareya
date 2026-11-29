'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, Trophy, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MobileMenu from './MobileMenu'
import AuthDialog from '@/components/auth/AuthDialog'
import HowToPlayDialog from '@/components/game/HowToPlayDialog'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')

  const openLogin = () => {
    setAuthMode('login')
    setAuthOpen(true)
  }

  const openSignup = () => {
    setAuthMode('signup')
    setAuthOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0f1117]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-14 px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center shadow-lg shadow-green-900/30">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-black tracking-tight text-white group-hover:text-green-400 transition-colors">
              Who Are Ya?
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-3 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              ⚽ Football
            </Link>
            <Link
              href="/celebs"
              className="px-3 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              🌟 Celebs
            </Link>
            <Link
              href="/cricketer"
              className="px-3 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              🏏 Cricketers
            </Link>
            <div className="px-1 flex items-center">
              <HowToPlayDialog />
            </div>
            <Link
              href="/contact-us"
              className="px-3 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Desktop auth buttons */}
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={openLogin}
                className="text-white/60 hover:text-white text-xs"
              >
                <User className="w-4 h-4 mr-1" />
                Login
              </Button>
              <Button
                size="sm"
                onClick={openSignup}
                className="bg-green-600 hover:bg-green-700 text-white text-xs"
              >
                Sign Up
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white/60 hover:text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        onLogin={openLogin}
        onSignup={openSignup}
      />

      {/* Auth dialog */}
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultMode={authMode} />
    </>
  )
}
