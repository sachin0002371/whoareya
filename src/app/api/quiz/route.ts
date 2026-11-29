import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')
    const category = searchParams.get('category') || 'football'

    if (!date) {
      return NextResponse.json({ error: 'Date parameter is required' }, { status: 400 })
    }

    const dailyQuiz = await db.dailyQuiz.findUnique({
      where: {
        date_category: { date, category },
      },
      include: {
        player: true,
      },
    })

    if (!dailyQuiz) {
      return NextResponse.json({ error: 'No quiz found for this date and category' }, { status: 404 })
    }

    const player = dailyQuiz.player

    // Return player data WITHOUT revealing the name
    const quizData = {
      playerId: player.id,
      category: player.category,
      nationality: player.nationality,
      nationalityCode: player.nationalityCode,
      league: player.league,
      leagueId: player.leagueId,
      club: player.club,
      position: player.position,
      age: player.age,
      shirtNumber: player.shirtNumber,
      imageUrl: player.imageUrl,
      clue1: player.clue1,
      clue2: player.clue2,
      clue3: player.clue3,
    }

    return NextResponse.json(quizData)
  } catch (error) {
    console.error('Error fetching quiz:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
