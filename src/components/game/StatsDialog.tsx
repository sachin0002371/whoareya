'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Share2, Copy, Trophy, Timer, BarChart3 } from 'lucide-react'
import { useGameStore, type GuessResult } from '@/store/game-store'

interface StatsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  targetPlayerName: string
}

function getTimeUntilMidnight(): string {
  const now = new Date()
  const midnight = new Date()
  midnight.setHours(24, 0, 0, 0)
  const diff = midnight.getTime() - now.getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

function generateShareText(guesses: GuessResult[], category: string, won: boolean, guessCount: number): string {
  const categoryLabel = category === 'football' ? '⚽' : category === 'celeb' ? '🌟' : '🏏'
  const score = won ? `${guessCount}/8` : 'X/8'

  const grid = guesses
    .map((g) =>
      g.tiles
        .map((t) => {
          if (t.match) return '🟩'
          if (t.direction === 'up') return '⬆️'
          if (t.direction === 'down') return '⬇️'
          return '⬛'
        })
        .join('')
    )
    .join('\n')

  return `Who Are Ya? ${categoryLabel} ${score}\n${grid}`
}

export default function StatsDialog({ open, onOpenChange, targetPlayerName }: StatsDialogProps) {
  const { guesses, won, guessCount, selectedCategory } = useGameStore()
  const [countdown, setCountdown] = useState(getTimeUntilMidnight())
  const [copied, setCopied] = useState(false)

  // Load stats from localStorage
  const [stats, setStats] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('who-are-ya-stats')
      if (stored) {
        try {
          return JSON.parse(stored)
        } catch {
          // ignore
        }
      }
    }
    return {
      totalPlayed: 0,
      totalWon: 0,
      winPercentage: 0,
      currentStreak: 0,
      maxStreak: 0,
      distribution: {} as Record<number, number>,
    }
  })

  // Sync stats when dialog opens
  useEffect(() => {
    if (open && typeof window !== 'undefined') {
      const stored = localStorage.getItem('who-are-ya-stats')
      if (stored) {
        try {
          setStats(JSON.parse(stored))
        } catch {
          // ignore
        }
      }
    }
  }, [open])

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeUntilMidnight())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleCopy = () => {
    const text = generateShareText(guesses, selectedCategory, won, guessCount)
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    const text = generateShareText(guesses, selectedCategory, won, guessCount)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Who Are Ya?',
          text: text,
          url: window.location.href,
        })
      } catch (err) {
        handleCopy()
      }
    } else {
      handleCopy()
    }
  }

  const maxDist = Math.max(...Object.values(stats.distribution as Record<number, number>), 1)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="bg-[#1a1d27] border-white/10 text-white max-w-[400px] overflow-hidden"
      >
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold flex items-center justify-center gap-2">
            {won ? (
              <>
                <Trophy className="w-6 h-6 text-yellow-400" />
                You Got It!
              </>
            ) : (
              <>
                Better Luck Next Time!
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {/* Answer reveal */}
        <div className="text-center py-2">
          <p className="text-white/50 text-sm">The answer was</p>
          <p className="text-xl font-bold text-green-400">{targetPlayerName}</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-3 text-center bg-white/5 py-4 rounded-xl border border-white/5">
          <div>
            <div className="text-2xl font-bold">{stats.totalPlayed}</div>
            <div className="text-[10px] uppercase tracking-widest text-white/40">Played</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.winPercentage}</div>
            <div className="text-[10px] uppercase tracking-widest text-white/40">Win %</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.currentStreak}</div>
            <div className="text-[10px] uppercase tracking-widest text-white/40">Streak</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.maxStreak}</div>
            <div className="text-[10px] uppercase tracking-widest text-white/40">Max Streak</div>
          </div>
        </div>

        {/* Distribution */}
        {Object.keys(stats.distribution).length > 0 && (
          <div className="py-2">
            <div className="flex items-center gap-1 mb-2 text-xs font-bold uppercase tracking-widest text-white/30">
              <BarChart3 className="w-3.5 h-3.5" />
              Guess Distribution
            </div>
            <div className="space-y-1">
              {Object.entries(stats.distribution as Record<number, number>).map(([guess, count]) => (
                <div key={guess} className="flex items-center gap-2">
                  <span className="text-[10px] text-white/50 w-3 font-mono">{guess}</span>
                  <div
                    className="h-4 bg-green-600/80 rounded-sm flex items-center justify-end px-1.5 text-[10px] text-white font-black"
                    style={{
                      minWidth: '24px',
                      width: `${Math.max((count / maxDist) * 100, 8)}%`,
                    }}
                  >
                    {count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Share buttons */}
        <div className="flex gap-2">
          <Button
            onClick={handleCopy}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white gap-2 border border-white/10 h-11 font-bold"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            onClick={handleShare}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2 h-11 font-bold"
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>

        {/* Try other games */}
        <div className="pt-4 border-t border-white/10 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-black mb-3 italic">Try our other games</p>
          <div className="flex gap-3">
            <a 
              href="https://hoopgrids.net" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 py-4 rounded-xl transition-all group shadow-inner"
            >
              <div className="text-xs font-black text-orange-500 uppercase tracking-wider group-hover:scale-105 transition-transform text-center">Hoopgrids</div>
            </a>
            <a 
              href="https://nflwordle.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 py-4 rounded-xl transition-all group shadow-inner"
            >
              <div className="text-xs font-black text-blue-500 uppercase tracking-wider group-hover:scale-105 transition-transform text-center">NFL Wordle</div>
            </a>
          </div>
        </div>

        {/* Countdown */}
        <div className="text-center py-2 pt-4">
          <div className="flex items-center justify-center gap-1 text-white/30 text-[10px] uppercase font-black tracking-widest">
            <Timer className="w-3 h-3" />
            Next quiz in
          </div>
          <div className="text-xl font-mono font-black text-green-500">{countdown}</div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
