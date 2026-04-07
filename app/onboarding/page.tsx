"use client"

// ============================================
// Onboarding Page - Language Selection
// ============================================
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePlayerStore } from '@/lib/store'
import { languages } from '@/lib/backend'
import { Button } from '@/components/ui/button'
import { Check, Music2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const languageData = [
  { id: 'English', flag: '🇺🇸', name: 'English', artists: 'Taylor Swift, Drake, Ed Sheeran' },
  { id: 'Hindi', flag: '🇮🇳', name: 'Hindi', artists: 'Arijit Singh, Shreya Ghoshal' },
  { id: 'Korean', flag: '🇰🇷', name: 'Korean', artists: 'BTS, BLACKPINK, Stray Kids' },
  { id: 'Spanish', flag: '🇪🇸', name: 'Spanish', artists: 'Bad Bunny, Shakira, J Balvin' },
]

export default function OnboardingPage() {
  const [selected, setSelected] = useState<string[]>([])
  const router = useRouter()
  const { setPreferredLanguages, isLoggedIn } = usePlayerStore()

  const toggleLanguage = (langId: string) => {
    if (selected.includes(langId)) {
      setSelected(selected.filter(id => id !== langId))
    } else if (selected.length < 5) {
      setSelected([...selected, langId])
    }
  }

  const handleContinue = () => {
    if (selected.length > 0) {
      setPreferredLanguages(selected)
      router.push('/home')
    }
  }

  if (!isLoggedIn) {
    router.push('/')
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
              <Music2 className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-3 text-balance">Choose your music languages</h1>
          <p className="text-muted-foreground">
            Select up to 5 languages to personalize your music experience
          </p>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {languageData.map((lang) => {
            const isSelected = selected.includes(lang.id)
            return (
              <button
                key={lang.id}
                onClick={() => toggleLanguage(lang.id)}
                className={cn(
                  'relative p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <span className="text-4xl mb-2 block">{lang.flag}</span>
                <h3 className="font-semibold">{lang.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 truncate">{lang.artists}</p>
              </button>
            )
          })}
        </div>

        {/* Selected count */}
        <p className="text-center text-muted-foreground mb-6">
          {selected.length} of 4 selected
        </p>

        {/* Continue Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            className="w-full max-w-xs h-12 text-base font-semibold"
            disabled={selected.length === 0}
            onClick={handleContinue}
          >
            Continue
          </Button>
        </div>
      </div>
    </main>
  )
}
