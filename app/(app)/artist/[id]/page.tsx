"use client"

// ============================================
// Artist Page - Uses Backend Data + Frontend Components
// ============================================
import { use } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getArtistById, getRelatedArtists, formatPlays } from '@/lib/backend'
import { usePlayerStore } from '@/lib/store'
import { SongRow, ArtistCard } from '@/lib/frontend'
import { Button } from '@/components/ui/button'
import { Play, Shuffle, UserPlus, MoreHorizontal } from 'lucide-react'

export default function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const artistData = getArtistById(id)
  const { playPlaylist } = usePlayerStore()

  if (!artistData) {
    notFound()
  }

  const { songDetails: artistSongs, ...artist } = artistData
  const relatedArtists = getRelatedArtists(id)

  const handlePlayAll = () => {
    if (artistSongs.length > 0) {
      playPlaylist(artistSongs)
    }
  }

  return (
    <div>
      {/* Hero Header */}
      <div className="relative h-64 sm:h-80 bg-gradient-to-b from-primary/30 to-background">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col sm:flex-row items-start sm:items-end gap-6">
          <div className="relative w-32 h-32 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-2xl">
            <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover" />
          </div>
          <div className="pb-2">
            <p className="text-sm font-medium mb-1 flex items-center gap-2">
              <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              </span>
              Verified Artist
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold mb-2 sm:mb-4">{artist.name}</h1>
            <p className="text-muted-foreground">{artist.followers} followers</p>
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
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <Shuffle className="h-6 w-6" />
        </Button>
        <Button variant="outline" className="rounded-full">
          <UserPlus className="h-4 w-4 mr-2" />
          Follow
        </Button>
      </div>

      {/* Popular Songs */}
      <section className="px-6 mb-10">
        <h2 className="text-xl font-bold mb-4">Popular</h2>
        <div className="space-y-1">
          {artistSongs.slice(0, 5).map((song, i) => (
            <SongRow key={song.id} song={song} index={i} showIndex showAlbum={false} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="px-6 mb-10">
        <h2 className="text-xl font-bold mb-4">About</h2>
        <div className="bg-secondary/30 rounded-lg p-6 max-w-2xl">
          <p className="text-muted-foreground mb-4">
            {artist.name} is a {artist.genre} artist with {artist.followers} followers.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-secondary rounded-full text-sm">{artist.genre}</span>
          </div>
        </div>
      </section>

      {/* Related Artists */}
      {relatedArtists.length > 0 && (
        <section className="px-6 mb-10">
          <h2 className="text-xl font-bold mb-4">Fans also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {relatedArtists.map((relArtist) => (
              <ArtistCard key={relArtist.id} artist={relArtist} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
