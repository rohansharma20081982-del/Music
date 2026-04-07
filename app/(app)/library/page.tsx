"use client"

// ============================================
// Library Page - Uses Backend Data + Frontend Components
// ============================================
import Link from 'next/link'
import Image from 'next/image'
import { playlists } from '@/lib/backend'
import { usePlayerStore } from '@/lib/store'
import { SongRow } from '@/lib/frontend'
import { Heart, Clock, Music } from 'lucide-react'

export default function LibraryPage() {
  const { favorites, recentlyPlayed } = usePlayerStore()

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">Your Library</h1>

      {/* Quick Access */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <Link
          href="/favorites"
          className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-500/20 to-purple-600/20 rounded-lg hover:from-indigo-500/30 hover:to-purple-600/30 transition-colors"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded flex items-center justify-center">
            <Heart className="h-7 w-7 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">Liked Songs</h3>
            <p className="text-sm text-muted-foreground">{favorites.length} songs</p>
          </div>
        </Link>

        <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
          <div className="w-14 h-14 bg-secondary rounded flex items-center justify-center">
            <Clock className="h-7 w-7 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold">Recently Played</h3>
            <p className="text-sm text-muted-foreground">{recentlyPlayed.length} songs</p>
          </div>
        </div>
      </div>

      {/* Playlists */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {playlists.map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="group p-3 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors"
            >
              <div className="relative aspect-square rounded-md overflow-hidden mb-3 shadow-lg">
                <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover" />
              </div>
              <h3 className="font-semibold truncate text-sm">{playlist.name}</h3>
              <p className="text-muted-foreground text-xs truncate mt-1">{playlist.songs.length} songs</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent History */}
      {recentlyPlayed.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Listening History</h2>
          <div className="space-y-1">
            {recentlyPlayed.slice(0, 10).map((song, i) => (
              <SongRow key={`${song.id}-${i}`} song={song} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {favorites.length === 0 && recentlyPlayed.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center">
            <Music className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Your library is empty</h3>
          <p className="text-muted-foreground">Start listening to music to build your library</p>
        </div>
      )}
    </div>
  )
}
