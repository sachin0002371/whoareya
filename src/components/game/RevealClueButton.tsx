'use client'

import { Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useGameStore } from '@/store/game-store'

export default function RevealClueButton() {
  const { guessCount, revealedClue, revealedClueText, currentQuiz, revealClue } = useGameStore()

  if (guessCount < 3 || revealedClue || !currentQuiz) return null

  const handleReveal = () => {
    const clues = [currentQuiz.clue1, currentQuiz.clue2, currentQuiz.clue3].filter(Boolean)
    if (clues.length > 0) {
      const randomClue = clues[Math.floor(Math.random() * clues.length)]
      revealClue(randomClue || '')
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        onClick={handleReveal}
        variant="outline"
        className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 gap-2"
      >
        <Lightbulb className="w-4 h-4" />
        Reveal Clue
      </Button>
      {revealedClue && revealedClueText && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-2 text-sm text-yellow-200 text-center animate-fade-in max-w-xs">
          💡 {revealedClueText}
        </div>
      )}
    </div>
  )
}
