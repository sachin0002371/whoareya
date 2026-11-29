'use client'

import { HelpCircle, Trophy, Target, ArrowUp, ArrowDown } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useGameStore } from '@/store/game-store'

export default function HowToPlayDialog({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) {
  const { selectedCategory } = useGameStore()

  const categoryTitle = 
    selectedCategory === 'football' ? 'Who Are Ya? (Football)' :
    selectedCategory === 'cricketer' ? 'Cricketer Quiz' : 'Celebrity Guess'

  const emoji = selectedCategory === 'football' ? '⚽' : selectedCategory === 'cricketer' ? '🏏' : '🎭'

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children ? (
          <div className={className}>{children}</div>
        ) : (
          <button className="text-white/50 hover:text-white transition-colors flex items-center gap-1.5 text-sm font-medium">
            <HelpCircle className="w-4 h-4" />
            <span>How to Play</span>
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="bg-[#1a1d27] border-white/10 text-white max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-black">
            <span className="text-2xl">{emoji}</span>
            {categoryTitle}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Rules */}
          <section className="space-y-3">
            <h3 className="font-bold text-green-400 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              The Rules
            </h3>
            <ul className="space-y-2 text-sm text-white/70 list-disc pl-4">
              <li>Guess the mystery person in 8 attempts.</li>
              <li>Each guess must be a valid player/celebrity from the list.</li>
              <li>After each guess, the color of the tiles will change to show how close your guess was.</li>
              <li>After each guess, the color of the tiles will change to show how close your guess was.</li>
              <li>The player image starts blurred and slowly clears with each attempt.</li>
            </ul>
          </section>

          {/* League Filtering (New Section) */}
          {selectedCategory === 'football' && (
            <section className="space-y-3">
              <h3 className="font-bold text-blue-400 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                League Filtering
              </h3>
              <div className="bg-blue-600/10 border border-blue-500/20 p-3 rounded-xl space-y-2">
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Use the <span className="font-bold text-blue-400">League Selector</span> to narrow down your search:
                </p>
                <div className="flex gap-2">
                  <div className="bg-[#1a1d27] border border-blue-500/30 px-2 py-1.5 rounded-lg text-center flex-1">
                    <p className="text-[10px] font-black text-blue-400 uppercase">Big 4</p>
                    <p className="text-[8px] text-white/30">PL, La Liga, Serie A, Ligue 1</p>
                  </div>
                  <div className="bg-[#1a1d27] border border-white/10 px-2 py-1.5 rounded-lg text-center flex-1">
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-tighter">Specific</p>
                    <p className="text-[8px] text-white/20 italic">Select one league</p>
                  </div>
                </div>
                <p className="text-[9px] text-white/30 italic">Tip: If you're stuck, try switching to a specific league to find players more easily!</p>
              </div>
            </section>
          )}

          {/* Category Specific attributes */}
          <section className="space-y-3">
            <h3 className="font-bold text-green-400 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Attributes to Match
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {selectedCategory === 'football' ? (
                <div className="bg-white/5 p-3 rounded-lg text-xs space-y-1 text-white/60">
                  <p>• <strong>Nationality:</strong> Exact match of country.</p>
                  <p>• <strong>League:</strong> Matches if in same league.</p>
                  <p>• <strong>Club:</strong> Specific football club.</p>
                  <p>• <strong>Position:</strong> GK, DF, MF, or FW.</p>
                  <p>• <strong>Age/Shirt:</strong> Arrows show if target is higher <ArrowUp className="w-3 h-3 inline text-yellow-400" /> or lower <ArrowDown className="w-3 h-3 inline text-yellow-400" />.</p>
                </div>
              ) : selectedCategory === 'cricketer' ? (
                <div className="bg-white/5 p-3 rounded-lg text-xs space-y-1 text-white/60">
                  <p>• <strong>Nationality:</strong> Country represented.</p>
                  <p>• <strong>IPL Team:</strong> Current/recent IPL franchise.</p>
                  <p>• <strong>Position:</strong> BAT, BOWL, AR, or WK.</p>
                  <p>• <strong>Age/Shirt:</strong> Arrows show higher/lower range.</p>
                </div>
              ) : (
                <div className="bg-white/5 p-3 rounded-lg text-xs space-y-1 text-white/60">
                  <p>• <strong>Nationality:</strong> Country of origin.</p>
                  <p>• <strong>Profession:</strong> Actor, Singer, Athlete, etc.</p>
                  <p>• <strong>Age:</strong> Exact age match.</p>
                </div>
              )}
            </div>
          </section>

          {/* Colors */}
          <section className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-1 bg-green-600/20 border border-green-500/30 p-2 rounded-lg text-center">
                <div className="w-6 h-6 bg-green-600 rounded mx-auto mb-1" />
                <p className="text-[10px] font-bold text-green-400 uppercase">Match</p>
              </div>
              <div className="flex-1 bg-white/5 border border-white/10 p-2 rounded-lg text-center">
                <div className="w-6 h-6 bg-[#2a2d37] rounded mx-auto mb-1" />
                <p className="text-[10px] font-bold text-white/40 uppercase">No Match</p>
              </div>
              <div className="flex-1 bg-yellow-500/10 border border-yellow-500/20 p-2 rounded-lg text-center">
                <div className="w-6 h-6 bg-[#2a2d37] border border-yellow-500/30 rounded mx-auto mb-1 flex items-center justify-center">
                  <ArrowUp className="w-3 h-3 text-yellow-400" />
                </div>
                <p className="text-[10px] font-bold text-yellow-400 uppercase">Near</p>
              </div>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
