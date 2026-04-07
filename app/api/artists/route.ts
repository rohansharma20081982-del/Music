// ============================================
// API Route: /api/artists
// ============================================
import { NextRequest, NextResponse } from 'next/server'
import { getArtists, getArtistById, getRelatedArtists } from '@/lib/backend'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const related = searchParams.get('related')

  if (id) {
    if (related) {
      return NextResponse.json(getRelatedArtists(id))
    }
    const artist = getArtistById(id)
    return artist 
      ? NextResponse.json(artist)
      : NextResponse.json({ error: 'Artist not found' }, { status: 404 })
  }

  return NextResponse.json(getArtists())
}
