'use client'

import { useRef, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Camera, Video, RotateCcw, Check } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface CameraCaptureProps {
  mode: 'photo' | 'video'
  onCapture: (blob: Blob, type: 'photo' | 'video') => void
  onCancel: () => void
}

export function CameraCapture({ mode, onCapture, onCancel }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)

  const [isActive, setIsActive] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedChunks, setRecordedChunks] = useState<BlobPart[]>([])
  const [error, setError] = useState<string | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [videoDuration, setVideoDuration] = useState(0)
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isActive && streamRef.current && videoRef.current) {
      videoRef.current.srcObject = streamRef.current
    }
  }, [isActive])

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: mode === 'video',
      })

      streamRef.current = stream

      setIsActive(true)
    } catch (err) {
      setError(
        'Unable to access camera. Please check permissions and ensure a camera is available.'
      )
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsActive(false)
    setCapturedImage(null)
    setVideoDuration(0)
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const context = canvasRef.current.getContext('2d')
    if (!context) return

    canvasRef.current.width = videoRef.current.videoWidth
    canvasRef.current.height = videoRef.current.videoHeight

    context.drawImage(videoRef.current, 0, 0)

    canvasRef.current.toBlob((blob) => {
      if (blob) {
        const imageUrl = URL.createObjectURL(blob)
        setCapturedImage(imageUrl)
      }
    }, 'image/jpeg', 0.95)
  }

  const startVideoRecording = () => {
    if (!streamRef.current) return

    setRecordedChunks([])
    setVideoDuration(0)

    const mediaRecorder = new MediaRecorder(streamRef.current, {
      mimeType: 'video/webm;codecs=vp9',
    })

    const chunks: BlobPart[] = []

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data)
      }
    }

    mediaRecorder.onstart = () => {
      setIsRecording(true)
      recordingTimerRef.current = setInterval(() => {
        setVideoDuration((prev) => {
          if (prev >= 30) {
            mediaRecorder.stop()
            return 30
          }
          return prev + 1
        })
      }, 1000)
    }

    mediaRecorder.onstop = () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
      }
      setIsRecording(false)
      setRecordedChunks(chunks)
    }

    mediaRecorder.start()
    mediaRecorderRef.current = mediaRecorder
  }

  const stopVideoRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
    }
  }

  const submitCapture = () => {
    if (mode === 'photo' && capturedImage) {
      fetch(capturedImage)
        .then((res) => res.blob())
        .then((blob) => onCapture(blob, 'photo'))
    } else if (mode === 'video' && recordedChunks.length > 0) {
      const blob = new Blob(recordedChunks, { type: 'video/webm' })
      onCapture(blob, 'video')
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <Alert className="border-destructive/20 bg-destructive/5">
          <AlertDescription className="text-destructive">{error}</AlertDescription>
        </Alert>
      )}

      {/* Video Feed */}
      <div className="relative bg-foreground/5 rounded-xl overflow-hidden aspect-video flex items-center justify-center border border-border">
        {isActive && !capturedImage && !recordedChunks.length ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {mode === 'video' && isRecording && (
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-destructive/90 text-destructive-foreground px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-destructive-foreground rounded-full animate-pulse" />
                <span className="text-sm font-medium">{videoDuration}s / 30s</span>
              </div>
            )}
          </>
        ) : capturedImage ? (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={capturedImage || "/placeholder.svg"} className="w-full h-full object-cover" />
        ) : recordedChunks.length > 0 ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <Video className="w-12 h-12 text-accent" />
            <p className="text-muted-foreground">
              Video recorded: {videoDuration} seconds
            </p>
          </div>
        ) : (
          <Camera className="w-12 h-12 text-muted-foreground" />
        )}
      </div>

      {/* Hidden canvas for photo capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Controls */}
      <div className="flex flex-col gap-3">
        {!isActive ? (
          <Button
            onClick={startCamera}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            <Camera className="mr-2 w-4 h-4" />
            Start Camera
          </Button>
        ) : (
          <>
            {mode === 'photo' && !capturedImage && (
              <Button
                onClick={capturePhoto}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                <Camera className="mr-2 w-4 h-4" />
                Take Photo
              </Button>
            )}

            {mode === 'video' && (
              <>
                {!isRecording ? (
                  <Button
                    onClick={startVideoRecording}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    size="lg"
                    disabled={recordedChunks.length > 0}
                  >
                    <Video className="mr-2 w-4 h-4" />
                    Start Recording
                  </Button>
                ) : (
                  <Button
                    onClick={stopVideoRecording}
                    className="w-full bg-destructive hover:bg-destructive/90"
                    size="lg"
                  >
                    <Video className="mr-2 w-4 h-4" />
                    Stop Recording
                  </Button>
                )}
              </>
            )}
          </>
        )}

        {(capturedImage || recordedChunks.length > 0) && (
          <div className="flex gap-3">
            <Button
              onClick={() => {
                setCapturedImage(null)
                setRecordedChunks([])
                if (mode === 'photo') {
                  capturePhoto()
                }
              }}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              <RotateCcw className="mr-2 w-4 h-4" />
              Retake
            </Button>
            <Button
              onClick={submitCapture}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="lg"
            >
              <Check className="mr-2 w-4 h-4" />
              Use This
            </Button>
          </div>
        )}

        {isActive && (
          <Button
            onClick={stopCamera}
            variant="outline"
            size="lg"
            className="w-full bg-transparent"
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  )
}
