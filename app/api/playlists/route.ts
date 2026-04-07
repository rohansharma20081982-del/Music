// ============================================
// API Route: /api/playlists
// ============================================
import { NextRequest, NextResponse } from 'next/server'
import { getPlaylists, getPlaylistById } from '@/lib/backend'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (id) {
    const playlist = getPlaylistById(id)
    return playlist 
      ? NextResponse.json({ playlist, songs: playlist.songDetails })
      : NextResponse.json({ error: 'Playlist not found' }, { status: 404 })
  }

  return NextResponse.json({ playlists: getPlaylists() })
}
