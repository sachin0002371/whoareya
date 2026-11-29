import { Metadata } from 'next'
import FootballHome from '@/components/game/FootballHome'

export const metadata: Metadata = {
  title: 'Who Are Ya – Football Wordle | Play Ultimate Football Quiz Game!',
  description: 'We are challenging you every day by asking you to identify a football player in a wordle-game. Our quizzes are aimed at both experienced fans and beginners.',
  keywords: ['football wordle', 'who are ya', 'football quiz', 'guess the player', 'daily football game'],
}

export default function HomePage() {
  return <FootballHome />
}
