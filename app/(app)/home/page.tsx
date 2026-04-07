"use client"

// ============================================
// Home Page - Uses Backend Data + Frontend Components
// ============================================
import Link from 'next/link'
import Image from 'next/image'
import { songs, playlists, genres, getSongById } from '@/lib/backend'
import { usePlayerStore } from '@/lib/store'
import { SongCard, GenreCard, genreColors } from '@/lib/frontend'
import { Play, ChevronRight } from 'lucide-react'

export default function HomePage() {
  const { userName, recentlyPlayed, playPlaylist } = usePlayerStore()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const trendingSongs = [...songs]
    .sort((a, b) => b.plays - a.plays)
    .slice(0, 8)

  return (
    <div className="p-6">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-balance">
          {getGreeting()}, {userName || 'there'}!
        </h1>
      </header>

      {/* Recently Played */}
      {recentlyPlayed.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Recently Played</h2>
            <Link href="/library" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {recentlyPlayed.slice(0, 6).map((song) => (
              <Link
                key={song.id}
                href={`/artist/${song.artistId}`}
                className="flex items-center gap-3 bg-secondary/50 hover:bg-secondary rounded-md overflow-hidden transition-colors group"
              >
                <div className="relative w-16 h-16 shrink-0">
                  <Image src={song.coverUrl} alt={song.title} fill className="object-cover" />
                </div>
                <span className="font-medium text-sm truncate pr-2">{song.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Popular Playlists */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Popular Playlists</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {playlists.slice(0, 4).map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="group p-4 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors"
            >
              <div className="relative aspect-square rounded-md overflow-hidden mb-3 shadow-lg">
                <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl">
                    <Play className="h-6 w-6 text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-semibold truncate">{playlist.name}</h3>
              <p className="text-muted-foreground text-sm truncate mt-1">{playlist.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Genre Hubs */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Browse by Genre</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {genres.slice(0, 5).map((genre) => (
            <GenreCard key={genre} genre={genre} color={genreColors[genre] || '#6366F1'} />
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Trending Now</h2>
          <Link href="/search" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            See all <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {trendingSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {/* More Playlists */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Made for You</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {playlists.slice(4).map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="group p-3 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors"
            >
              <div className="relative aspect-square rounded-md overflow-hidden mb-3 shadow-lg">
                <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl">
                    <Play className="h-6 w-6 text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-semibold truncate text-sm">{playlist.name}</h3>
              <p className="text-muted-foreground text-xs truncate mt-1">{playlist.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
