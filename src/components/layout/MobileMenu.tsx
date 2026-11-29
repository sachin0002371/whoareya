'use client'

import Link from 'next/link'
import { X, Trophy, User } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import HowToPlayDialog from '@/components/game/HowToPlayDialog'

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onLogin: () => void
  onSignup: () => void
}

const menuItems = [
  { href: '/', label: '⚽ Football', description: 'Big 4 Leagues' },
  { href: '/celebs', label: '🌟 Celebrities', description: 'Guess the Star' },
  { href: '/cricketer', label: '🏏 Cricketers', description: 'IPL Stars' },
  { href: '/how-to-play', label: '📖 How to Play', description: 'Rules & Tips' },
  { href: '/contact-us', label: '📬 Contact', description: 'Get in Touch' },
]

export default function MobileMenu({ open, onOpenChange, onLogin, onSignup }: MobileMenuProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="bg-[#0f1117] border-white/10 text-white w-[280px]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            Who Are Ya?
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 mt-6">
          {menuItems.map((item) => {
            if (item.href === '/how-to-play') {
              return (
                <HowToPlayDialog 
                  key={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <span className="text-lg">{item.label}</span>
                  <span className="text-xs text-white/30 ml-auto">{item.description}</span>
                </HowToPlayDialog>
              )
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group"
              >
                <span className="text-lg">{item.label}</span>
                <span className="text-xs text-white/30 ml-auto">{item.description}</span>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-6 left-4 right-4 flex flex-col gap-2">
          <Button
            variant="outline"
            className="w-full border-white/20 text-white hover:bg-white/10 gap-2"
            onClick={() => {
              onOpenChange(false)
              onLogin()
            }}
          >
            <User className="w-4 h-4" />
            Login
          </Button>
          <Button
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            onClick={() => {
              onOpenChange(false)
              onSignup()
            }}
          >
            Sign Up
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
