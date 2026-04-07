"use client"

// ============================================
// Playlist Page - Uses Backend Data + Frontend Components
// ============================================
import { use } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getPlaylistById } from '@/lib/backend'
import { usePlayerStore } from '@/lib/store'
import { SongRow } from '@/lib/frontend'
import { Button } from '@/components/ui/button'
import { Play, Shuffle, Heart, Clock } from 'lucide-react'

export default function PlaylistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const playlistData = getPlaylistById(id)
  const { playPlaylist } = usePlayerStore()

  if (!playlistData) {
    notFound()
  }

  const { songDetails: playlistSongs, ...playlist } = playlistData

  const handlePlayAll = () => {
    if (playlistSongs.length > 0) {
      playPlaylist(playlistSongs)
    }
  }

  const handleShuffle = () => {
    if (playlistSongs.length > 0) {
      const shuffled = [...playlistSongs].sort(() => Math.random() - 0.5)
      playPlaylist(shuffled)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/20 to-background p-6 pb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-lg overflow-hidden shadow-2xl">
            <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover" />
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Playlist</p>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">{playlist.name}</h1>
            <p className="text-muted-foreground mb-2">{playlist.description}</p>
            <p className="text-sm">
              <span className="font-medium">{playlist.createdBy}</span>
              {' • '}
              {playlist.songs.length} songs
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 py-4 flex items-center gap-4">
        <Button
          size="lg"
          className="rounded-full h-14 w-14"
          onClick={handlePlayAll}
        >
          <Play className="h-6 w-6 ml-1" />
        </Button>
        <Button variant="ghost" size="icon" className="h-10 w-10" onClick={handleShuffle}>
          <Shuffle className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <Heart className="h-6 w-6" />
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
          {playlistSongs.map((song, i) => (
            <SongRow key={song.id} song={song} index={i} showIndex />
          ))}
        </div>
      </div>
    </div>
  )
}
