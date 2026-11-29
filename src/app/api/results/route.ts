import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, playerId, category, date, guesses, guessCount, won, mode, revealedClue } = body

    if (!playerId || !category || !date || guessCount === undefined || won === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const gameResult = await db.gameResult.create({
      data: {
        userId: userId || null,
        playerId,
        category,
        date,
        guesses: JSON.stringify(guesses),
        guessCount,
        won,
        mode: mode || 'easy',
        revealedClue: revealedClue || false,
      },
    })

    return NextResponse.json({ id: gameResult.id })
  } catch (error) {
    console.error('Error saving result:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const category = searchParams.get('category') || 'football'

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const results = await db.gameResult.findMany({
      where: { userId, category },
      orderBy: { completedAt: 'desc' },
    })

    const totalPlayed = results.length
    const totalWon = results.filter((r) => r.won).length
    const winPercentage = totalPlayed > 0 ? Math.round((totalWon / totalPlayed) * 100) : 0

    // Calculate streak
    let currentStreak = 0
    let maxStreak = 0
    let streak = 0
    const sortedResults = [...results].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    )

    for (const result of sortedResults) {
      if (result.won) {
        streak++
        maxStreak = Math.max(maxStreak, streak)
      } else {
        streak = 0
      }
    }
    currentStreak = sortedResults.length > 0 && sortedResults[0].won ? streak : 0

    // Guess distribution
    const distribution: Record<number, number> = {}
    for (let i = 1; i <= 8; i++) {
      distribution[i] = 0
    }
    results
      .filter((r) => r.won)
      .forEach((r) => {
        if (distribution[r.guessCount] !== undefined) {
          distribution[r.guessCount]++
        }
      })

    return NextResponse.json({
      totalPlayed,
      totalWon,
      winPercentage,
      currentStreak,
      maxStreak,
      distribution,
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
