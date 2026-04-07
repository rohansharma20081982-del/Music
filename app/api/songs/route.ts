// ============================================
// API Route: /api/songs
// ============================================
import { NextRequest, NextResponse } from 'next/server'
import { getSongs, getSongById, getTrendingSongs, getSongsByGenre } from '@/lib/backend'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('q') || searchParams.get('search') || undefined
  const genre = searchParams.get('genre') || undefined
  const language = searchParams.get('language') || undefined
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined
  const id = searchParams.get('id')
  const trending = searchParams.get('trending')

  if (id) {
    const song = getSongById(id)
    return song 
      ? NextResponse.json(song)
      : NextResponse.json({ error: 'Song not found' }, { status: 404 })
  }

  if (trending) {
    return NextResponse.json({ songs: getTrendingSongs(limit || 10) })
  }

  if (genre && !search && !language) {
    return NextResponse.json({ songs: getSongsByGenre(genre) })
  }

  const songs = getSongs({ search, genre, language, limit })
  return NextResponse.json({ songs, total: songs.length })
}
