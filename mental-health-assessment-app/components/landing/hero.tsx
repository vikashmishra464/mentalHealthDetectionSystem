'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Heart } from 'lucide-react'

interface HeroProps {
  onGetStarted: () => void
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-2xl text-center space-y-8">
        {/* Logo/Brand */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-8 h-8 text-accent fill-accent" />
          <h1 className="text-3xl font-bold text-foreground">MindWell</h1>
        </div>

        {/* Headline */}
        <h2 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
          Understand Your
          <span className="text-primary"> Emotional Well-being</span>
        </h2>

        {/* Subheadline */}
        <p className="text-xl text-muted-foreground leading-relaxed text-balance">
          Get personalized insights about your stress levels and emotional health through AI-powered analysis. Track your mental wellness journey with compassion and clarity.
        </p>

        {/* Trust indicators */}
        <div className="flex flex-col items-center gap-2 py-4">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span>For awareness only, not medical diagnosis</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span>Your privacy is our priority</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Get Started
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/20 hover:bg-primary/5 bg-transparent"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
