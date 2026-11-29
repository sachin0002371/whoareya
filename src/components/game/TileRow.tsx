'use client'

import { useEffect, useRef } from 'react'
import type { TileData } from '@/store/game-store'
import { ArrowUp, ArrowDown } from 'lucide-react'

function getFlagUrl(code: string): string {
  const c = code.toLowerCase()
  // Handle UK sub-countries for FlagCDN if needed, otherwise default to standard codes
  if (c === 'gb-eng') return 'https://flagcdn.com/w40/gb-eng.png'
  if (c === 'gb-sct') return 'https://flagcdn.com/w40/gb-sct.png'
  if (c === 'gb-wls') return 'https://flagcdn.com/w40/gb-wls.png'
  if (c === 'gb-nir') return 'https://flagcdn.com/w40/gb-nir.png'
  return `https://flagcdn.com/w40/${c}.png`
}

interface TileRowProps {
  playerName: string
  playerSurname: string
  tiles: TileData[]
  index: number
  category: string
}

export default function TileRow({ playerName, playerSurname, tiles, index, category }: TileRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (rowRef.current) {
      rowRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [])

  const getGridCols = () => {
    if (category === 'football') return 'grid-cols-3 sm:grid-cols-6'
    if (category === 'cricketer') return 'grid-cols-3 sm:grid-cols-5'
    return 'grid-cols-3'
  }

  return (
    <div
      ref={rowRef}
      className="flex flex-col gap-1 w-full animate-tile-row"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Player name at top */}
      <div className="w-full flex items-center justify-center bg-[#1a1d27] border border-white/10 rounded-lg px-2 py-1.5 shadow-sm">
        <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
          {playerName} {playerSurname}
        </span>
      </div>

      {/* Tile grids below */}
      <div className={`grid ${getGridCols()} gap-1 w-full`}>
        {tiles.map((tile, i) => (
          <div
            key={i}
            className={`flex flex-col items-center justify-center rounded-lg px-1 py-2 border transition-all duration-300 animate-tile-flip h-14 sm:h-16 ${
              tile.match
                ? 'bg-green-600 border-green-500 text-white shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                : 'bg-[#2a2d37] border-white/5 text-white/80'
            }`}
            style={{ animationDelay: `${index * 50 + i * 100}ms` }}
          >
            {tile.flagCode && (
              <div className="mb-1 shadow-sm overflow-hidden border border-white/5">
                <img
                  src={getFlagUrl(tile.flagCode)}
                  alt={tile.value}
                  className="w-7 sm:w-9 h-auto block object-cover"
                />
              </div>
            )}
            <span className="text-[9px] sm:text-[10px] font-medium text-white/40 uppercase mb-0.5 truncate w-full text-center px-1">
              {tile.label === 'Nationality' ? '' : tile.label}
            </span>
            <span className={`text-[10px] sm:text-xs font-bold leading-tight text-center line-clamp-1 ${tile.label === 'Nationality' ? 'mt-1' : ''}`}>
              {tile.value}
            </span>
            {tile.direction === 'up' && (
              <ArrowUp className="w-3 h-3 text-yellow-400 mt-0.5" />
            )}
            {tile.direction === 'down' && (
              <ArrowDown className="w-3 h-3 text-yellow-400 mt-0.5" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
