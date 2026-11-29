import { Metadata } from 'next'
import CelebsHome from '@/components/game/CelebsHome'

export const metadata: Metadata = {
  title: 'Celeb Guessing Game | Daily Celebrity Wordle Quiz & Hints',
  description: 'Can you identify the famous celebrity? Play our daily Celeb wordle quiz. Use hints about nationality, profession, and age to guess the star in 8 tries.',
  keywords: ['celebrity quiz', 'guess the celeb', 'celeb wordle', 'famous people game', 'pop culture trivia'],
}

export default function CelebsPage() {
  return <CelebsHome />
}
