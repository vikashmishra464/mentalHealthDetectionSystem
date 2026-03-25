'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Progress } from '@/components/ui/progress'

export default function ProcessingPage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState<
    'initializing' | 'analyzing' | 'complete'
  >('initializing')

  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const analyzeMedia = async () => {
      const mediaUrl = sessionStorage.getItem('capturedMedia')
      const mediaType = sessionStorage.getItem('mediaType')

      if (!mediaUrl) {
        setError("No media found to analyze. Please go back and capture again.")
        return
      }

      try {
        // Fetch the blob from the URL
        const response = await fetch(mediaUrl)
        const blob = await response.blob()

        // Prepare FormData for the API
        const formData = new FormData()
        formData.append('file', blob, `capture.${mediaType === 'photo' ? 'jpg' : 'webm'}`)

        // Start analysis timer for progress simulation
        const startTime = Date.now()
        const duration = 5000 // Minimum 5 seconds for simulation feel

        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'
        
        // Retry logic to wait for backend to be ready
        let apiResponse = null
        let retries = 5
        while (retries > 0) {
          try {
            apiResponse = await fetch(`${apiUrl}/analyze`, {
              method: 'POST',
              body: formData,
            })
            if (apiResponse.ok) break
          } catch (e) {
            console.log(`Backend not ready, retrying... (${retries} left)`)
            retries--
            await new Promise(resolve => setTimeout(resolve, 3000))
          }
        }

        if (!apiResponse || !apiResponse.ok) {
          throw new Error('Analysis failed. Please ensure the backend is running and you have waited for it to initialize (check terminal for "Models loaded and ready").')
        }

        const result = await apiResponse.json()
        
        // Store real results
        sessionStorage.setItem('analysisResult', JSON.stringify(result))

        // Ensure we show at least some progress even if API is fast
        const elapsed = Date.now() - startTime
        if (elapsed < duration) {
          await new Promise(resolve => setTimeout(resolve, duration - elapsed))
        }

        setProgress(100)
        
        // Redirect after a short delay
        setTimeout(() => {
          router.push('/results')
        }, 1000)

      } catch (err) {
        console.error("Analysis Error:", err)
        setError("Something went wrong during analysis. Please check if the backend service is running.")
      }
    }

    analyzeMedia()
  }, [router])

  useEffect(() => {
    // Simulate progress but only up to 95%, then wait for actual completion
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 95) {
          const increment = Math.random() * 5
          return Math.min(prev + increment, 95)
        }
        return prev
      })
    }, 300)

    return () => clearInterval(interval)
  }, [])

  const stageMessages = {
    initializing: 'Preparing analysis...',
    analyzing: 'Analyzing emotional cues...',
    complete: 'Processing results...',
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Animation Container */}
        <div className="flex justify-center">
          <div className="relative w-24 h-24">
            {/* Outer rotating circle */}
            <div
              className="absolute inset-0 border-4 border-transparent border-t-accent rounded-full animate-spin"
              style={{
                animation: 'spin 2s linear infinite',
              }}
            />

            {/* Middle circle */}
            <div
              className="absolute inset-2 border-4 border-transparent border-r-primary rounded-full animate-spin"
              style={{
                animation: 'spin 3s linear infinite reverse',
              }}
            />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Spinner className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        </div>

        {error ? (
          <div className="space-y-4 text-center">
            <h2 className="text-2xl font-bold text-destructive">Analysis Failed</h2>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={() => router.push('/assessment')} variant="outline">
              Try Again
            </Button>
          </div>
        ) : (
          <>
            {/* Progress Info */}
            <div className="space-y-3 text-center">
              <h2 className="text-2xl font-bold text-foreground">
                {stageMessages[stage]}
              </h2>
              <p className="text-sm text-muted-foreground">
                This typically takes 10-20 seconds
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground text-center">
                {Math.round(progress)}%
              </p>
            </div>

            {/* Status Messages */}
            <div className="space-y-2 text-sm text-muted-foreground text-center">
              <div className="flex items-center justify-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    progress > 20 ? 'bg-accent' : 'bg-border'
                  }`}
                />
                <span>Processing media</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    progress > 50 ? 'bg-accent' : 'bg-border'
                  }`}
                />
                <span>Analyzing emotional cues</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    progress > 80 ? 'bg-accent' : 'bg-border'
                  }`}
                />
                <span>Generating insights</span>
              </div>
            </div>
          </>
        )}

        {/* Safety Note */}
        <div className="mt-8 p-4 bg-primary/5 border border-primary/10 rounded-lg">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            Your analysis is being processed securely. Remember, these results
            are for awareness only and are not a medical diagnosis.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  )
}
