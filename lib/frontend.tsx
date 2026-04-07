'use client'

// ============================================
// FRONTEND - All UI Components
// ============================================

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'
import { usePlayerStore } from '@/lib/store'
import type { Song, Artist, Playlist } from '@/lib/backend'
import {
  Home,
  Search,
  Library,
  Heart,
  Plus,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Repeat1,
  Music,
  Clock,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  User,
  Settings,
  LogOut,
} from 'lucide-react'

// ============================================
// Sidebar Component
// ============================================
export function Sidebar() {
  const pathname = usePathname()
  const { favorites, recentlyPlayed } = usePlayerStore()

  const navItems = [
    { href: '/home', icon: Home, label: 'Home' },
    { href: '/search', icon: Search, label: 'Search' },
    { href: '/library', icon: Library, label: 'Your Library' },
    { href: '/favorites', icon: Heart, label: 'Liked Songs' },
  ]

  return (
    <aside className="hidden md:flex w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Music className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">MelodyWave</span>
        </Link>
      </div>

      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-sidebar-accent text-sidebar-primary'
                    : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {item.href === '/favorites' && favorites.length > 0 && (
                  <span className="ml-auto text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-6 border-t border-sidebar-border">
          <div className="flex items-center justify-between px-3 mb-3">
            <span className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
              Recently Played
            </span>
          </div>
          <ul className="space-y-1">
            {recentlyPlayed.slice(0, 5).map((song) => (
              <li key={song.id}>
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 cursor-pointer">
                  <div className="w-8 h-8 rounded overflow-hidden bg-muted flex-shrink-0">
                    <Image src={song.coverUrl} alt={song.title} width={32} height={32} className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sidebar-foreground">{song.title}</p>
                    <p className="truncate text-xs text-sidebar-foreground/50">{song.artist}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Link href="/profile">
          <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-sidebar-foreground">
            <User className="w-5 h-5" />
            Profile
          </Button>
        </Link>
      </div>
    </aside>
  )
}

// ============================================
// Header Component
// ============================================
export function Header() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary/50"
          onClick={() => router.back()}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary/50"
          onClick={() => router.forward()}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Link href="/profile">
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </header>
  )
}

// ============================================
// Mobile Navigation Component
// ============================================
export function MobileNav() {
  const pathname = usePathname()

  const navItems = [
    { href: '/home', icon: Home, label: 'Home' },
    { href: '/search', icon: Search, label: 'Search' },
    { href: '/library', icon: Library, label: 'Library' },
    { href: '/favorites', icon: Heart, label: 'Liked' },
    { href: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <nav className="md:hidden fixed bottom-[72px] left-0 right-0 bg-background border-t border-border z-40">
      <ul className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 text-xs transition-colors',
                pathname === item.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// ============================================
// Music Player Component
// ============================================
export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    volume,
    progress,
    shuffle,
    repeat,
    queue,
    currentIndex,
    setIsPlaying,
    setVolume,
    setProgress,
    toggleShuffle,
    toggleRepeat,
    playNext,
    playPrevious,
  } = usePlayerStore()

  const [isMuted, setIsMuted] = useState(false)
  const [prevVolume, setPrevVolume] = useState(volume)

  const toggleMute = () => {
    if (isMuted) {
      setVolume(prevVolume)
    } else {
      setPrevVolume(volume)
      setVolume(0)
    }
    setIsMuted(!isMuted)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Simulate progress
  useEffect(() => {
    if (!isPlaying || !currentSong) return

    const interval = setInterval(() => {
      setProgress(Math.min(progress + 1, 100))
    }, 1000)

    return () => clearInterval(interval)
  }, [isPlaying, currentSong, progress, setProgress])

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-[72px] bg-card border-t border-border flex items-center justify-center text-muted-foreground">
        <Music className="w-5 h-5 mr-2" />
        Select a song to play
      </div>
    )
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[72px] md:h-[90px] bg-card border-t border-border z-50">
      <div className="h-full max-w-screen-2xl mx-auto px-4 flex items-center gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-3 w-1/4 min-w-0">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded overflow-hidden bg-muted flex-shrink-0">
            <Image src={currentSong.coverUrl} alt={currentSong.title} width={56} height={56} className="object-cover" />
          </div>
          <div className="min-w-0 hidden sm:block">
            <p className="font-medium truncate text-foreground">{currentSong.title}</p>
            <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              variant="ghost"
              size="icon"
              className={cn('hidden md:flex', shuffle && 'text-primary')}
              onClick={toggleShuffle}
            >
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={playPrevious}>
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-foreground text-background hover:bg-foreground/90"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={playNext}>
              <SkipForward className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('hidden md:flex', repeat !== 'none' && 'text-primary')}
              onClick={toggleRepeat}
            >
              {repeat === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md hidden md:flex items-center gap-2 text-xs text-muted-foreground">
            <span>{formatTime((progress / 100) * 225)}</span>
            <Slider
              value={[progress]}
              max={100}
              step={1}
              className="flex-1"
              onValueChange={(value) => setProgress(value[0])}
            />
            <span>{currentSong.duration}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="w-1/4 hidden md:flex items-center justify-end gap-2">
          <Button variant="ghost" size="icon" onClick={toggleMute}>
            {volume === 0 || isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={100}
            step={1}
            className="w-24"
            onValueChange={(value) => {
              setVolume(value[0])
              setIsMuted(false)
            }}
          />
        </div>
      </div>
    </div>
  )
}

// ============================================
// Song Card Component
// ============================================
interface SongCardProps {
  song: Song
  showArtist?: boolean
}

export function SongCard({ song, showArtist = true }: SongCardProps) {
  const { playSong, currentSong, isPlaying, setIsPlaying } = usePlayerStore()
  const isCurrentSong = currentSong?.id === song.id

  const handleClick = () => {
    if (isCurrentSong) {
      setIsPlaying(!isPlaying)
    } else {
      playSong(song)
    }
  }

  return (
    <div
      className="group relative p-4 rounded-lg bg-card hover:bg-secondary/50 transition-colors cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative aspect-square mb-4 rounded-md overflow-hidden">
        <Image
          src={song.coverUrl}
          alt={song.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button size="icon" className="w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg">
            {isCurrentSong && isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </Button>
        </div>
      </div>
      <h3 className="font-semibold truncate text-card-foreground">{song.title}</h3>
      {showArtist && (
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
      )}
    </div>
  )
}

// ============================================
// Song Row Component
// ============================================
interface SongRowProps {
  song: Song
  index?: number
  showIndex?: boolean
  showAlbum?: boolean
}

export function SongRow({ song, index = 0, showIndex = true, showAlbum = true }: SongRowProps) {
  const { playSong, currentSong, isPlaying, setIsPlaying, toggleFavorite, favorites } = usePlayerStore()
  const isCurrentSong = currentSong?.id === song.id
  const isFavorite = favorites.some(f => f.id === song.id)

  const handlePlay = () => {
    if (isCurrentSong) {
      setIsPlaying(!isPlaying)
    } else {
      playSong(song)
    }
  }

  return (
    <div
      className={cn(
        'group grid gap-4 px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors',
        showAlbum ? 'grid-cols-[16px_4fr_3fr_minmax(60px,1fr)_40px]' : 'grid-cols-[16px_4fr_minmax(60px,1fr)_40px]',
        isCurrentSong && 'bg-secondary/30'
      )}
    >
      {/* Index / Play */}
      <div className="flex items-center justify-center">
        {showIndex && (
          <span className={cn('text-sm text-muted-foreground group-hover:hidden', isCurrentSong && 'text-primary')}>
            {isCurrentSong && isPlaying ? (
              <Music className="w-4 h-4 text-primary animate-pulse" />
            ) : (
              index + 1
            )}
          </span>
        )}
        <button
          className="hidden group-hover:block text-foreground"
          onClick={handlePlay}
        >
          {isCurrentSong && isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      {/* Song Info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded overflow-hidden bg-muted flex-shrink-0">
          <Image src={song.coverUrl} alt={song.title} width={40} height={40} className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className={cn('font-medium truncate', isCurrentSong && 'text-primary')}>{song.title}</p>
          <Link href={`/artist/${song.artistId}`} className="text-sm text-muted-foreground hover:underline truncate block">
            {song.artist}
          </Link>
        </div>
      </div>

      {/* Album */}
      {showAlbum && (
        <div className="flex items-center min-w-0">
          <span className="text-sm text-muted-foreground truncate">{song.album}</span>
        </div>
      )}

      {/* Duration */}
      <div className="flex items-center">
        <span className="text-sm text-muted-foreground">{song.duration}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center">
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(song)
          }}
          className={cn(
            'opacity-0 group-hover:opacity-100 transition-opacity',
            isFavorite && 'opacity-100'
          )}
        >
          <Heart className={cn('w-4 h-4', isFavorite ? 'fill-primary text-primary' : 'text-muted-foreground')} />
        </button>
      </div>
    </div>
  )
}

// ============================================
// Artist Card Component
// ============================================
interface ArtistCardProps {
  artist: Artist
}

export function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link href={`/artist/${artist.id}`}>
      <div className="group p-4 rounded-lg bg-card hover:bg-secondary/50 transition-colors cursor-pointer">
        <div className="relative aspect-square mb-4 rounded-full overflow-hidden">
          <Image
            src={artist.imageUrl}
            alt={artist.name}
            fill
            className="object-cover"
          />
        </div>
        <h3 className="font-semibold text-center truncate text-card-foreground">{artist.name}</h3>
        <p className="text-sm text-muted-foreground text-center">{artist.followers} followers</p>
      </div>
    </Link>
  )
}

// ============================================
// Playlist Card Component
// ============================================
interface PlaylistCardProps {
  playlist: Playlist
}

export function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link href={`/playlist/${playlist.id}`}>
      <div className="group relative p-4 rounded-lg bg-card hover:bg-secondary/50 transition-colors cursor-pointer">
        <div className="relative aspect-square mb-4 rounded-md overflow-hidden">
          <Image
            src={playlist.coverUrl}
            alt={playlist.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button size="icon" className="w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg">
              <Play className="w-6 h-6 ml-1" />
            </Button>
          </div>
        </div>
        <h3 className="font-semibold truncate text-card-foreground">{playlist.name}</h3>
        <p className="text-sm text-muted-foreground truncate">{playlist.description}</p>
      </div>
    </Link>
  )
}

// ============================================
// Genre Card Component
// ============================================
interface GenreCardProps {
  genre: string
  color: string
}

export function GenreCard({ genre, color }: GenreCardProps) {
  return (
    <Link href={`/search?genre=${genre}`}>
      <div
        className="relative h-32 rounded-lg overflow-hidden cursor-pointer"
        style={{ backgroundColor: color }}
      >
        <div className="absolute inset-0 p-4">
          <h3 className="text-xl font-bold text-white">{genre}</h3>
        </div>
      </div>
    </Link>
  )
}

// Genre colors
export const genreColors: Record<string, string> = {
  'Pop': '#8B5CF6',
  'Hip-Hop': '#F59E0B',
  'EDM': '#06B6D4',
  'Bollywood': '#EC4899',
  'K-Pop': '#10B981',
  'Latin': '#EF4444',
  'Rock': '#6366F1',
  'Phonk': '#1F2937',
}
