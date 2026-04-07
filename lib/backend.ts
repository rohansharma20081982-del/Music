// ============================================
// BACKEND - All API Logic and Data Operations
// ============================================

// Types
export interface Song {
  id: string
  title: string
  artist: string
  artistId: string
  album: string
  duration: string
  coverUrl: string
  audioUrl: string
  genre: string
  language: string
  plays: number
  liked?: boolean
}

export interface Artist {
  id: string
  name: string
  imageUrl: string
  followers: string
  genre: string
  songs: string[]
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverUrl: string
  songs: string[]
  createdBy: string
}

// Sample Data - Songs Database
export const songs: Song[] = [
  // Pop - English
  { id: '1', title: 'Midnight Dreams', artist: 'Luna Star', artistId: 'a1', album: 'Starlight', duration: '3:45', coverUrl: 'https://picsum.photos/seed/song1/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 2500000 },
  { id: '2', title: 'Electric Hearts', artist: 'Luna Star', artistId: 'a1', album: 'Starlight', duration: '4:02', coverUrl: 'https://picsum.photos/seed/song2/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 1800000 },
  { id: '3', title: 'Summer Vibes', artist: 'The Waves', artistId: 'a2', album: 'Ocean Drive', duration: '3:22', coverUrl: 'https://picsum.photos/seed/song3/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 3200000 },
  { id: '4', title: 'Dancing Lights', artist: 'The Waves', artistId: 'a2', album: 'Ocean Drive', duration: '3:58', coverUrl: 'https://picsum.photos/seed/song4/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 2100000 },
  { id: '5', title: 'Golden Hour', artist: 'Aria Rose', artistId: 'a3', album: 'Sunset', duration: '4:15', coverUrl: 'https://picsum.photos/seed/song5/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 4500000 },
  
  // Hip-Hop - English
  { id: '6', title: 'Street Dreams', artist: 'MC Thunder', artistId: 'a4', album: 'Urban Tales', duration: '3:33', coverUrl: 'https://picsum.photos/seed/song6/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 5200000 },
  { id: '7', title: 'Rise Up', artist: 'MC Thunder', artistId: 'a4', album: 'Urban Tales', duration: '4:10', coverUrl: 'https://picsum.photos/seed/song7/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 3800000 },
  { id: '8', title: 'City Nights', artist: 'DJ Blaze', artistId: 'a5', album: 'Neon Streets', duration: '3:45', coverUrl: 'https://picsum.photos/seed/song8/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 2900000 },
  { id: '9', title: 'Money Moves', artist: 'King Flow', artistId: 'a6', album: 'Empire', duration: '3:28', coverUrl: 'https://picsum.photos/seed/song9/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 6100000 },
  { id: '10', title: 'Legacy', artist: 'King Flow', artistId: 'a6', album: 'Empire', duration: '4:22', coverUrl: 'https://picsum.photos/seed/song10/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 4200000 },
  
  // EDM - English
  { id: '11', title: 'Drop the Bass', artist: 'Neon Pulse', artistId: 'a7', album: 'Electric Dreams', duration: '4:30', coverUrl: 'https://picsum.photos/seed/song11/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 7800000 },
  { id: '12', title: 'Rave Night', artist: 'Neon Pulse', artistId: 'a7', album: 'Electric Dreams', duration: '5:15', coverUrl: 'https://picsum.photos/seed/song12/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 5600000 },
  { id: '13', title: 'Euphoria', artist: 'Synthwave', artistId: 'a8', album: 'Retro Future', duration: '4:45', coverUrl: 'https://picsum.photos/seed/song13/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 4300000 },
  { id: '14', title: 'Cosmic Journey', artist: 'Synthwave', artistId: 'a8', album: 'Retro Future', duration: '6:00', coverUrl: 'https://picsum.photos/seed/song14/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 3200000 },
  { id: '15', title: 'Festival Anthem', artist: 'Bass Nation', artistId: 'a9', album: 'Main Stage', duration: '3:55', coverUrl: 'https://picsum.photos/seed/song15/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 8900000 },
  
  // Bollywood - Hindi
  { id: '16', title: 'Dil Ki Dhadkan', artist: 'Raj Kapoor', artistId: 'a10', album: 'Ishq', duration: '4:20', coverUrl: 'https://picsum.photos/seed/song16/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 12000000 },
  { id: '17', title: 'Pyaar Ka Safar', artist: 'Raj Kapoor', artistId: 'a10', album: 'Ishq', duration: '5:10', coverUrl: 'https://picsum.photos/seed/song17/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 9500000 },
  { id: '18', title: 'Tumse Milke', artist: 'Priya Sharma', artistId: 'a11', album: 'Mohabbat', duration: '4:45', coverUrl: 'https://picsum.photos/seed/song18/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 8700000 },
  { id: '19', title: 'Aashiqui', artist: 'Priya Sharma', artistId: 'a11', album: 'Mohabbat', duration: '4:30', coverUrl: 'https://picsum.photos/seed/song19/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 7200000 },
  { id: '20', title: 'Rang De', artist: 'Arijit Voice', artistId: 'a12', album: 'Colors', duration: '3:55', coverUrl: 'https://picsum.photos/seed/song20/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 15000000 },
  
  // K-Pop - Korean
  { id: '21', title: 'Shine Bright', artist: 'StarLight', artistId: 'a13', album: 'Galaxy', duration: '3:30', coverUrl: 'https://picsum.photos/seed/song21/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 25000000 },
  { id: '22', title: 'Dance All Night', artist: 'StarLight', artistId: 'a13', album: 'Galaxy', duration: '3:45', coverUrl: 'https://picsum.photos/seed/song22/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 18000000 },
  { id: '23', title: 'Love Signal', artist: 'Pink Roses', artistId: 'a14', album: 'First Love', duration: '3:20', coverUrl: 'https://picsum.photos/seed/song23/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 22000000 },
  { id: '24', title: 'Heartbeat', artist: 'Pink Roses', artistId: 'a14', album: 'First Love', duration: '3:55', coverUrl: 'https://picsum.photos/seed/song24/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 19500000 },
  { id: '25', title: 'Forever Young', artist: 'Seoul Boys', artistId: 'a15', album: 'Youth', duration: '4:10', coverUrl: 'https://picsum.photos/seed/song25/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 30000000 },
  
  // Latin - Spanish
  { id: '26', title: 'Baila Conmigo', artist: 'Carlos Rhythm', artistId: 'a16', album: 'Fiesta', duration: '3:40', coverUrl: 'https://picsum.photos/seed/song26/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 8500000 },
  { id: '27', title: 'Corazon', artist: 'Carlos Rhythm', artistId: 'a16', album: 'Fiesta', duration: '4:05', coverUrl: 'https://picsum.photos/seed/song27/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 6200000 },
  { id: '28', title: 'Fuego', artist: 'Maria Sol', artistId: 'a17', album: 'Caliente', duration: '3:25', coverUrl: 'https://picsum.photos/seed/song28/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 9800000 },
  { id: '29', title: 'Amor Eterno', artist: 'Maria Sol', artistId: 'a17', album: 'Caliente', duration: '4:15', coverUrl: 'https://picsum.photos/seed/song29/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 7400000 },
  { id: '30', title: 'Viva La Vida', artist: 'Los Reyes', artistId: 'a18', album: 'Celebration', duration: '3:50', coverUrl: 'https://picsum.photos/seed/song30/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 11000000 },
  
  // Rock - English
  { id: '31', title: 'Thunder Road', artist: 'Iron Storm', artistId: 'a19', album: 'Highway', duration: '4:50', coverUrl: 'https://picsum.photos/seed/song31/300/300', audioUrl: '', genre: 'Rock', language: 'English', plays: 4800000 },
  { id: '32', title: 'Rebel Heart', artist: 'Iron Storm', artistId: 'a19', album: 'Highway', duration: '5:20', coverUrl: 'https://picsum.photos/seed/song32/300/300', audioUrl: '', genre: 'Rock', language: 'English', plays: 3600000 },
  { id: '33', title: 'Breaking Free', artist: 'The Outcasts', artistId: 'a20', album: 'Revolution', duration: '4:30', coverUrl: 'https://picsum.photos/seed/song33/300/300', audioUrl: '', genre: 'Rock', language: 'English', plays: 5200000 },
  { id: '34', title: 'Wildfire', artist: 'The Outcasts', artistId: 'a20', album: 'Revolution', duration: '4:15', coverUrl: 'https://picsum.photos/seed/song34/300/300', audioUrl: '', genre: 'Rock', language: 'English', plays: 4100000 },
  { id: '35', title: 'Legends Never Die', artist: 'Phoenix Rising', artistId: 'a21', album: 'Immortal', duration: '5:00', coverUrl: 'https://picsum.photos/seed/song35/300/300', audioUrl: '', genre: 'Rock', language: 'English', plays: 7500000 },
  
  // Phonk - English
  { id: '36', title: 'Drift King', artist: 'Dark Rider', artistId: 'a22', album: 'Nightfall', duration: '2:45', coverUrl: 'https://picsum.photos/seed/song36/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 15000000 },
  { id: '37', title: 'Murder in My Mind', artist: 'Dark Rider', artistId: 'a22', album: 'Nightfall', duration: '2:30', coverUrl: 'https://picsum.photos/seed/song37/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 22000000 },
  { id: '38', title: 'Speed Demon', artist: 'Shadow Bass', artistId: 'a23', album: 'Velocity', duration: '3:00', coverUrl: 'https://picsum.photos/seed/song38/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 18000000 },
  { id: '39', title: 'Night Drive', artist: 'Shadow Bass', artistId: 'a23', album: 'Velocity', duration: '2:55', coverUrl: 'https://picsum.photos/seed/song39/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 12000000 },
  { id: '40', title: 'Demon Time', artist: 'KORDHELL', artistId: 'a24', album: 'MURDER', duration: '2:20', coverUrl: 'https://picsum.photos/seed/song40/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 35000000 },
  
  // Additional mixed songs
  { id: '41', title: 'Neon Lights', artist: 'Luna Star', artistId: 'a1', album: 'Starlight', duration: '3:55', coverUrl: 'https://picsum.photos/seed/song41/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 2200000 },
  { id: '42', title: 'Paradise', artist: 'The Waves', artistId: 'a2', album: 'Ocean Drive', duration: '4:10', coverUrl: 'https://picsum.photos/seed/song42/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 2800000 },
  { id: '43', title: 'Hustle Hard', artist: 'MC Thunder', artistId: 'a4', album: 'Urban Tales', duration: '3:40', coverUrl: 'https://picsum.photos/seed/song43/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 3100000 },
  { id: '44', title: 'Zindagi', artist: 'Arijit Voice', artistId: 'a12', album: 'Colors', duration: '4:35', coverUrl: 'https://picsum.photos/seed/song44/300/300', audioUrl: '', genre: 'Bollywood', language: 'Hindi', plays: 11000000 },
  { id: '45', title: 'Magic', artist: 'StarLight', artistId: 'a13', album: 'Galaxy', duration: '3:25', coverUrl: 'https://picsum.photos/seed/song45/300/300', audioUrl: '', genre: 'K-Pop', language: 'Korean', plays: 16000000 },
  { id: '46', title: 'Reggaeton Flow', artist: 'Los Reyes', artistId: 'a18', album: 'Celebration', duration: '3:35', coverUrl: 'https://picsum.photos/seed/song46/300/300', audioUrl: '', genre: 'Latin', language: 'Spanish', plays: 8900000 },
  { id: '47', title: 'Overdrive', artist: 'KORDHELL', artistId: 'a24', album: 'MURDER', duration: '2:40', coverUrl: 'https://picsum.photos/seed/song47/300/300', audioUrl: '', genre: 'Phonk', language: 'English', plays: 28000000 },
  { id: '48', title: 'Sunset Boulevard', artist: 'Aria Rose', artistId: 'a3', album: 'Sunset', duration: '3:50', coverUrl: 'https://picsum.photos/seed/song48/300/300', audioUrl: '', genre: 'Pop', language: 'English', plays: 3800000 },
  { id: '49', title: 'Underground King', artist: 'King Flow', artistId: 'a6', album: 'Empire', duration: '3:55', coverUrl: 'https://picsum.photos/seed/song49/300/300', audioUrl: '', genre: 'Hip-Hop', language: 'English', plays: 5500000 },
  { id: '50', title: 'Infinite', artist: 'Bass Nation', artistId: 'a9', album: 'Main Stage', duration: '4:20', coverUrl: 'https://picsum.photos/seed/song50/300/300', audioUrl: '', genre: 'EDM', language: 'English', plays: 6700000 },
]

// Artists Database
export const artists: Artist[] = [
  { id: 'a1', name: 'Luna Star', imageUrl: 'https://picsum.photos/seed/artist1/300/300', followers: '5.2M', genre: 'Pop', songs: ['1', '2', '41'] },
  { id: 'a2', name: 'The Waves', imageUrl: 'https://picsum.photos/seed/artist2/300/300', followers: '3.8M', genre: 'Pop', songs: ['3', '4', '42'] },
  { id: 'a3', name: 'Aria Rose', imageUrl: 'https://picsum.photos/seed/artist3/300/300', followers: '8.1M', genre: 'Pop', songs: ['5', '48'] },
  { id: 'a4', name: 'MC Thunder', imageUrl: 'https://picsum.photos/seed/artist4/300/300', followers: '6.5M', genre: 'Hip-Hop', songs: ['6', '7', '43'] },
  { id: 'a5', name: 'DJ Blaze', imageUrl: 'https://picsum.photos/seed/artist5/300/300', followers: '4.2M', genre: 'Hip-Hop', songs: ['8'] },
  { id: 'a6', name: 'King Flow', imageUrl: 'https://picsum.photos/seed/artist6/300/300', followers: '9.3M', genre: 'Hip-Hop', songs: ['9', '10', '49'] },
  { id: 'a7', name: 'Neon Pulse', imageUrl: 'https://picsum.photos/seed/artist7/300/300', followers: '7.8M', genre: 'EDM', songs: ['11', '12'] },
  { id: 'a8', name: 'Synthwave', imageUrl: 'https://picsum.photos/seed/artist8/300/300', followers: '5.5M', genre: 'EDM', songs: ['13', '14'] },
  { id: 'a9', name: 'Bass Nation', imageUrl: 'https://picsum.photos/seed/artist9/300/300', followers: '12.1M', genre: 'EDM', songs: ['15', '50'] },
  { id: 'a10', name: 'Raj Kapoor', imageUrl: 'https://picsum.photos/seed/artist10/300/300', followers: '15.2M', genre: 'Bollywood', songs: ['16', '17'] },
  { id: 'a11', name: 'Priya Sharma', imageUrl: 'https://picsum.photos/seed/artist11/300/300', followers: '11.8M', genre: 'Bollywood', songs: ['18', '19'] },
  { id: 'a12', name: 'Arijit Voice', imageUrl: 'https://picsum.photos/seed/artist12/300/300', followers: '25.5M', genre: 'Bollywood', songs: ['20', '44'] },
  { id: 'a13', name: 'StarLight', imageUrl: 'https://picsum.photos/seed/artist13/300/300', followers: '45.2M', genre: 'K-Pop', songs: ['21', '22', '45'] },
  { id: 'a14', name: 'Pink Roses', imageUrl: 'https://picsum.photos/seed/artist14/300/300', followers: '38.9M', genre: 'K-Pop', songs: ['23', '24'] },
  { id: 'a15', name: 'Seoul Boys', imageUrl: 'https://picsum.photos/seed/artist15/300/300', followers: '52.1M', genre: 'K-Pop', songs: ['25'] },
  { id: 'a16', name: 'Carlos Rhythm', imageUrl: 'https://picsum.photos/seed/artist16/300/300', followers: '8.7M', genre: 'Latin', songs: ['26', '27'] },
  { id: 'a17', name: 'Maria Sol', imageUrl: 'https://picsum.photos/seed/artist17/300/300', followers: '10.3M', genre: 'Latin', songs: ['28', '29'] },
  { id: 'a18', name: 'Los Reyes', imageUrl: 'https://picsum.photos/seed/artist18/300/300', followers: '14.6M', genre: 'Latin', songs: ['30', '46'] },
  { id: 'a19', name: 'Iron Storm', imageUrl: 'https://picsum.photos/seed/artist19/300/300', followers: '6.2M', genre: 'Rock', songs: ['31', '32'] },
  { id: 'a20', name: 'The Outcasts', imageUrl: 'https://picsum.photos/seed/artist20/300/300', followers: '7.5M', genre: 'Rock', songs: ['33', '34'] },
  { id: 'a21', name: 'Phoenix Rising', imageUrl: 'https://picsum.photos/seed/artist21/300/300', followers: '9.8M', genre: 'Rock', songs: ['35'] },
  { id: 'a22', name: 'Dark Rider', imageUrl: 'https://picsum.photos/seed/artist22/300/300', followers: '18.5M', genre: 'Phonk', songs: ['36', '37'] },
  { id: 'a23', name: 'Shadow Bass', imageUrl: 'https://picsum.photos/seed/artist23/300/300', followers: '15.2M', genre: 'Phonk', songs: ['38', '39'] },
  { id: 'a24', name: 'KORDHELL', imageUrl: 'https://picsum.photos/seed/artist24/300/300', followers: '22.8M', genre: 'Phonk', songs: ['40', '47'] },
]

// Playlists Database
export const playlists: Playlist[] = [
  { id: 'p1', name: 'Today\'s Top Hits', description: 'The hottest tracks right now', coverUrl: 'https://picsum.photos/seed/playlist1/300/300', songs: ['5', '21', '40', '9', '15', '25', '20'], createdBy: 'MelodyWave' },
  { id: 'p2', name: 'Chill Vibes', description: 'Relax and unwind', coverUrl: 'https://picsum.photos/seed/playlist2/300/300', songs: ['1', '5', '13', '48', '42'], createdBy: 'MelodyWave' },
  { id: 'p3', name: 'Workout Energy', description: 'Power through your workout', coverUrl: 'https://picsum.photos/seed/playlist3/300/300', songs: ['11', '15', '36', '38', '40', '6', '9'], createdBy: 'MelodyWave' },
  { id: 'p4', name: 'Bollywood Hits', description: 'Best of Indian cinema', coverUrl: 'https://picsum.photos/seed/playlist4/300/300', songs: ['16', '17', '18', '19', '20', '44'], createdBy: 'MelodyWave' },
  { id: 'p5', name: 'K-Pop Paradise', description: 'Top Korean pop tracks', coverUrl: 'https://picsum.photos/seed/playlist5/300/300', songs: ['21', '22', '23', '24', '25', '45'], createdBy: 'MelodyWave' },
  { id: 'p6', name: 'Latin Heat', description: 'Hot Latin rhythms', coverUrl: 'https://picsum.photos/seed/playlist6/300/300', songs: ['26', '27', '28', '29', '30', '46'], createdBy: 'MelodyWave' },
  { id: 'p7', name: 'Rock Legends', description: 'Classic and modern rock', coverUrl: 'https://picsum.photos/seed/playlist7/300/300', songs: ['31', '32', '33', '34', '35'], createdBy: 'MelodyWave' },
  { id: 'p8', name: 'Phonk Drift', description: 'Underground phonk vibes', coverUrl: 'https://picsum.photos/seed/playlist8/300/300', songs: ['36', '37', '38', '39', '40', '47'], createdBy: 'MelodyWave' },
]

// Genres
export const genres = ['Pop', 'Hip-Hop', 'EDM', 'Bollywood', 'K-Pop', 'Latin', 'Rock', 'Phonk']

// Languages
export const languages = ['English', 'Hindi', 'Korean', 'Spanish']

// ============================================
// API Functions - Backend Logic
// ============================================

// Get all songs with optional filters
export function getSongs(params?: { 
  search?: string
  genre?: string
  language?: string
  limit?: number 
}): Song[] {
  let result = [...songs]
  
  if (params?.search) {
    const query = params.search.toLowerCase()
    result = result.filter(s => 
      s.title.toLowerCase().includes(query) || 
      s.artist.toLowerCase().includes(query)
    )
  }
  
  if (params?.genre) {
    result = result.filter(s => s.genre === params.genre)
  }
  
  if (params?.language) {
    result = result.filter(s => s.language === params.language)
  }
  
  if (params?.limit) {
    result = result.slice(0, params.limit)
  }
  
  return result
}

// Get song by ID
export function getSongById(id: string): Song | undefined {
  return songs.find(s => s.id === id)
}

// Get songs by IDs
export function getSongsByIds(ids: string[]): Song[] {
  return ids.map(id => songs.find(s => s.id === id)).filter(Boolean) as Song[]
}

// Get all artists
export function getArtists(): Artist[] {
  return artists
}

// Get artist by ID with their songs
export function getArtistById(id: string): (Artist & { songDetails: Song[] }) | undefined {
  const artist = artists.find(a => a.id === id)
  if (!artist) return undefined
  
  const songDetails = getSongsByIds(artist.songs)
  return { ...artist, songDetails }
}

// Get all playlists
export function getPlaylists(): Playlist[] {
  return playlists
}

// Get playlist by ID with songs
export function getPlaylistById(id: string): (Playlist & { songDetails: Song[] }) | undefined {
  const playlist = playlists.find(p => p.id === id)
  if (!playlist) return undefined
  
  const songDetails = getSongsByIds(playlist.songs)
  return { ...playlist, songDetails }
}

// Get trending songs (sorted by plays)
export function getTrendingSongs(limit: number = 10): Song[] {
  return [...songs].sort((a, b) => b.plays - a.plays).slice(0, limit)
}

// Get songs by genre
export function getSongsByGenre(genre: string): Song[] {
  return songs.filter(s => s.genre === genre)
}

// Get related artists (same genre)
export function getRelatedArtists(artistId: string): Artist[] {
  const artist = artists.find(a => a.id === artistId)
  if (!artist) return []
  return artists.filter(a => a.id !== artistId && a.genre === artist.genre).slice(0, 4)
}

// Format play count
export function formatPlays(plays: number): string {
  if (plays >= 1000000) return `${(plays / 1000000).toFixed(1)}M`
  if (plays >= 1000) return `${(plays / 1000).toFixed(1)}K`
  return plays.toString()
}
