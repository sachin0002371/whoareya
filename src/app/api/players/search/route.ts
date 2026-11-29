import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q') || ''
    const category = searchParams.get('category') || 'football'

    if (q.length < 2) {
      return NextResponse.json([])
    }

    // Search by surname OR full name
    const players = await db.player.findMany({
      where: {
        category,
        OR: [
          { surname: { contains: q, mode: 'insensitive' } },
          { name: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        name: true,
        surname: true,
        nationality: true,
        nationalityCode: true,
        league: true,
        leagueId: true,
        club: true,
        position: true,
        age: true,
        shirtNumber: true,
      },
      take: 12,
      orderBy: { surname: 'asc' },
    })

    return NextResponse.json(players)
  } catch (error) {
    console.error('Error searching players:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
