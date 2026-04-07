"use client"

// ============================================
// FRONTEND - Landing / Login Page
// ============================================
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePlayerStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Music2, Mail, Lock, Chrome } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const router = useRouter()
  const { login, isLoggedIn, preferredLanguages } = usePlayerStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const userName = isSignUp ? name : email.split('@')[0]
    login(userName)
    
    if (preferredLanguages.length === 0) {
      router.push('/onboarding')
    } else {
      router.push('/home')
    }
  }

  // If already logged in, redirect
  useEffect(() => {
    if (isLoggedIn) {
      router.push('/home')
    }
  }, [isLoggedIn, router])

  if (isLoggedIn) {
    return null
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
            <Music2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <span className="text-3xl font-bold">MelodyWave</span>
        </div>

        {/* Hero Text */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Your music, your vibe.
        </h1>
        <p className="text-muted-foreground text-center mb-8 max-w-md text-balance">
          Stream millions of songs, discover new artists, and create the perfect playlist for every moment.
        </p>

        {/* Login Form */}
        <div className="w-full max-w-sm bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border">
          <h2 className="text-xl font-semibold mb-6 text-center">
            {isSignUp ? 'Create an account' : 'Sign in to continue'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 h-12 bg-secondary border-0"
                  required
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  @
                </span>
              </div>
            )}
            
            <div className="relative">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 bg-secondary border-0"
                required
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>

            <div className="relative">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 bg-secondary border-0"
                required
              />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>

            <Button type="submit" className="w-full h-12 text-base font-semibold">
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12" onClick={handleSubmit}>
              <Chrome className="h-5 w-5 mr-2" />
              Google
            </Button>
            <Button variant="outline" className="h-12" onClick={handleSubmit}>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Apple
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{' '}
            <button
              type="button"
              className="text-primary hover:underline font-medium"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-3 gap-8 text-center max-w-lg">
          <div>
            <p className="text-2xl font-bold text-primary">50M+</p>
            <p className="text-sm text-muted-foreground">Songs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">10K+</p>
            <p className="text-sm text-muted-foreground">Artists</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">1M+</p>
            <p className="text-sm text-muted-foreground">Playlists</p>
          </div>
        </div>
      </div>
    </main>
  )
}
