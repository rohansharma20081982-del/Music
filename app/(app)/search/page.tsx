"use client"

// ============================================
// Search Page - Uses Backend Data + Frontend Components
// ============================================
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { songs, artists, genres, getSongs } from '@/lib/backend'
import { SongCard, SongRow, GenreCard, genreColors } from '@/lib/frontend'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import type { Song, Artist } from '@/lib/backend'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const genreParam = searchParams.get('genre')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{ songs: Song[]; artists: Artist[] }>({ songs: [], artists: [] })
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (genreParam) {
      const genreSongs = getSongs({ genre: genreParam })
      setResults({ songs: genreSongs, artists: [] })
      setIsSearching(true)
    }
  }, [genreParam])

  useEffect(() => {
    if (query.trim()) {
      const q = query.toLowerCase()
      const matchedSongs = getSongs({ search: query })
      const matchedArtists = artists.filter(a => 
        a.name.toLowerCase().includes(q)
      )
      setResults({ songs: matchedSongs, artists: matchedArtists })
      setIsSearching(true)
    } else if (!genreParam) {
      setResults({ songs: [], artists: [] })
      setIsSearching(false)
    }
  }, [query, genreParam])

  const currentGenre = genreParam

  return (
    <div className="p-6">
      {/* Search Bar */}
      <div className="mb-8 max-w-lg">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search songs, artists, albums..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 h-12 text-base bg-secondary border-0"
          />
        </div>
      </div>

      {/* Genre Title */}
      {currentGenre && !query && (
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{currentGenre}</h1>
        </div>
      )}

      {/* Results */}
      {isSearching ? (
        <div>
          {/* Artists Results */}
          {results.artists.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4">Artists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.artists.map((artist) => (
                  <Link
                    key={artist.id}
                    href={`/artist/${artist.id}`}
                    className="group p-3 rounded-lg bg-secondary/30 hover:bg-secondary transition-colors"
                  >
                    <div className="relative w-full aspect-square rounded-full overflow-hidden mb-3">
                      <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover" />
                    </div>
                    <h3 className="font-semibold truncate text-center">{artist.name}</h3>
                    <p className="text-muted-foreground text-xs text-center mt-1">Artist</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Songs Results */}
          {results.songs.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4">Songs</h2>
              <div className="space-y-1">
                {results.songs.map((song, i) => (
                  <SongRow key={song.id} song={song} index={i} showIndex />
                ))}
              </div>
            </section>
          )}

          {results.songs.length === 0 && results.artists.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No results found for &quot;{query}&quot;</p>
            </div>
          )}
        </div>
      ) : (
        /* Browse All */
        <div>
          <h2 className="text-xl font-bold mb-4">Browse All</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {genres.map((genre) => (
              <GenreCard key={genre} genre={genre} color={genreColors[genre] || '#6366F1'} />
            ))}
          </div>

          {/* Top Songs */}
          <section className="mt-10">
            <h2 className="text-xl font-bold mb-4">Top Songs</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {songs.slice(0, 10).map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
