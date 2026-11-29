'use client'

import { useEffect, useState, useCallback } from 'react'
import { RotateCcw, Calendar } from 'lucide-react'
import { useGameStore, type GuessResult, type QuizPlayerData } from '@/store/game-store'
import PlayerImage from './PlayerImage'
import TileRow from './TileRow'
import GuessInput from './GuessInput'
import LeagueSelector from './LeagueSelector'
import StatsDialog from './StatsDialog'
import CalendarDialog from './CalendarDialog'
import { Button } from '@/components/ui/button'
import { toast } from '@/hooks/use-toast'

export default function GameBoard() {
  const {
    currentQuiz,
    guesses,
    guessCount,
    gameOver,
    won,
    selectedDate,
    selectedCategory,
    hintsUsed,
    setQuiz,
    addGuess,
    resetGame,
  } = useGameStore()

  const [loading, setLoading] = useState(false)
  const [statsOpen, setStatsOpen] = useState(false)
  const [targetPlayerName, setTargetPlayerName] = useState('')
  const [fetchError, setFetchError] = useState<string | null>(null)

  const localStorageKey = `who-are-ya-${selectedCategory}-${selectedDate}`

  const fetchQuiz = useCallback(async () => {
    setLoading(true)
    setFetchError(null)
    try {
      const res = await fetch(
        `/api/quiz?date=${selectedDate}&category=${selectedCategory}`
      )
      if (!res.ok) {
        const data = await res.json()
        setFetchError(data.error || 'Failed to load quiz')
        return
      }
      const data: QuizPlayerData = await res.json()
      // Use useGameStore.setState to update currentQuiz without clearing other state if we just loaded it
      useGameStore.setState({ currentQuiz: data })
    } catch {
      setFetchError('Failed to connect to server')
    } finally {
      setLoading(false)
    }
  }, [selectedDate, selectedCategory, setQuiz])

  useEffect(() => {
    // Check localStorage for existing game state for this specific date/category
    const stored = localStorage.getItem(localStorageKey)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        useGameStore.setState({
          guesses: parsed.guesses || [],
          guessCount: parsed.guessCount || 0,
          gameOver: parsed.gameOver || false,
          won: parsed.won || false,
          revealedClue: parsed.revealedClue || false,
          revealedClueText: parsed.revealedClueText || null,
        })
      } catch (e) {
        console.error('Failed to parse stored game state', e)
        resetGame()
      }
    } else {
      resetGame()
    }
    
    fetchQuiz()
  }, [selectedDate, selectedCategory, localStorageKey, fetchQuiz])

  // Save game state to localStorage on change
  useEffect(() => {
    if (currentQuiz && (guesses.length > 0 || gameOver)) {
      const stateToSave = {
        guesses,
        guessCount,
        gameOver,
        won,
        revealedClue: useGameStore.getState().revealedClue,
        revealedClueText: useGameStore.getState().revealedClueText,
        timestamp: Date.now(),
      }
      localStorage.setItem(localStorageKey, JSON.stringify(stateToSave))
    }
  }, [currentQuiz, guesses, gameOver, won, guessCount, localStorageKey])

  // Show stats dialog when game ends
  useEffect(() => {
    if (gameOver && currentQuiz) {
      // Check if this game was already counted in stats to avoid double counting
      const gameId = `stat-${selectedCategory}-${selectedDate}`
      if (localStorage.getItem(gameId)) return

      localStorage.setItem(gameId, 'true')

      // Save stats
      const statsKey = `who-are-ya-stats`
      const stored = localStorage.getItem(statsKey)
      let gameStats = {
        totalPlayed: 0,
        totalWon: 0,
        winPercentage: 0,
        currentStreak: 0,
        maxStreak: 0,
        distribution: {} as Record<number, number>,
      }
      if (stored) {
        try {
          gameStats = JSON.parse(stored)
        } catch {
          // ignore
        }
      }

      gameStats.totalPlayed++
      if (won) {
        gameStats.totalWon++
        gameStats.currentStreak++
        gameStats.maxStreak = Math.max(gameStats.maxStreak, gameStats.currentStreak)
        gameStats.distribution[guessCount] = (gameStats.distribution[guessCount] || 0) + 1
      } else {
        gameStats.currentStreak = 0
      }
      gameStats.winPercentage =
        gameStats.totalPlayed > 0
          ? Math.round((gameStats.totalWon / gameStats.totalPlayed) * 100)
          : 0

      localStorage.setItem(statsKey, JSON.stringify(gameStats))

      // Also save to API (fire and forget)
      fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerId: currentQuiz.playerId,
          category: selectedCategory,
          date: selectedDate,
          guesses: guesses.map((g) => `${g.playerName} ${g.playerSurname}`),
          guessCount,
          won,
          hintsUsed,
          revealedClue: useGameStore.getState().revealedClue,
        }),
      }).catch(() => {})

      // Fetch target player name
      setTargetPlayerName('Loading...')

      // Open stats dialog after delay
      const timer = setTimeout(() => setStatsOpen(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [gameOver, won, guessCount, guesses, currentQuiz, selectedCategory, selectedDate, hintsUsed])

  // Get target player name for display
  useEffect(() => {
    if (gameOver && currentQuiz) {
      const correctGuess = guesses.find((g) => g.correct)
      if (correctGuess) {
        setTargetPlayerName(`${correctGuess.playerName}`)
      } else {
        // Fetch player name from the reveal API
        fetch(`/api/quiz/reveal?playerId=${encodeURIComponent(currentQuiz.playerId)}`)
          .then((r) => r.json())
          .then((data) => {
            if (data.name) {
              setTargetPlayerName(data.name)
            } else {
              setTargetPlayerName('Unknown')
            }
          })
          .catch(() => setTargetPlayerName('Unknown'))
      }
    }
  }, [gameOver, currentQuiz, guesses])

  const handleGuess = async (playerId: string, playerName: string, playerSurname: string) => {
    if (!currentQuiz || gameOver) return

    try {
      const res = await fetch('/api/quiz/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guessPlayerId: playerId,
          targetPlayerId: currentQuiz.playerId,
          category: selectedCategory,
        }),
      })

      if (!res.ok) {
        toast({ title: 'Error', description: 'Failed to process guess', variant: 'destructive' })
        return
      }

      const data = await res.json()

      const guessResult: GuessResult = {
        playerId,
        playerName,
        playerSurname,
        tiles: data.tiles,
        correct: data.correct,
      }

      addGuess(guessResult)

      if (data.correct) {
        toast({ title: '🎉 Correct!', description: `You got it in ${guessCount + 1} guess${guessCount + 1 > 1 ? 'es' : ''}!` })
      } else if (guessCount + 1 >= 8) {
        toast({ title: 'Game Over', description: 'Better luck next time!' })
      }
    } catch {
      toast({ title: 'Error', description: 'Failed to process guess', variant: 'destructive' })
    }
  }

  const handleNewGame = () => {
    resetGame()
    localStorage.removeItem(localStorageKey)
    fetchQuiz()
  }

  const categoryLabel =
    selectedCategory === 'football'
      ? 'Footballer'
      : selectedCategory === 'celeb'
        ? 'Celebrity'
        : 'Cricketer'

  return (
    <div className="flex flex-col gap-3 w-full max-w-lg mx-auto pb-4 px-2">
      {/* League selector */}
      <LeagueSelector />

      {/* Player image */}
      {loading ? (
        <div className="w-full max-w-[180px] sm:max-w-[220px] mx-auto aspect-square rounded-2xl bg-[#1a1d27] border border-white/10 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
        </div>
      ) : fetchError ? (
        <div className="w-full max-w-[180px] sm:max-w-[220px] mx-auto aspect-square rounded-2xl bg-[#1a1d27] border border-red-500/30 flex items-center justify-center p-4">
          <p className="text-red-400 text-xs text-center">{fetchError}</p>
        </div>
      ) : (
        <div className="w-full max-w-[150px] sm:max-w-[180px] mx-auto aspect-square">
          <PlayerImage />
        </div>
      )}

      {/* Guess count indicator */}
      <div className="flex items-center justify-center gap-1.5">
        {Array.from({ length: 8 }).map((_, i) => {
          const guess = guesses[i]
          return (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i < guessCount
                  ? guess?.correct
                    ? 'bg-green-500 glow-green'
                    : 'bg-[#3a3a3c]'
                  : 'bg-white/10'
              }`}
            />
          )
        })}
        <span className="text-[10px] text-white/30 ml-2 uppercase tracking-widest">
          {guessCount}/8
        </span>
      </div>

      {/* Guess input BELOW dots */}
      <GuessInput onGuess={handleGuess} disabled={gameOver || loading || !currentQuiz} />

      {/* Game over message BELOW search */}
      {gameOver && (
        <div className="text-center py-5 space-y-4 bg-[#1a1d27]/50 rounded-2xl border border-white/5 animate-in fade-in zoom-in duration-300">
          <div className="space-y-1">
            {won ? (
              <>
                <h2 className="text-2xl font-black text-green-500 tracking-tighter">YOU WON! 🏆</h2>
                <p className="text-sm text-green-400/80 font-medium">
                  🎉 Correct! In {guessCount} attempt{guessCount !== 1 ? 's' : ''}.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-black text-red-500 tracking-tighter">YOU LOST! 💀</h2>
                <p className="text-white/50 text-sm italic">The {categoryLabel.toLowerCase()} was</p>
                <div className="text-xl font-black text-green-400 bg-green-400/10 py-1 px-6 rounded-full inline-block mt-1">
                  {targetPlayerName}
                </div>
              </>
            )}
          </div>

          <div className="pt-2 border-t border-white/5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-black mb-3 italic">Not satisfied?</p>
            <CalendarDialog>
              <Button 
                variant="outline" 
                className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-green-500/50 text-white gap-2 h-10 px-6 rounded-xl transition-all"
              >
                <Calendar className="w-4 h-4 text-green-500" />
                Try Past Games
              </Button>
            </CalendarDialog>
          </div>
        </div>
      )}

      {/* Previous guesses (RECENT FIRST) */}
      {guesses.length > 0 && (
        <div className="flex flex-col gap-2 mt-2">
          {[...guesses].reverse().map((guess, i) => (
            <TileRow
              key={guess.playerId}
              playerName={guess.playerName.split(' ')[0]}
              playerSurname={guess.playerSurname}
              tiles={guess.tiles}
              index={i}
              category={selectedCategory}
            />
          ))}
        </div>
      )}

      {/* Stats dialog */}
      <StatsDialog
        open={statsOpen}
        onOpenChange={setStatsOpen}
        targetPlayerName={targetPlayerName}
      />
    </div>
  )
}
