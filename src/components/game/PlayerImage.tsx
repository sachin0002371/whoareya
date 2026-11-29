'use client'

import { useMemo } from 'react'
import { useGameStore } from '@/store/game-store'

function getFlagUrl(code: string): string {
  const c = code.toLowerCase()
  if (c === 'gb-eng') return 'https://flagcdn.com/w80/gb-eng.png'
  if (c === 'gb-sct') return 'https://flagcdn.com/w80/gb-sct.png'
  if (c === 'gb-wls') return 'https://flagcdn.com/w80/gb-wls.png'
  if (c === 'gb-nir') return 'https://flagcdn.com/w80/gb-nir.png'
  return `https://flagcdn.com/w80/${c}.png`
}

function hashStringToColor(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 50%, 35%)`
}

export default function PlayerImage() {
  const { currentQuiz, guessCount, hintsUsed, gameOver, won } = useGameStore()
  
  const blurAmount = useMemo(() => {
    if (won) return 0
    return Math.max(0, 20 - guessCount * 2.5)
  }, [guessCount, won])

  if (!currentQuiz) return null

  const backgroundColor = hashStringToColor(currentQuiz.nationalityCode || 'default')

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg shadow-green-900/20 border border-white/10">
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 transition-all duration-500"
        style={{ 
          backgroundColor,
          filter: `blur(${blurAmount}px)`
        }}
      >
        <img
          src={getFlagUrl(currentQuiz.nationalityCode)}
          alt={currentQuiz.nationality}
          className={`${!won ? 'w-16' : 'w-24'} h-auto shadow-2xl border border-white/10 rounded-sm transition-all duration-500`}
        />
      </div>

      {/* Blur overlay indicator */}
      {!won && blurAmount > 0 && (
        <div className="absolute bottom-2 right-2 bg-black/50 rounded-full px-2 py-0.5 text-[10px] text-white/70">
          {Math.round((1 - blurAmount / 20) * 100)}%
        </div>
      )}
    </div>
  )
}
