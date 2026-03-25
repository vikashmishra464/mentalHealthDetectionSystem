# MindWell API Integration Guide

## Overview

MindWell is a mental health assessment system that analyzes photos and videos to provide emotional and stress level insights. This document describes the API endpoints and integration points for connecting your own AI analysis service.

## API Endpoints

### POST /api/analyze

Submits media for AI-based analysis and retrieves emotional/stress insights.

**Request:**
```
Content-Type: multipart/form-data

Fields:
- media: File (JPEG, PNG, WebP for photos; MP4, WebM, MOV for videos)
- mediaType: string ('photo' | 'video')
```

**Response (200):**
```json
{
  "stressLevel": {
    "score": 68,
    "level": "Moderate",
    "advice": "You may be experiencing moderate stress..."
  },
  "emotionalSentiment": {
    "positive": 45,
    "neutral": 35,
    "negative": 20,
    "primaryEmotion": "Calm"
  },
  "wellbeingInsights": [
    {
      "metric": "Energy Level",
      "score": 62,
      "status": "Stable",
      "recommendation": "Getting regular sleep and exercise..."
    }
  ],
  "suggestions": [
    "Practice 5-10 minutes of deep breathing...",
    "Maintain a consistent sleep schedule..."
  ]
}
```

**Error Response (400/500):**
```json
{
  "error": "Failed to process media"
}
```

## Integration Options

### 1. Google Cloud Vision API

The most comprehensive option with facial emotion detection and demographic analysis.

**Setup:**
```bash
npm install @google-cloud/vision
```

**Implementation Example:**
```typescript
// app/api/analyze/route.ts

import vision from '@google-cloud/vision'

const client = new vision.ImageAnnotatorClient({
  keyFilename: process.env.GOOGLE_CLOUD_KEY_FILE,
})

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const media = formData.get('media') as File

  const buffer = await media.arrayBuffer()
  
  // For face detection
  const request_obj = {
    image: { content: Buffer.from(buffer) },
  }

  const [result] = await client.faceDetection(request_obj)
  const faces = result.faceAnnotations || []

  // Process face data to extract emotion, confidence, etc.
  // Map to MindWell AnalysisResult format
}
```

**Environment Variables:**
```
GOOGLE_CLOUD_KEY_FILE=path/to/service-account-key.json
```

### 2. AWS Rekognition

Amazon's machine learning service for image and video analysis.

**Setup:**
```bash
npm install @aws-sdk/client-rekognition
```

**Implementation Example:**
```typescript
import { RekognitionClient, DetectFacesCommand } from '@aws-sdk/client-rekognition'

const rekognitionClient = new RekognitionClient({
  region: process.env.AWS_REGION,
})

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const media = formData.get('media') as File

  const buffer = await media.arrayBuffer()

  const command = new DetectFacesCommand({
    Image: { Bytes: buffer },
    Attributes: ['DEFAULT'],
  })

  const response = await rekognitionClient.send(command)
  
  // response.FaceDetails contains emotion, confidence, etc.
  // Map to MindWell AnalysisResult format
}
```

**Environment Variables:**
```
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
```

### 3. Azure Computer Vision

Microsoft's AI service with Face API for emotion recognition.

**Setup:**
```bash
npm install @azure/cognitiveservices-face
npm install @azure/ms-rest-js
```

**Implementation Example:**
```typescript
import { FaceClient } from '@azure/cognitiveservices-face'
import { CognitiveServicesCredentials } from '@azure/ms-rest-js'

const credentials = new CognitiveServicesCredentials(
  process.env.AZURE_FACE_KEY
)

const client = new FaceClient(
  credentials,
  process.env.AZURE_FACE_ENDPOINT
)

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const media = formData.get('media') as File

  const buffer = await media.arrayBuffer()
  
  // Azure API call to detect faces with emotion
  const result = await client.face.detectWithStream(stream, {
    returnFaceAttributes: ['emotion', 'age', 'gender', 'headPose'],
  })

  // Map results to MindWell format
}
```

**Environment Variables:**
```
AZURE_FACE_KEY=your-api-key
AZURE_FACE_ENDPOINT=https://your-region.api.cognitive.microsoft.com
```

### 4. Client-Side ML with TensorFlow.js

For privacy-first analysis that runs entirely in the browser.

**Setup:**
```bash
npm install @tensorflow/tfjs @tensorflow/tfjs-backend-webgl
npm install @tensorflow-models/coco-ssd
npm install ml5
```

**Implementation Example:**
```typescript
// components/assessment/client-side-analyzer.ts

import ml5 from 'ml5'

export async function analyzeWithML5(imageElement: HTMLImageElement) {
  // Load emotion detection model
  const classifier = await ml5.faceApi.ready()
  
  const predictions = await classifier.detect(imageElement)
  
  // predictions contain: age, gender, expressions (happy, angry, neutral, etc)
  
  // Map to MindWell format
  return {
    stressLevel: calculateStressFromExpressions(predictions),
    emotionalSentiment: extractSentiment(predictions),
    // ...
  }
}
```

### 5. Third-Party APIs

Popular ready-to-use alternatives:

**Face++:**
- Emotion recognition: happy, sad, angry, neutral, etc.
- Endpoints: `/facedetect`, `/search`
- URL: https://www.faceplusplus.com/

**Kairos:**
- Emotion analysis and demographic data
- Endpoints: `/recognize`, `/enroll`
- URL: https://www.kairos.com/

**Affectiva:**
- Real-time emotion AI
- Endpoints: `/process`
- URL: https://www.affectiva.com/

## TypeScript Types

All API responses use the following types (see `/lib/api-types.ts`):

```typescript
interface AnalysisResult {
  stressLevel: StressLevelResult
  emotionalSentiment: EmotionalSentiment
  wellbeingInsights: WellbeingMetric[]
  suggestions: string[]
}

interface StressLevelResult {
  score: number // 0-100
  level: 'Low' | 'Moderate' | 'High'
  advice: string
}

interface EmotionalSentiment {
  positive: number // 0-100
  neutral: number // 0-100
  negative: number // 0-100
  primaryEmotion: string
}

interface WellbeingMetric {
  metric: string
  score: number // 0-100
  status: 'Good' | 'Moderate' | 'Needs Attention'
  recommendation: string
}
```

## Using the API Client

The `/lib/api-client.ts` file provides utility functions:

```typescript
import { submitMediaForAnalysis, validateMedia } from '@/lib/api-client'

// Validate before submission
const validation = validateMedia(file, 'photo')
if (!validation.valid) {
  console.error(validation.error)
  return
}

// Submit for analysis
const result = await submitMediaForAnalysis({
  media: file,
  mediaType: 'photo',
})

// Use results
console.log('Stress Level:', result.stressLevel.score)
console.log('Primary Emotion:', result.emotionalSentiment.primaryEmotion)
```

## Important Considerations

1. **Privacy & Compliance**
   - Ensure GDPR, HIPAA, and privacy law compliance
   - Implement data retention policies
   - Use HTTPS for all communications
   - Consider data encryption at rest

2. **Performance**
   - Implement request queuing for high volume
   - Cache analysis results appropriately
   - Consider regional endpoints for lower latency
   - Monitor API costs (vision APIs can be expensive)

3. **Error Handling**
   - Implement retry logic with exponential backoff
   - Handle network timeouts gracefully
   - Provide user-friendly error messages
   - Log errors for debugging

4. **Medical Disclaimer**
   - Always include disclaimers that results are not medical advice
   - Encourage users to consult healthcare professionals
   - Document limitations of AI analysis

## Testing

Mock analysis results are provided for development:

```typescript
// In POST /api/analyze, replace performAnalysis() 
// with your actual implementation

// For testing, use the mock that returns random but realistic data
const result = await performAnalysis(file, mediaType)
```

## Monitoring & Analytics

Track these metrics:
- API response times
- Error rates
- User satisfaction
- Analysis accuracy (if benchmarked)
- Cost per analysis

## Support & Troubleshooting

For issues:
1. Check API documentation for your chosen service
2. Verify environment variables are set correctly
3. Test with sample images/videos
4. Check rate limits and quotas
5. Review API error messages carefully

## Next Steps

1. Choose your AI provider based on budget, accuracy, and privacy requirements
2. Set up API credentials and environment variables
3. Implement the chosen provider in `/app/api/analyze/route.ts`
4. Test with sample media
5. Deploy with production credentials
6. Monitor performance and adjust as needed
