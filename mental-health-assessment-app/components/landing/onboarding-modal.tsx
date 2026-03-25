'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useState } from 'react'
import { ChevronRight, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface OnboardingModalProps {
  open: boolean
  onClose: () => void
  onContinue: () => void
}

export function OnboardingModal({ open, onClose, onContinue }: OnboardingModalProps) {
  const [step, setStep] = useState(0)
  const [accepted, setAccepted] = useState(false)

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1)
    } else if (accepted) {
      onContinue()
      onClose()
    }
  }

  const steps = [
    {
      title: 'Welcome to MindWell',
      description: 'Learn how to use this tool safely and effectively',
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            MindWell is designed to help you reflect on your emotional well-being through AI-powered analysis of photos and videos.
          </p>
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">What You&apos;ll Get:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>Stress level assessment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>Emotional sentiment analysis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>Personalized mental wellness insights</span>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: 'Your Privacy Matters',
      description: 'How we handle your data',
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Data Collection:</h4>
            <p className="text-sm text-muted-foreground">
              We collect only the media you upload and the analysis results. We never share your data with third parties.
            </p>
          </div>
          <Alert className="border-primary/20 bg-primary/5">
            <AlertCircle className="h-4 w-4 text-accent" />
            <AlertDescription className="text-sm text-foreground">
              <strong>Important:</strong> This tool is for self-awareness only and is not a substitute for professional medical advice. If you&apos;re experiencing a mental health crisis, please contact a healthcare professional.
            </AlertDescription>
          </Alert>
        </div>
      ),
    },
    {
      title: 'Important Disclaimer',
      description: 'Understanding the results',
      content: (
        <div className="space-y-4">
          <Alert className="border-destructive/20 bg-destructive/5">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-sm text-foreground">
              <strong>Not Medical Advice:</strong> MindWell results are insights for personal reflection and awareness only. They are not clinical diagnoses or medical recommendations.
            </AlertDescription>
          </Alert>
          <div className="space-y-3 pt-2">
            <h4 className="font-semibold text-foreground">Best Practices:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                <span>Use regularly to track patterns over time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                <span>Combine with professional support if needed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                <span>Consult healthcare providers for concerns</span>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{steps[step].title}</DialogTitle>
          <DialogDescription>{steps[step].description}</DialogDescription>
        </DialogHeader>

        {/* Content */}
        <div className="py-6">{steps[step].content}</div>

        {/* Consent Checkbox - Only on last step */}
        {step === 2 && (
          <div className="flex items-start gap-3 py-4 border-t border-border">
            <Checkbox
              id="accept"
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked === true)}
              className="mt-1"
            />
            <label
              htmlFor="accept"
              className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
            >
              I understand that MindWell results are for awareness only and are not medical diagnoses. I&apos;ll seek professional help if needed.
            </label>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 bg-transparent"
          >
            Cancel
          </Button>
          <Button
            onClick={handleNext}
            disabled={step === 2 && !accepted}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {step === 2 ? 'Start Assessment' : 'Next'}
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="flex gap-1 pt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-primary' : 'bg-border'
              }`}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
