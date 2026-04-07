"use client"

// ============================================
// App Layout - Uses Frontend Components
// ============================================
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar, MusicPlayer, Header, MobileNav } from '@/lib/frontend'
import { usePlayerStore } from '@/lib/store'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = usePlayerStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/')
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn) return null

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 pb-24 overflow-y-auto">
          {children}
        </main>
      </div>
      <MobileNav />
      <MusicPlayer />
    </div>
  )
}
