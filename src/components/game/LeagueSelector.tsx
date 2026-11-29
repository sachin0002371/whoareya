'use client'

import { useGameStore } from '@/store/game-store'

function countryCodeToFlag(code: string): string {
  if (code === 'gb-eng') return '🏴󠁧󠁢󠁥󠁮󠁧󠁿'
  if (code === 'gb-sct') return '🏴󠁧󠁢󠁳󠁣󠁴󠁿'
  if (code === 'gb-wls') return '🏴󠁧󠁢󠁷󠁬󠁳󠁿'
  if (code === 'gb-nir') return '🏴󠁧󠁢󠁮󠁩󠁲󠁿'
  const codePoints = code
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}

const leagues = [
  { id: null, label: 'Big 4', flag: '⚽' },
  { id: 'premier-league', label: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'la-liga', label: 'La Liga', flag: '🇪🇸' },
  { id: 'serie-a', label: 'Serie A', flag: '🇮🇹' },
  { id: 'ligue-1', label: 'Ligue 1', flag: '🇫🇷' },
]

export default function LeagueSelector() {
  const { selectedLeague, setLeague, selectedCategory } = useGameStore()

  if (selectedCategory !== 'football') return null

  return (
    <div className="flex gap-1.5 sm:gap-2 flex-wrap justify-center">
      {leagues.map((league) => (
        <button
          key={league.id ?? 'all'}
          onClick={() => setLeague(league.id)}
          className={`flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-tight transition-all duration-200 border ${
            selectedLeague === league.id
              ? 'bg-green-600 border-green-500 text-white shadow-md shadow-green-900/30'
              : 'bg-[#1a1d27] border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80'
          }`}
        >
          <span className="text-sm">{league.flag}</span>
          <span className="whitespace-nowrap">{league.label}</span>
        </button>
      ))}
    </div>
  )
}
