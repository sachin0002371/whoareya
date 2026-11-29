'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/store/game-store'
import GameBoard from '@/components/game/GameBoard'
import { Trophy, Target, Lightbulb, Clock, Star, Users } from 'lucide-react'
import GameHeader from './GameHeader'

export default function CelebsHome() {
  const { setCategory } = useGameStore()

  useEffect(() => {
    setCategory('celeb')
  }, [setCategory])

  return (
    <div className="flex flex-col gap-4 pb-8 min-h-[800px]">
      <GameHeader />
      
      {/* Hero section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Celebrity Quiz <span className="text-yellow-400">🌟</span>
        </h1>
        <p className="text-sm text-white/40 max-w-md mx-auto">
          Guess the famous star in 8 tries! Use nationality, profession, and age clues.
        </p>
      </div>

      {/* Game board */}
      <GameBoard />

      {/* Quick Guide */}
      <div className="max-w-lg mx-auto w-full">
        <h2 className="text-lg font-bold text-white/80 text-center mb-3">Quick Guide</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Star className="w-6 h-6 text-yellow-400 mx-auto" />
            <p className="text-xs text-white/60">Identify the star in 8 tries</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center gap-1">
              <div className="w-5 h-5 rounded bg-green-600" />
              <div className="w-5 h-5 rounded bg-[#3a3a3c]" />
            </div>
            <p className="text-xs text-white/60">Match the attributes</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <Lightbulb className="w-6 h-6 text-green-400 mx-auto" />
            <p className="text-xs text-white/60">Hints reveal after 3 guesses</p>
          </div>
          <div className="bg-[#1a1d27] border border-white/10 rounded-xl p-4 text-center space-y-2">
            <div className="flex justify-center">
              <Clock className="w-6 h-6 text-white/40" />
            </div>
            <p className="text-xs text-white/60">New celeb daily at midnight</p>
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-12 border-t border-white/10 pt-12">
        <div className="max-w-6xl mx-auto space-y-8 prose prose-invert">
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-white">Celeb Guessing Game | Daily Celebrity Wordle Quiz & Hints</h2>
            <h3 className="text-xl font-bold text-yellow-400">Can you identify the famous celebrity? Play our daily Celeb wordle quiz. Use hints about nationality, profession, and age to guess the star in 8 tries.</h3>
            <p className="text-white/60 leading-relaxed">
              Step into the world of glitz and glamour with our Celebrity Guessing Game! Whether you're a movie buff, a music fanatic, or a follower of global icons, our daily celeb quiz is designed to test your knowledge of the world's most famous faces. From Hollywood A-listers to global pop sensations, every day brings a new mystery to solve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                Celebrity Culture at Your Fingertips
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                The world of celebrities is vast and ever-changing. Our quiz helps you stay connected with icons from various fields—acting, singing, sports, and business. By analyzing clues like nationality and profession, you'll find yourself making connections you never realized before. It's the ultimate brain teaser for pop culture enthusiasts.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Become a Trivia Master
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Why just read gossip when you can test your actual knowledge? Our Celeb Wordle style game is perfect for those who want to prove they are the ultimate fans. Share your results with friends and see who can identify the mystery star in the fewest number of guesses.
              </p>
            </div>
          </div>

          <div className="bg-[#1a1d27] border border-white/5 p-6 rounded-2xl space-y-4">
            <h4 className="text-xl font-bold text-white">How to Play the Celeb Quiz</h4>
            <p className="text-white/60 text-sm leading-relaxed">
              It's simple but addictive! Start by typing the name of a celebrity you know. The system will then show you how your guess compares to the target star across three main attributes: Nationality, Profession, and Age. If a tile turns green, you've found a match! Use these clues to narrow down your options and reach the correct answer before your 8 tries are up.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-2xl font-bold text-white">Celebrity Quiz FAQ</h4>
            <div className="grid gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">Are the celebrities only from Hollywood?</p>
                <p className="text-sm text-white/40">No, our database includes global icons from across the world, including musicians, athletes, and historical figures.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="font-bold text-white mb-2">What if I don't know the celebrity?</p>
                <p className="text-sm text-white/40">Don't worry! After 3 guesses, you can reveal a hint to help you along. It's a great way to learn about new famous people.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
