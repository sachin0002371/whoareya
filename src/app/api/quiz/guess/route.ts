import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface CompareRequest {
  guessPlayerId: string
  targetPlayerId: string
  category: string
}

export async function POST(request: NextRequest) {
  try {
    const body: CompareRequest = await request.json()
    const { guessPlayerId, targetPlayerId, category } = body

    if (!guessPlayerId || !targetPlayerId || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const [guessPlayer, targetPlayer] = await Promise.all([
      db.player.findUnique({ where: { id: guessPlayerId } }),
      db.player.findUnique({ where: { id: targetPlayerId } }),
    ])

    if (!guessPlayer || !targetPlayer) {
      return NextResponse.json({ error: 'Player not found' }, { status: 404 })
    }

    const correct = guessPlayer.id === targetPlayer.id
    let tiles: Array<{
      label: string
      value: string
      match: boolean
      direction?: 'up' | 'down' | null
      flagCode?: string
    }> = []

    if (category === 'football') {
      tiles = [
        {
          label: 'Nationality',
          value: guessPlayer.nationality,
          match: guessPlayer.nationalityCode === targetPlayer.nationalityCode,
          flagCode: guessPlayer.nationalityCode,
        },
        {
          label: 'League',
          value: guessPlayer.league || 'N/A',
          match: guessPlayer.leagueId === targetPlayer.leagueId,
        },
        {
          label: 'Club',
          value: guessPlayer.club || 'N/A',
          match: guessPlayer.club === targetPlayer.club,
        },
        {
          label: 'Position',
          value: guessPlayer.position,
          match: guessPlayer.position === targetPlayer.position,
        },
        {
          label: 'Age',
          value: String(guessPlayer.age),
          match: guessPlayer.age === targetPlayer.age,
          direction:
            guessPlayer.age === targetPlayer.age
              ? null
              : guessPlayer.age < targetPlayer.age
                ? 'up'
                : 'down',
        },
        {
          label: 'Shirt',
          value: guessPlayer.shirtNumber ? String(guessPlayer.shirtNumber) : 'N/A',
          match: guessPlayer.shirtNumber === targetPlayer.shirtNumber,
          direction:
            guessPlayer.shirtNumber === targetPlayer.shirtNumber || !guessPlayer.shirtNumber || !targetPlayer.shirtNumber
              ? null
              : guessPlayer.shirtNumber < targetPlayer.shirtNumber
                ? 'up'
                : 'down',
        },
      ]
    } else if (category === 'celeb') {
      tiles = [
        {
          label: 'Nationality',
          value: guessPlayer.nationality,
          match: guessPlayer.nationalityCode === targetPlayer.nationalityCode,
          flagCode: guessPlayer.nationalityCode,
        },
        {
          label: 'Profession',
          value: guessPlayer.position,
          match: guessPlayer.position === targetPlayer.position,
        },
        {
          label: 'Age',
          value: String(guessPlayer.age),
          match: guessPlayer.age === targetPlayer.age,
          direction:
            guessPlayer.age === targetPlayer.age
              ? null
              : guessPlayer.age < targetPlayer.age
                ? 'up'
                : 'down',
        },
      ]
    } else if (category === 'cricketer') {
      tiles = [
        {
          label: 'Nationality',
          value: guessPlayer.nationality,
          match: guessPlayer.nationalityCode === targetPlayer.nationalityCode,
          flagCode: guessPlayer.nationalityCode,
        },
        {
          label: 'IPL Team',
          value: guessPlayer.club || 'N/A',
          match: guessPlayer.club === targetPlayer.club,
        },
        {
          label: 'Position',
          value: guessPlayer.position,
          match: guessPlayer.position === targetPlayer.position,
        },
        {
          label: 'Age',
          value: String(guessPlayer.age),
          match: guessPlayer.age === targetPlayer.age,
          direction:
            guessPlayer.age === targetPlayer.age
              ? null
              : guessPlayer.age < targetPlayer.age
                ? 'up'
                : 'down',
        },
        {
          label: 'Shirt',
          value: guessPlayer.shirtNumber ? String(guessPlayer.shirtNumber) : 'N/A',
          match: guessPlayer.shirtNumber === targetPlayer.shirtNumber,
          direction:
            guessPlayer.shirtNumber === targetPlayer.shirtNumber || !guessPlayer.shirtNumber || !targetPlayer.shirtNumber
              ? null
              : guessPlayer.shirtNumber < targetPlayer.shirtNumber
                ? 'up'
                : 'down',
        },
      ]
    }

    return NextResponse.json({
      correct,
      tiles,
      guessPlayer: {
        id: guessPlayer.id,
        name: guessPlayer.name,
        surname: guessPlayer.surname,
      },
    })
  } catch (error) {
    console.error('Error comparing players:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
