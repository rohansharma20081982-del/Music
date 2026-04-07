"use client"

// ============================================
// Favorites Page - Uses Frontend Components
// ============================================
import { usePlayerStore } from '@/lib/store'
import { SongRow } from '@/lib/frontend'
import { Button } from '@/components/ui/button'
import { Heart, Play, Clock, Shuffle } from 'lucide-react'

export default function FavoritesPage() {
  const { favorites, playPlaylist } = usePlayerStore()

  const handlePlayAll = () => {
    if (favorites.length > 0) {
      playPlaylist(favorites)
    }
  }

  const handleShuffle = () => {
    if (favorites.length > 0) {
      const shuffled = [...favorites].sort(() => Math.random() - 0.5)
      playPlaylist(shuffled)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-b from-indigo-600/30 to-background p-6 pb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
          <div className="w-40 h-40 sm:w-52 sm:h-52 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-2xl flex items-center justify-center">
            <Heart className="h-20 w-20 sm:h-24 sm:w-24 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Playlist</p>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">Liked Songs</h1>
            <p className="text-muted-foreground">{favorites.length} songs</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 py-4 flex items-center gap-4">
        <Button
          size="lg"
          className="rounded-full h-14 w-14"
          onClick={handlePlayAll}
          disabled={favorites.length === 0}
        >
          <Play className="h-6 w-6 ml-1" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10"
          onClick={handleShuffle}
          disabled={favorites.length === 0}
        >
          <Shuffle className="h-6 w-6" />
        </Button>
      </div>

      {/* Song List */}
      <div className="px-6">
        {/* Table Header */}
        <div className="hidden sm:grid grid-cols-[16px_4fr_3fr_minmax(60px,1fr)_40px] gap-4 px-4 py-2 border-b border-border text-muted-foreground text-sm">
          <span>#</span>
          <span>Title</span>
          <span>Album</span>
          <span className="flex justify-start">
            <Clock className="h-4 w-4" />
          </span>
          <span></span>
        </div>

        {/* Songs */}
        <div className="mt-2 space-y-1">
          {favorites.length > 0 ? (
            favorites.map((song, i) => (
              <SongRow key={song.id} song={song} index={i} showIndex />
            ))
          ) : (
            <div className="text-center py-16">
              <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No liked songs yet</h3>
              <p className="text-muted-foreground">Songs you like will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
