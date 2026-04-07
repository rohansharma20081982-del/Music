"use client"

// ============================================
// Profile Page - Uses Backend Data
// ============================================
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { usePlayerStore } from '@/lib/store'
import { playlists, languages } from '@/lib/backend'
import { Button } from '@/components/ui/button'
import { User, Settings, LogOut, Music, Heart, Clock, Edit } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const { userName, preferredLanguages, favorites, recentlyPlayed, logout } = usePlayerStore()

  const selectedLanguages = languages.filter(l => preferredLanguages.includes(l))
  const totalListeningTime = recentlyPlayed.length * 3

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
        <div className="w-28 h-28 sm:w-32 sm:h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <User className="h-14 w-14 sm:h-16 sm:w-16 text-primary-foreground" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm text-muted-foreground mb-1">Profile</p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">{userName}</h1>
          <p className="text-muted-foreground">
            {favorites.length} liked songs • {recentlyPlayed.length} songs in history
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Edit className="h-4 w-4" />
          Edit Profile
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-card rounded-xl p-4 sm:p-6 text-center">
          <Music className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-primary" />
          <p className="text-2xl sm:text-3xl font-bold">{recentlyPlayed.length}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Songs Played</p>
        </div>
        <div className="bg-card rounded-xl p-4 sm:p-6 text-center">
          <Heart className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-primary" />
          <p className="text-2xl sm:text-3xl font-bold">{favorites.length}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Liked Songs</p>
        </div>
        <div className="bg-card rounded-xl p-4 sm:p-6 text-center">
          <Clock className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-primary" />
          <p className="text-2xl sm:text-3xl font-bold">{totalListeningTime}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Minutes</p>
        </div>
      </div>

      {/* Top Songs */}
      {favorites.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Your Top Songs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {favorites.slice(0, 4).map((song) => (
              <div key={song.id} className="bg-card rounded-lg p-3">
                <div className="relative aspect-square rounded-md overflow-hidden mb-3">
                  <Image src={song.coverUrl} alt={song.title} fill className="object-cover" />
                </div>
                <h3 className="font-semibold truncate text-sm">{song.title}</h3>
                <p className="text-muted-foreground text-xs truncate">{song.artist}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Playlists */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">Your Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/favorites"
            className="bg-gradient-to-br from-indigo-500/20 to-purple-600/20 rounded-lg p-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded flex items-center justify-center mb-3">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold">Liked Songs</h3>
            <p className="text-sm text-muted-foreground">{favorites.length} songs</p>
          </Link>
          {playlists.slice(0, 3).map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="bg-card rounded-lg p-4 hover:bg-secondary transition-colors"
            >
              <div className="relative w-12 h-12 rounded overflow-hidden mb-3">
                <Image src={playlist.coverUrl} alt={playlist.name} fill className="object-cover" />
              </div>
              <h3 className="font-semibold truncate">{playlist.name}</h3>
              <p className="text-sm text-muted-foreground">{playlist.songs.length} songs</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Language Preferences */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">Language Preferences</h2>
        <div className="flex flex-wrap gap-3">
          {selectedLanguages.length > 0 ? (
            selectedLanguages.map((lang) => (
              <div key={lang} className="flex items-center gap-2 bg-card rounded-full px-4 py-2">
                <span>{lang}</span>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No language preferences set</p>
          )}
          <Link href="/onboarding">
            <Button variant="outline" className="rounded-full">
              <Settings className="h-4 w-4 mr-2" />
              Change
            </Button>
          </Link>
        </div>
      </section>

      {/* Settings */}
      <section className="border-t border-border pt-6">
        <h2 className="text-xl font-bold mb-4">Settings</h2>
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 h-12">
            <Settings className="h-5 w-5" />
            Account Settings
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12 text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            Log Out
          </Button>
        </div>
      </section>
    </div>
  )
}
