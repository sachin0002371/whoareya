import { Metadata } from 'next'
import CricketHome from '@/components/game/CricketHome'

export const metadata: Metadata = {
  title: 'Cricket Wordle Quiz | Guess the Daily Cricketer & IPL Stars',
  description: 'The ultimate daily cricket challenge! Guess international and IPL cricket players using clues. Test your cricket knowledge with our daily Wordle-style game.',
  keywords: ['cricket wordle', 'cricket quiz', 'ipl quiz', 'guess the cricketer', 'daily cricket game'],
}

export default function CricketerPage() {
  return <CricketHome />
}
