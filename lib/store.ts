// ============================================
// CLIENT STATE - Music Player Store (Zustand)
// ============================================
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Song } from './backend'

interface PlayerState {
  currentSong: Song | null
  currentIndex: number
  queue: Song[]
  isPlaying: boolean
  volume: number
  progress: number
  duration: number
  shuffle: boolean
  repeat: 'none' | 'one' | 'all'
  favorites: Song[]
  recentlyPlayed: Song[]
  preferredLanguages: string[]
  isLoggedIn: boolean
  userName: string
  
  // Actions
  playSong: (song: Song) => void
  setIsPlaying: (playing: boolean) => void
  setVolume: (volume: number) => void
  setProgress: (progress: number) => void
  setDuration: (duration: number) => void
  playNext: () => void
  playPrevious: () => void
  toggleShuffle: () => void
  toggleRepeat: () => void
  addToQueue: (song: Song) => void
  clearQueue: () => void
  toggleFavorite: (song: Song) => void
  setPreferredLanguages: (languages: string[]) => void
  login: (name: string) => void
  logout: () => void
  playPlaylist: (songs: Song[]) => void
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      currentSong: null,
      currentIndex: 0,
      queue: [],
      isPlaying: false,
      volume: 70,
      progress: 0,
      duration: 0,
      shuffle: false,
      repeat: 'none',
      favorites: [],
      recentlyPlayed: [],
      preferredLanguages: [],
      isLoggedIn: false,
      userName: '',

      playSong: (song) => {
        const { recentlyPlayed, queue } = get()
        const newIndex = queue.findIndex(s => s.id === song.id)
        set({ 
          currentSong: song, 
          currentIndex: newIndex >= 0 ? newIndex : 0,
          isPlaying: true, 
          progress: 0,
          recentlyPlayed: [song, ...recentlyPlayed.filter(s => s.id !== song.id)].slice(0, 20)
        })
      },

      setIsPlaying: (playing) => set({ isPlaying: playing }),

      setVolume: (volume) => set({ volume }),

      setProgress: (progress) => set({ progress }),

      setDuration: (duration) => set({ duration }),

      playNext: () => {
        const { queue, currentIndex, shuffle, repeat } = get()
        if (queue.length === 0) return
        
        let nextIndex = currentIndex
        if (shuffle) {
          nextIndex = Math.floor(Math.random() * queue.length)
        } else {
          nextIndex = (currentIndex + 1) % queue.length
        }
        
        const nextSong = queue[nextIndex]
        if (nextSong) {
          set({ currentIndex: nextIndex })
          get().playSong(nextSong)
        }
      },

      playPrevious: () => {
        const { queue, currentIndex, progress } = get()
        if (progress > 5) {
          set({ progress: 0 })
          return
        }
        
        if (queue.length === 0) return
        
        const prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1
        const prevSong = queue[prevIndex]
        if (prevSong) {
          set({ currentIndex: prevIndex })
          get().playSong(prevSong)
        }
      },

      toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),

      toggleRepeat: () => set((state) => ({ 
        repeat: state.repeat === 'none' ? 'all' : state.repeat === 'all' ? 'one' : 'none'
      })),

      addToQueue: (song) => set((state) => ({ 
        queue: [...state.queue, song] 
      })),

      clearQueue: () => set({ queue: [] }),

      toggleFavorite: (song) => set((state) => ({
        favorites: state.favorites.some(f => f.id === song.id)
          ? state.favorites.filter(f => f.id !== song.id)
          : [...state.favorites, song]
      })),

      setPreferredLanguages: (languages) => set({ preferredLanguages: languages }),

      login: (name) => set({ isLoggedIn: true, userName: name }),

      logout: () => set({ isLoggedIn: false, userName: '', preferredLanguages: [] }),

      playPlaylist: (songs) => {
        if (songs.length > 0) {
          set({ queue: songs, currentIndex: 0 })
          get().playSong(songs[0])
        }
      },
    }),
    {
      name: 'melodywave-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        recentlyPlayed: state.recentlyPlayed,
        preferredLanguages: state.preferredLanguages,
        isLoggedIn: state.isLoggedIn,
        userName: state.userName,
        volume: state.volume,
      }),
    }
  )
)
