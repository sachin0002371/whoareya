'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/store/game-store'
import GameBoard from '@/components/game/GameBoard'
import { Trophy, Target, Lightbulb, Clock } from 'lucide-react'
import GameHeader from './GameHeader'

export default function FootballHome() {
  const { setCategory } = useGameStore()

  useEffect(() => {
    setCategory('football')
  }, [setCategory])

  return (
    <div className="flex flex-col gap-4 pb-8 min-h-[800px]">
      <GameHeader />
      
      {/* Hero section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Who Are Ya? <span className="text-green-400">⚽</span>
        </h1>
        <p className="text-sm text-white/40 max-w-md mx-auto">
          Guess the footballer in 8 tries! Each guess reveals clues about the mystery player.
        </p>
      </div>

      {/* Game board */}
      <GameBoard />

      {/* How to Play quick guide */}
      <div className="max-w-lg mx-auto w-full">
        <h2 className="text-lg font-bold text-white/80 text-center mb-3">Quick Guide</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Target className="w-6 h-6 text-green-400 mx-auto" />
            <p className="text-xs text-white/60">Guess the footballer in 8 tries</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center gap-1">
              <div className="w-5 h-5 rounded bg-green-600" />
              <div className="w-5 h-5 rounded bg-[#3a3a3c]" />
            </div>
            <p className="text-xs text-white/60">Green = match, Grey = no match</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Lightbulb className="w-6 h-6 text-yellow-400 mx-auto" />
            <p className="text-xs text-white/60">Get a clue after 3 guesses</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center">
              <Clock className="w-6 h-6 text-white/40" />
            </div>
            <p className="text-xs text-white/60">New quiz every day at midnight</p>
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-12 border-t border-white/10 pt-12">
        <div className="max-w-6xl mx-auto space-y-8 prose prose-invert">
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-white">Who Are Ya – Football Wordle | Play Ultimate Football Quiz Game!</h2>
            <h3 className="text-xl font-bold text-green-400">We are challenging you every day by asking you to identify a football player in a wordle-game. Our quizzes are aimed at both experienced fans and beginners.</h3>
            <p className="text-white/60 leading-relaxed">
              Welcome to Who Are Ya, the ideal place for football fans! We are challenging you every day by asking you to identify a football player in a wordle-game. Our quizzes are aimed at both experienced fans and beginners. The ultimate goal of our quizzes is to give you the joy of testing your own knowledge, to enhance your skills and to keep you entertained.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Test Your Football IQ
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Every day you will get an opportunity to express your superior knowledge and add something new to what you already know about the players of your favourite team. Our Who Are Ya quizzes include all the necessary hints and clues to make the guessing game not only the indispensable but also the most enjoyable.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-red-500" />
                Master the Art of Guessing
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Identifying a mystery player might seem easy at first, but when you're faced with the vast rosters of the Premier League, La Liga, Serie A, and Ligue 1, the challenge intensifies. Our daily football wordle requires strategic thinking. Should you guess a high-profile striker first to narrow down the nationality and league, or start with a versatile midfielder?
              </p>
            </div>
          </div>

          <div className="bg-[#1a1d27] border border-white/5 p-6 rounded-2xl space-y-4">
            <h4 className="text-xl font-bold text-white">Why Play Who Are Ya Daily?</h4>
            <p className="text-white/60 text-sm leading-relaxed">
              Be part of the Who Are Ya football quiz community and be an active member by playing with your friends and see where you stand on the leaderboard. Go ahead and get started with a daily dose of football enjoyment. Visit Who Are Ya and see which players you are familiar with. Beyond the entertainment value, playing our football quiz daily helps sharpen your sports memory. You'll find yourself learning more about player transfers, ages, and shirt numbers across the top European leagues.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-2xl font-bold text-white">Frequently Asked Questions</h4>
            <div className="grid gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">What does 'Big 4' mean in the league filter?</p>
                <p className="text-sm text-white/40">The 'Big 4' filter allows you to search for players across the top 4 European leagues: Premier League, La Liga, Serie A, and Ligue 1 simultaneously. You can also select a specific league to narrow down your guesses.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">How many guesses do I get?</p>
                <p className="text-sm text-white/40">You have 8 attempts to identify the mystery player. Use each guess wisely!</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">When is the next quiz available?</p>
                <p className="text-sm text-white/40">A new mystery player is selected every day at midnight local time.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
