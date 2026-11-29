'use client'

import { useGameStore } from '@/store/game-store'
import CalendarDialog from './CalendarDialog'
import { Button } from '@/components/ui/button'
import AdsterraBanner from './AdsterraBanner'

export default function GameHeader() {
  const { selectedDate, hintsUsed, useHint, gameOver, currentQuiz } = useGameStore()
  
  // Calculate quiz number from date (days since 2026-05-01 + 1)
  const quizNumber = (() => {
    const start = new Date('2026-05-01')
    const current = new Date(selectedDate)
    const diff = Math.floor((current.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    return Math.max(1, diff + 1)
  })()

  const isToday = selectedDate === new Date().toISOString().split('T')[0]

  return (
    <div className="w-full max-w-lg mx-auto px-2 mb-4 pt-1">
      <div className="flex flex-col bg-[#1a1d27]/50 border border-white/5 rounded-2xl p-1 shadow-sm">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-3">
            <CalendarDialog />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest leading-tight">
                {isToday ? "Today's Game" : "Past Game"}
              </span>
              <span className="text-[11px] text-white/40 font-mono">#{quizNumber} • {selectedDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={hintsUsed >= 2 || gameOver}
              onClick={useHint}
              className={`text-[9px] h-7 px-3 rounded-full font-black uppercase tracking-widest transition-all border-2 ${
                hintsUsed < 2 && !gameOver
                  ? 'bg-blue-600/10 border-blue-600 text-blue-400 active:scale-95' 
                  : 'bg-white/5 border-white/10 text-white/20'
              }`}
            >
              Hint ({hintsUsed}/2)
            </Button>
          </div>
        </div>
      </div>

      {/* Hints Display Area (Outside the main box) */}
      {hintsUsed > 0 && currentQuiz && (
        <div className="flex items-center justify-end gap-4 mt-2 px-4 animate-in fade-in slide-in-from-right-1 duration-300">
          {hintsUsed >= 1 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Hint 1:</span>
              <span className="text-[10px] font-bold text-blue-400 capitalize">
                {currentQuiz.nationality}
              </span>
            </div>
          )}
          {hintsUsed >= 2 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Hint 2:</span>
              <span className="text-[10px] font-bold text-green-400 uppercase tracking-wider">
                {currentQuiz.position}
              </span>
            </div>
          )}
        </div>
      )}

      <AdsterraBanner />
    </div>
  )
}
