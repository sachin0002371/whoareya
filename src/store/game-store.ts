import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface TileData {
  label: string
  value: string
  match: boolean
  direction?: 'up' | 'down' | null
  flagCode?: string
}

export interface GuessResult {
  playerId: string
  playerName: string
  playerSurname: string
  tiles: TileData[]
  correct: boolean
}

export interface QuizPlayerData {
  playerId: string
  category: string
  nationality: string
  nationalityCode: string
  league: string | null
  leagueId: string | null
  club: string | null
  position: string
  age: number
  shirtNumber: number | null
  imageUrl: string
  clue1: string | null
  clue2: string | null
  clue3: string | null
}

interface GameState {
  currentQuiz: QuizPlayerData | null
  guesses: GuessResult[]
  guessCount: number
  hintsUsed: number
  showPhoto: boolean
  revealedClue: boolean
  gameOver: boolean
  won: boolean
  selectedDate: string
  selectedCategory: string
  selectedLeague: string | null
  revealedClueText: string | null

  setQuiz: (quiz: QuizPlayerData) => void
  addGuess: (guess: GuessResult) => void
  useHint: () => void
  togglePhoto: () => void
  revealClue: (text: string) => void
  resetGame: () => void
  setDate: (date: string) => void
  setCategory: (category: string) => void
  setLeague: (league: string | null) => void
  setGameOver: (won: boolean) => void
}

const getToday = () => {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const useGameStore = create<GameState>()((set) => ({
  currentQuiz: null,
  guesses: [],
  guessCount: 0,
  hintsUsed: 0,
  showPhoto: true,
  revealedClue: false,
  gameOver: false,
  won: false,
  selectedDate: getToday(),
  selectedCategory: 'football',
  selectedLeague: null,
  revealedClueText: null,

  setQuiz: (quiz) =>
    set({
      currentQuiz: quiz,
      guesses: [],
      guessCount: 0,
      hintsUsed: 0,
      gameOver: false,
      won: false,
      revealedClue: false,
      revealedClueText: null,
    }),

  addGuess: (guess) =>
    set((state) => {
      const newGuesses = [...state.guesses, guess]
      const newGuessCount = state.guessCount + 1
      const isGameOver = guess.correct || newGuessCount >= 8
      return {
        guesses: newGuesses,
        guessCount: newGuessCount,
        gameOver: isGameOver,
        won: guess.correct,
      }
    }),

  useHint: () => set((state) => ({ 
    hintsUsed: Math.min(state.hintsUsed + 1, 2) 
  })),

  togglePhoto: () => set((state) => ({ showPhoto: !state.showPhoto })),

  revealClue: (text) => set({ revealedClue: true, revealedClueText: text }),

  resetGame: () =>
    set({
      currentQuiz: null,
      guesses: [],
      guessCount: 0,
      hintsUsed: 0,
      gameOver: false,
      won: false,
      revealedClue: false,
      revealedClueText: null,
    }),

  setDate: (date) => set({ selectedDate: date }),

  setCategory: (category) =>
    set({
      selectedCategory: category,
      selectedLeague: null,
    }),

  setLeague: (league) => set({ selectedLeague: league }),

  setGameOver: (won) => set({ gameOver: true, won }),
}))
