'use client'

import React from "react"

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Upload, X } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface FileUploadProps {
  acceptedTypes: 'image/*|video/*' | 'image/*' | 'video/*'
  maxSize: number // in bytes
  onUpload: (file: File, type: 'photo' | 'video') => void
  type: 'photo' | 'video'
}

export function FileUpload({
  acceptedTypes,
  maxSize,
  onUpload,
  type,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileSelect = (file: File) => {
    setError(null)

    // Validate file size
    if (file.size > maxSize) {
      setError(
        `File size must be less than ${Math.round(maxSize / 1024 / 1024)}MB`
      )
      return
    }

    // Validate file type
    const isImage = file.type.startsWith('image/')
    const isVideo = file.type.startsWith('video/')

    if (
      (type === 'photo' && !isImage) ||
      (type === 'video' && !isVideo)
    ) {
      setError(`Please select a valid ${type} file`)
      return
    }

    setSelectedFile(file)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()

    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleSubmit = () => {
    if (selectedFile) {
      const blob = new Blob([selectedFile], { type: selectedFile.type })
      onUpload(selectedFile, type)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <Alert className="border-destructive/20 bg-destructive/5">
          <AlertDescription className="text-destructive">{error}</AlertDescription>
        </Alert>
      )}

      {selectedFile && preview ? (
        <div className="flex flex-col gap-4">
          <div className="relative bg-foreground/5 rounded-xl overflow-hidden aspect-video flex items-center justify-center border border-border">
            {type === 'photo' ? (
              // eslint-disable-next-line jsx-a11y/alt-text
              <img src={preview || "/placeholder.svg"} className="w-full h-full object-cover" />
            ) : (
              // eslint-disable-next-line jsx-a11y/media-has-caption
              <video
                src={preview}
                className="w-full h-full object-cover"
                controls
              />
            )}
          </div>

          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground">{selectedFile.name}</p>
            <p>
              {Math.round(selectedFile.size / 1024)}
              KB
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => {
                setSelectedFile(null)
                setPreview(null)
                if (inputRef.current) {
                  inputRef.current.value = ''
                }
              }}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              <X className="mr-2 w-4 h-4" />
              Choose Different
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="lg"
            >
              Continue
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-primary/30 rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
        >
          <Upload className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">
            Drop your {type} here
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            or click to browse (Max {Math.round(maxSize / 1024 / 1024)}MB)
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.click()
            }}
          >
            Browse Files
          </Button>

          <input
            ref={inputRef}
            type="file"
            onChange={handleInputChange}
            accept={acceptedTypes}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}
