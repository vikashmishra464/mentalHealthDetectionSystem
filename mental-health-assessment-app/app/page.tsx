'use client'

import { useState, useEffect } from 'react'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { OnboardingModal } from '@/components/landing/onboarding-modal'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [showOnboarding, setShowOnboarding] = useState(false)

  // Check if user has completed onboarding before
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('mindwell-onboarding-complete')
    if (!hasSeenOnboarding) {
      // Show onboarding automatically on first visit
      setShowOnboarding(true)
    }
  }, [])

  const handleGetStarted = () => {
    setShowOnboarding(true)
  }

  const handleOnboardingComplete = () => {
    localStorage.setItem('mindwell-onboarding-complete', 'true')
    router.push('/assessment')
  }

  return (
    <main className="min-h-screen bg-background">
      <Hero onGetStarted={handleGetStarted} />
      <Features />

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3">MindWell</h3>
              <p className="text-sm text-muted-foreground">
                Supporting your mental wellness journey with compassion and clarity.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-accent transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Help & Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Emergency Resources</h4>
              <p className="text-sm text-muted-foreground">
                If you&apos;re in crisis, please contact a mental health professional or call 988 (US).
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-sm text-muted-foreground text-center">
              © 2024 MindWell. For awareness purposes only. Not a medical diagnosis.
            </p>
          </div>
        </div>
      </footer>

      {/* Onboarding Modal */}
      <OnboardingModal
        open={showOnboarding}
        onClose={() => setShowOnboarding(false)}
        onContinue={handleOnboardingComplete}
      />
    </main>
  )
}
