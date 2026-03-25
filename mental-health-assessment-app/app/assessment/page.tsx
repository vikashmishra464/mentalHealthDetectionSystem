'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { CameraCapture } from '@/components/assessment/camera-capture'
import { FileUpload } from '@/components/assessment/file-upload'
import { ArrowLeft, Camera, Video, Upload } from 'lucide-react'

type CaptureMode = 'photo' | 'video' | null
type CaptureMethod = 'camera' | 'upload'

export default function AssessmentPage() {
  const router = useRouter()
  const [captureMode, setCaptureMode] = useState<CaptureMode>(null)
  const [captureMethod, setCaptureMethod] = useState<CaptureMethod | null>(null)

  const handleCapture = async (blob: Blob, type: 'photo' | 'video') => {
    // Store the captured media temporarily
    const mediaUrl = URL.createObjectURL(blob)
    sessionStorage.setItem('capturedMedia', mediaUrl)
    sessionStorage.setItem('mediaType', type)

    // Navigate to processing page
    router.push('/processing')
  }

  const resetSelection = () => {
    setCaptureMode(null)
    setCaptureMethod(null)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Mental Health Assessment</h1>
            <p className="text-sm text-muted-foreground">
              Share your moment for personalized insights
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {!captureMode ? (
          // Selection Screen
          <div className="space-y-6">
            {/* Media Type Selection */}
            <Card className="p-8 border-primary/10">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-balance">
                How would you like to share your moment?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setCaptureMode('photo')}
                  className="p-6 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <Camera className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-foreground text-left">Take a Photo</h3>
                  <p className="text-sm text-muted-foreground mt-1 text-left">
                    Capture a quick snapshot
                  </p>
                </button>

                <button
                  onClick={() => setCaptureMode('video')}
                  className="p-6 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <Video className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-foreground text-left">Record Video</h3>
                  <p className="text-sm text-muted-foreground mt-1 text-left">
                    10-30 seconds (optional audio)
                  </p>
                </button>
              </div>
            </Card>
          </div>
        ) : (
          // Capture/Upload Screen
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                {captureMode === 'photo' ? 'Capture or Upload Photo' : 'Record or Upload Video'}
              </h2>
              <Button
                variant="outline"
                onClick={resetSelection}
              >
                Change
              </Button>
            </div>

            {!captureMethod ? (
              // Capture Method Selection
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setCaptureMethod('camera')}
                  className="p-6 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <Camera className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-foreground text-left">Use Camera</h3>
                  <p className="text-sm text-muted-foreground mt-1 text-left">
                    Capture directly from your device
                  </p>
                </button>

                <button
                  onClick={() => setCaptureMethod('upload')}
                  className="p-6 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <Upload className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-foreground text-left">Upload File</h3>
                  <p className="text-sm text-muted-foreground mt-1 text-left">
                    Choose from your device
                  </p>
                </button>
              </div>
            ) : (
              // Capture or Upload Component
              <Card className="p-8 border-primary/10">
                {captureMethod === 'camera' ? (
                  <CameraCapture
                    mode={captureMode}
                    onCapture={handleCapture}
                    onCancel={() => setCaptureMethod(null)}
                  />
                ) : (
                  <FileUpload
                    type={captureMode}
                    acceptedTypes={
                      captureMode === 'photo'
                        ? 'image/*'
                        : 'video/*'
                    }
                    maxSize={captureMode === 'photo' ? 10 * 1024 * 1024 : 50 * 1024 * 1024}
                    onUpload={handleCapture}
                  />
                )}
              </Card>
            )}
          </div>
        )}

        {/* Tips Section */}
        <Card className="mt-8 p-6 border-accent/20 bg-accent/5">
          <h3 className="font-semibold text-foreground mb-3">For Best Results</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Face the camera directly with good lighting</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>
                {captureMode === 'video'
                  ? 'Keep your video between 10-30 seconds'
                  : 'Keep your photo clear and well-lit'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Be natural and relaxed</span>
            </li>
          </ul>
        </Card>
      </div>
    </main>
  )
}
