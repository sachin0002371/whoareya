'use client'

import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { Search, X } from 'lucide-react'
import { useGameStore } from '@/store/game-store'

interface SearchResult {
  id: string
  name: string
  surname: string
  nationality: string
  nationalityCode: string
  league: string | null
  leagueId: string | null
  club: string | null
  position: string
  age: number
  shirtNumber: number | null
}

interface GuessInputProps {
  onGuess: (playerId: string, playerName: string, playerSurname: string) => void
  disabled: boolean
}

export default function GuessInput({ onGuess, disabled }: GuessInputProps) {
  const { selectedCategory, selectedLeague, guesses } = useGameStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const guessedIds = useMemo(() => guesses.map((g) => g.playerId), [guesses])
  const [noResults, setNoResults] = useState(false)
  const lastQueryRef = useRef('')

  const searchPlayers = useCallback(
    async (q: string) => {
      if (q.length < 2) {
        setResults([])
        setShowDropdown(false)
        return
      }
      if (q === lastQueryRef.current) return
      lastQueryRef.current = q
      setLoading(true)
      setNoResults(false)
      try {
        const res = await fetch(
          `/api/players/search?q=${encodeURIComponent(q)}&category=${selectedCategory}`
        )
        if (res.ok) {
          const data = await res.json()
          const filtered = selectedLeague && selectedCategory === 'football'
            ? data.filter((p: SearchResult) => p.leagueId === selectedLeague)
            : data
          const finalResults = filtered.filter((p: SearchResult) => !guessedIds.includes(p.id))
          setResults(finalResults)
          setShowDropdown(true)
          setNoResults(finalResults.length === 0)
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false)
      }
    },
    [selectedCategory, selectedLeague, guessedIds]
  )

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => searchPlayers(query), 200)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query, searchPlayers])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (player: SearchResult) => {
    onGuess(player.id, `${player.name} ${player.surname}`, player.surname)
    setQuery('')
    setShowDropdown(false)
    setSelectedIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.max(prev - 1, -1))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      handleSelect(results[selectedIndex])
    } else if (e.key === 'Escape') {
      setShowDropdown(false)
      setSelectedIndex(-1)
    }
  }

  const positionLabel = (pos: string) => {
    if (selectedCategory === 'football') {
      const map: Record<string, string> = { FW: 'Forward', MF: 'Midfielder', DF: 'Defender', GK: 'Goalkeeper' }
      return map[pos] || pos
    }
    if (selectedCategory === 'cricketer') {
      const map: Record<string, string> = { BAT: 'Batsman', BOWL: 'Bowler', AR: 'All-Rounder', WK: 'Wicketkeeper' }
      return map[pos] || pos
    }
    return pos
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(-1)
            }}
            onFocus={() => {
              if (results.length > 0 || noResults) setShowDropdown(true)
            }}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={`Search ${selectedCategory === 'football' ? 'footballer' : selectedCategory === 'celeb' ? 'celebrity' : 'cricketer'}...`}
            className="w-full pl-10 pr-8 py-3 bg-[#1a1d27] border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 disabled:opacity-50 text-sm sm:text-base"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setShowDropdown(false)
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Autocomplete dropdown */}
      {showDropdown && (results.length > 0 || (noResults && !loading)) && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-[#1a1d27] border border-white/10 rounded-xl shadow-xl shadow-black/30 max-h-60 overflow-y-auto custom-scrollbar"
        >
          {results.length > 0 ? (
            results.map((player, i) => (
              <button
                key={player.id}
                onClick={() => handleSelect(player)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors ${
                  i === selectedIndex ? 'bg-white/10' : ''
                } ${i === 0 ? 'rounded-t-xl' : ''} ${i === results.length - 1 ? 'rounded-b-xl' : ''}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {player.name} {player.surname}
                  </div>
                  <div className="text-xs text-white/50 flex items-center gap-2 flex-wrap">
                    <img
                      src={`https://flagcdn.com/w20/${player.nationalityCode.toLowerCase()}.png`}
                      alt={player.nationality}
                      className="w-4 h-auto rounded-sm"
                    />
                    <span>{player.nationality}</span>
                    {player.club && <span>• {player.club}</span>}
                    <span>• {positionLabel(player.position)}</span>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="px-4 py-4 text-center text-white/50 text-sm">
              No {selectedCategory === 'football' ? 'footballers' : selectedCategory === 'celeb' ? 'celebrities' : 'cricketers'} found.
            </div>
          )}
        </div>
      )}

      {loading && query.length >= 2 && (
        <div className="absolute right-12 top-1/2 -translate-y-1/2">
          <div className="w-4 h-4 border-2 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
