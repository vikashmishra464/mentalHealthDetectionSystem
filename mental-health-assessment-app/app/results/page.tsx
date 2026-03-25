'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Download, Share2, RotateCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'

const circumference = 339.29; // 2 * pi * 54

// Mock analysis results for demonstration
const mockResults = {
  stressLevel: {
    score: 68,
    level: 'Moderate',
    color: 'bg-yellow-500',
    advice:
      'You may be experiencing moderate stress. Consider taking short breaks and practicing mindfulness.',
  },
  emotionalSentiment: {
    positive: 45,
    neutral: 35,
    negative: 20,
    primaryEmotion: 'Calm',
  },
  wellbeingInsights: [
    {
      metric: 'Energy Level',
      score: 62,
      status: 'Stable',
      recommendation: 'Getting regular sleep and exercise can boost energy.',
    },
    {
      metric: 'Emotional Stability',
      score: 75,
      status: 'Good',
      recommendation: 'Your emotional responses appear well-balanced.',
    },
    {
      metric: 'Relaxation State',
      score: 58,
      status: 'Moderate',
      recommendation: 'Try relaxation techniques like deep breathing or meditation.',
    },
    {
      metric: 'Social Readiness',
      score: 71,
      status: 'Good',
      recommendation: 'You seem ready for social interaction.',
    },
  ],
  suggestions: [
    'Practice 5-10 minutes of deep breathing or meditation daily',
    'Maintain a consistent sleep schedule',
    'Engage in physical activity for at least 30 minutes',
    'Connect with friends or family regularly',
    'Keep a mood journal to track patterns',
  ],
}

export default function ResultsPage() {
  const router = useRouter()
  const [showDetails, setShowDetails] = useState(false)
  const [results, setResults] = useState(mockResults)

  useEffect(() => {
    const storedResult = sessionStorage.getItem('analysisResult')
    if (storedResult) {
      try {
        const data = JSON.parse(storedResult)
        const primary = data.primaryEmotion
        
        // Map emotion to stress level
        let stressScore = 50
        let primaryEmotion = primary

        const highStressEmotions = ["Angry", "Fearful", "Disgust"]
        const modStressEmotions = ["Sad", "Surprised"]
        const lowStressEmotions = ["Happy", "Calm", "Neutral"]

        if (highStressEmotions.includes(primary)) stressScore = 85
        else if (modStressEmotions.includes(primary)) stressScore = 55
        else if (lowStressEmotions.includes(primary)) stressScore = 25

        // Map probabilities to sentiment
        const allProbs = data.mlp?.all_probabilities || {}
        const getProb = (emotion: string) => allProbs[emotion] || 0
        
        const positive = (getProb("Happy") + getProb("Calm")) * 100
        const neutral = (getProb("Neutral") + getProb("Surprised")) * 100
        const negative = (getProb("Sad") + getProb("Angry") + getProb("Fearful") + getProb("Disgust")) * 100

        const adviceMap: Record<string, string> = {
          Low: 'You seem to be in a great state of mind! Keep up your healthy routines.',
          Moderate: 'You may be experiencing some stress. Consider taking a short break or practicing a quick mindfulness exercise.',
          High: 'Your stress levels appear elevated. It might be helpful to talk to someone or engage in deep relaxation techniques.'
        }

        const primaryInsight = {
          Angry: "Your recent expressions suggest frustration. High levels of anger can impact cardiovascular health.",
          Fearful: "Significant anxiety patterns detected. Persistent fear can affect long-term cortisol levels.",
          Sad: "Lower emotional energy observed. It's important to monitor these feelings over time.",
          Happy: "Positive emotional resonance detected! This is excellent for mental resilience.",
          Calm: "A peaceful state of mind is being maintained. This aids focus and recovery.",
          Neutral: "Stable, balanced emotional state. Good for grounded decision making.",
          Disgust: "Strong aversion patterns seen. This can sometimes relate to sensory or social overload.",
          Surprised: "High reactivity detected. Ensure you're giving yourself enough quiet time."
        }

        const stressLevel = getStressLevel(stressScore)

        setResults({
          ...mockResults,
          stressLevel: {
            ...mockResults.stressLevel,
            score: Math.round(stressScore),
            level: stressLevel,
            advice: adviceMap[stressLevel],
          },
          emotionalSentiment: {
            positive: Math.round(positive),
            neutral: Math.round(neutral),
            negative: Math.round(negative),
            primaryEmotion: primary,
          },
          wellbeingInsights: [
            {
              metric: 'Energy Level',
              score: Math.min(Math.max(Math.round(100 - stressScore + (positive/2)), 0), 100),
              status: stressScore > 70 ? 'Low' : (stressScore > 40 ? 'Stable' : 'High'),
              recommendation: primaryInsight[primary as keyof typeof primaryInsight] || mockResults.wellbeingInsights[0].recommendation,
            },
            ...mockResults.wellbeingInsights.slice(1)
          ]
        })
      } catch (e) {
        console.error("Failed to parse results", e)
      }
    }
  }, [])

  const getStressColor = (score: number) => {
    if (score < 33) return 'bg-green-500'
    if (score < 66) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getStressLevel = (score: number) => {
    if (score < 33) return 'Low'
    if (score < 66) return 'Moderate'
    return 'High'
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-semibold text-foreground">Your Results</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Stress Level Card - Primary */}
        <Card className="p-8 border-accent/20 bg-gradient-to-br from-background via-background to-accent/5">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Stress Level Assessment
              </h2>
              <p className="text-muted-foreground">
                Based on your facial expressions and overall presentation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Visual Score */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative w-32 h-32">
                  <svg
                    className="w-full h-full transform -rotate-90"
                    viewBox="0 0 120 120"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="currentColor"
                      className="text-border"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="currentColor"
                      className={
                        results.stressLevel.score < 33
                          ? 'text-green-500'
                          : results.stressLevel.score < 66
                            ? 'text-yellow-500'
                            : 'text-red-500'
                      }
                      strokeWidth="8"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference - (results.stressLevel.score / 100) * circumference}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-foreground">
                      {results.stressLevel.score}
                    </span>
                    <span className="text-xs text-muted-foreground">/ 100</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">
                    {getStressLevel(results.stressLevel.score)} Stress
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {results.stressLevel.advice}
                  </p>
                </div>
              </div>

              {/* Emotional Sentiment */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Emotional Sentiment</h3>
                <div className="space-y-3">
                  {[
                    {
                      label: 'Positive',
                      value: results.emotionalSentiment.positive,
                      color: 'bg-green-500',
                    },
                    {
                      label: 'Neutral',
                      value: results.emotionalSentiment.neutral,
                      color: 'bg-blue-500',
                    },
                    {
                      label: 'Negative',
                      value: results.emotionalSentiment.negative,
                      color: 'bg-orange-500',
                    },
                  ].map((sentiment) => (
                    <div key={sentiment.label} className="space-y-1">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">
                          {sentiment.label}
                        </span>
                        <span className="font-semibold text-foreground">
                          {sentiment.value}%
                        </span>
                      </div>
                      <Progress
                        value={sentiment.value}
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Primary emotion detected:{' '}
                  <span className="font-semibold text-accent">
                     {results.emotionalSentiment.primaryEmotion}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Mental Wellness Insights */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Mental Wellness Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {results.wellbeingInsights.map((insight, index) => (
              <Card
                key={index}
                className="p-6 border-primary/10 hover:border-primary/30 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-foreground">
                      {insight.metric}
                    </h3>
                    <span
                      className={`text-sm font-medium px-2 py-1 rounded ${
                        insight.score >= 70
                          ? 'bg-green-500/10 text-green-600'
                          : insight.score >= 50
                            ? 'bg-yellow-500/10 text-yellow-600'
                            : 'bg-orange-500/10 text-orange-600'
                      }`}
                    >
                      {insight.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Score</span>
                      <span className="font-semibold text-foreground">
                        {insight.score}%
                      </span>
                    </div>
                    <Progress value={insight.score} className="h-2" />
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.recommendation}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Personalized Suggestions */}
        <Card className="p-8 border-accent/20 bg-accent/5">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Personalized Suggestions
          </h2>
          <ul className="space-y-3">
             {results.suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-foreground"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-0.5">
                  <span className="text-xs font-semibold text-accent">
                    {index + 1}
                  </span>
                </div>
                <span className="text-base leading-relaxed">{suggestion}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Disclaimer */}
        <Card className="p-6 border-destructive/20 bg-destructive/5">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-5 w-5 rounded-full bg-destructive/20">
                <span className="text-destructive text-sm">!</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Important Reminder
              </h3>
              <p className="text-sm text-muted-foreground">
                These results are for self-awareness and personal reflection only.
                They are not a medical diagnosis or a substitute for professional
                mental health care. If you have concerns about your mental health,
                please consult with a qualified healthcare provider.
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button
            onClick={() => router.push('/assessment')}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            <RotateCcw className="mr-2 w-4 h-4" />
            Try Again
          </Button>
          <Button
            onClick={() => router.push('/')}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  )
}
