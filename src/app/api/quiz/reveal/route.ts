import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const playerId = searchParams.get('playerId')

    if (!playerId) {
      return NextResponse.json({ error: 'Player ID is required' }, { status: 400 })
    }

    const player = await db.player.findUnique({
      where: { id: playerId },
      select: { name: true, surname: true },
    })

    if (!player) {
      return NextResponse.json({ error: 'Player not found' }, { status: 404 })
    }

    return NextResponse.json({
      name: `${player.name} ${player.surname}`,
    })
  } catch (error) {
    console.error('Error revealing player:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
