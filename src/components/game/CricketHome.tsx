'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/store/game-store'
import GameBoard from '@/components/game/GameBoard'
import { Trophy, Target, Lightbulb, Clock } from 'lucide-react'
import GameHeader from './GameHeader'

export default function CricketHome() {
  const { setCategory } = useGameStore()

  useEffect(() => {
    setCategory('cricketer')
  }, [setCategory])

  return (
    <div className="flex flex-col gap-4 pb-8 min-h-[800px]">
      <GameHeader />
      
      {/* Hero section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Cricket Quiz <span className="text-blue-400">🏏</span>
        </h1>
        <p className="text-sm text-white/40 max-w-md mx-auto">
          Guess the daily cricket star in 8 tries! Covering International & IPL legends.
        </p>
      </div>

      {/* Game board */}
      <GameBoard />

      {/* Quick Guide */}
      <div className="max-w-lg mx-auto w-full">
        <h2 className="text-lg font-bold text-white/80 text-center mb-3">Quick Guide</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Trophy className="w-6 h-6 text-yellow-500 mx-auto" />
            <p className="text-xs text-white/60">Identify the legend in 8 tries</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center gap-1">
              <div className="w-5 h-5 rounded bg-green-600" />
              <div className="w-5 h-5 rounded bg-[#3a3a3c]" />
            </div>
            <p className="text-xs text-white/60">Green means attribute match</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Lightbulb className="w-6 h-6 text-green-400 mx-auto" />
            <p className="text-xs text-white/60">Use clues if you get stuck</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center">
              <Clock className="w-6 h-6 text-white/40" />
            </div>
            <p className="text-xs text-white/60">Fresh challenge every midnight</p>
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-12 border-t border-white/10 pt-12">
        <div className="max-w-6xl mx-auto space-y-8 prose prose-invert">
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-white">Cricket Wordle Quiz | Guess the Daily Cricketer & IPL Stars</h2>
            <h3 className="text-xl font-bold text-blue-400">The ultimate daily cricket challenge! Guess international and IPL cricket players using clues. Test your cricket knowledge with our daily Wordle-style game.</h3>
            <p className="text-white/60 leading-relaxed">
              Cricket is more than just a sport in many parts of the world; it's a passion that brings millions together. Our Cricket Wordle Quiz is the perfect way to channel that passion every single day. Whether you're a fan of Test cricket's strategy, the intensity of ODIs, or the explosive nature of T20s and the IPL, our daily challenge will keep you on your toes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-red-500" />
                From IPL Legends to International Stars
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Our database is meticulously curated to include players from all over the globe and the various franchises of the Indian Premier League. You might find yourself guessing an Australian pace bowler one day and a rising Indian batting star the next. It's the most comprehensive cricket guessing game available online.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Sharpen Your Cricket Knowledge
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Playing daily helps you stay updated with player stats, team changes, and historical facts. The arrows indicating age and shirt number ranges provide a unique logical challenge that forces you to dig deep into your cricket memory bank. It's fun, educational, and highly competitive.
              </p>
            </div>
          </div>

          <div className="bg-[#1a1d27] border border-white/5 p-6 rounded-2xl space-y-4">
            <h4 className="text-xl font-bold text-white">Why Cricket Fans Love Our Game</h4>
            <p className="text-white/60 text-sm leading-relaxed">
              The thrill of the 'Match' tile turning green is unmatched! Our community of cricket enthusiasts loves the balance of difficulty and accessibility. Beginners can use the clues provided after 3 attempts, while experts can aim for the 'One-Guess' wonder. It’s a great way to start your day with a quick dose of cricket trivia.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-2xl font-bold text-white">Cricket Quiz FAQ</h4>
            <div className="grid gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">Are retired cricketers included?</p>
                <p className="text-sm text-white/40">While we focus primarily on active players from international teams and the IPL, legendary retired players occasionally make a guest appearance!</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">How is the 'IPL Team' clue handled?</p>
                <p className="text-sm text-white/40">The 'IPL Team' attribute refers to the player's current or most recent team in the tournament.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
