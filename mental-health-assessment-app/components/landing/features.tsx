'use client'

import { Card } from '@/components/ui/card'
import { Zap, Eye, Lock, BarChart3, Smartphone, Shield } from 'lucide-react'

const features = [
  {
    icon: Smartphone,
    title: 'Easy Capture',
    description: 'Upload photos or videos directly from your device camera with an intuitive interface.',
  },
  {
    icon: Zap,
    title: 'Fast Analysis',
    description: 'Get AI-powered emotional insights in seconds using advanced computer vision technology.',
  },
  {
    icon: BarChart3,
    title: 'Clear Insights',
    description: 'Receive visual dashboards showing stress levels, emotional sentiment, and well-being metrics.',
  },
  {
    icon: Eye,
    title: 'Supportive Language',
    description: 'Gentle, empathetic messaging throughout your experience designed for your peace of mind.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data is never shared. All analysis happens securely and is yours to review.',
  },
  {
    icon: Shield,
    title: 'Transparent',
    description: 'Clear disclaimers and information about how your data is used and what the results mean.',
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            MindWell combines technology with compassion to help you reflect on your emotional health.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 border-primary/10 hover:border-primary/30 transition-colors hover:bg-primary/5"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
