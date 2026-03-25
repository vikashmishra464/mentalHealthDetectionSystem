# MindWell - Mental Health Assessment System

A modern, accessible web application for mental health awareness and emotional well-being assessment. Users can upload photos or videos for AI-powered analysis of stress levels, emotional sentiment, and mental wellness insights.

## Features

### Core Functionality
- **Photo & Video Capture**: Capture directly from device camera or upload from device storage
- **AI-Powered Analysis**: Submit media for emotional and stress level analysis
- **Stress Assessment**: Get personalized stress level scores (Low/Moderate/High)
- **Emotional Sentiment Analysis**: Breakdown of positive, neutral, and negative emotional indicators
- **Wellness Insights**: Detailed metrics including energy level, emotional stability, relaxation state, and social readiness
- **Personalized Recommendations**: AI-generated suggestions for improving mental well-being

### User Experience
- **Clean, Calming UI**: Soft blues, greens, and neutral tones designed to feel supportive and trustworthy
- **Mobile-First Design**: Fully responsive across all device sizes
- **Accessibility**: WCAG-compliant with large readable typography and proper contrast ratios
- **Dark Mode Support**: Optional dark theme for comfortable viewing
- **Guided Onboarding**: Multi-step educational flow explaining how the system works and data collection practices
- **Gentle Language**: Empathetic, supportive messaging throughout the experience

### Privacy & Security
- **Privacy-First Design**: Clear data collection policies and transparent consent mechanisms
- **Privacy Policy**: Comprehensive privacy documentation
- **Medical Disclaimers**: Prominent disclaimers stating results are for awareness only, not medical diagnosis
- **Terms of Service**: Clear terms outlining usage and limitations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui with Tailwind CSS v4
- **Styling**: Tailwind CSS with semantic design tokens
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **TypeScript**: Full type safety throughout

## Project Structure

```
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Landing page
│   ├── assessment/
│   │   └── page.tsx               # Media capture interface
│   ├── processing/
│   │   └── page.tsx               # Analysis progress screen
│   ├── results/
│   │   └── page.tsx               # Results dashboard
│   ├── privacy/
│   │   └── page.tsx               # Privacy policy
│   ├── terms/
│   │   └── page.tsx               # Terms of service
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts           # Analysis API endpoint
│   └── globals.css                # Global styles with design tokens
├── components/
│   ├── landing/
│   │   ├── hero.tsx               # Landing hero section
│   │   ├── features.tsx           # Features overview
│   │   └── onboarding-modal.tsx   # Onboarding flow
│   ├── assessment/
│   │   ├── camera-capture.tsx     # Camera capture interface
│   │   └── file-upload.tsx        # File upload component
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── api-types.ts               # TypeScript type definitions
│   ├── api-client.ts              # API client utilities
│   └── utils.ts                   # Utility functions (cn, etc.)
├── docs/
│   └── API_INTEGRATION.md         # Comprehensive API integration guide
└── README.md                       # This file
```

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Environment Setup

Create a `.env.local` file in the root directory. For basic functionality, no environment variables are required. For AI analysis integration, add:

```env
# Google Cloud Vision (optional)
GOOGLE_CLOUD_KEY_FILE=path/to/credentials.json

# AWS Rekognition (optional)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret

# Azure Computer Vision (optional)
AZURE_FACE_KEY=your-key
AZURE_FACE_ENDPOINT=https://your-region.api.cognitive.microsoft.com
```

## Page Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page with features overview |
| `/assessment` | Media capture interface (photo/video) |
| `/processing` | Analysis progress screen |
| `/results` | Results dashboard with insights |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Component Overview

### Landing Components
- **Hero**: Eye-catching headline and CTA buttons
- **Features**: 6-feature grid highlighting MindWell's capabilities
- **OnboardingModal**: 3-step educational flow with consent checkbox

### Assessment Components
- **CameraCapture**: Real-time camera access with photo/video capabilities
  - Photo: Single capture with preview
  - Video: 10-30 second recording with timer
- **FileUpload**: Drag-and-drop file upload interface

### Results Components
- **ProcessingPage**: Animated loading screen with progress indicator
- **ResultsPage**: Comprehensive dashboard with:
  - Circular stress level indicator
  - Emotional sentiment breakdown
  - Wellness insight cards with scores
  - Personalized recommendations
  - Share and download buttons

## Design System

### Color Palette
- **Primary**: Soft blue (`oklch(0.55 0.15 217)`) - calming, trustworthy
- **Accent**: Soft green (`oklch(0.62 0.14 142)`) - positive, wellness-focused
- **Background**: Light blue tint (`oklch(0.98 0.002 217)`)
- **Neutral**: Warm grays and whites for supporting elements

### Typography
- **Font Family**: Geist (sans) and Geist Mono (monospace)
- **Line Height**: 1.4-1.6 for body text
- **Text Sizing**: Semantic sizing with responsive scaling

### Spacing & Radius
- **Border Radius**: 0.75rem (rounded corners for soft feel)
- **Spacing Scale**: Standard Tailwind spacing (4px increments)

## API Integration

The application is designed to work with AI analysis providers. See `/docs/API_INTEGRATION.md` for detailed integration instructions for:

- **Google Cloud Vision API**
- **AWS Rekognition**
- **Azure Computer Vision**
- **TensorFlow.js** (client-side)
- **Third-party APIs** (Face++, Kairos, Affectiva)

### Mock Data

The `/app/api/analyze` endpoint currently returns mock results for development. Replace the `performAnalysis()` function with your actual AI service integration.

## Important Disclaimers

⚠️ **Medical Disclaimer**: MindWell is for self-awareness and personal reflection only. Results are NOT:
- Medical diagnoses
- Professional mental health advice
- Substitutes for professional mental health care

Users experiencing mental health concerns should consult qualified healthcare professionals.

## Features Roadmap

### Completed
- ✅ Landing page with onboarding
- ✅ Photo and video capture
- ✅ Media upload interface
- ✅ Analysis processing screen
- ✅ Results dashboard
- ✅ Privacy and terms pages
- ✅ Dark mode support
- ✅ Mobile responsive design
- ✅ API integration structure

### Future Enhancements
- [ ] User accounts and history tracking
- [ ] Mood journal for tracking patterns over time
- [ ] Sharing and export functionality
- [ ] Integration with health apps (Apple Health, Google Fit)
- [ ] Advanced analytics and trends
- [ ] Real-time video analysis
- [ ] Offline mode with service workers
- [ ] Multiple language support
- [ ] Accessibility improvements (more ARIA labels, better keyboard navigation)

## Accessibility

This application meets WCAG 2.1 AA standards:
- ✅ Semantic HTML elements
- ✅ Proper heading hierarchy
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ High contrast colors
- ✅ Large readable typography
- ✅ Screen reader support
- ✅ Focus indicators visible

## Performance

- Optimized images and lazy loading
- Minimal JavaScript bundle size
- Fast API response times
- Progressive enhancement
- Mobile-optimized interactions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Deploy to Vercel

```bash
# Using Vercel CLI
vercel

# Or push to GitHub and connect to Vercel dashboard
git push origin main
```

### Deploy to Other Platforms

Works with any Next.js-compatible hosting:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Performance Considerations

- API analysis can take 30-60 seconds depending on provider
- Implement retry logic for failed submissions
- Cache analysis results appropriately
- Monitor API costs with vision services
- Consider rate limiting for high-volume usage

## Security Considerations

1. **Data in Transit**: Always use HTTPS
2. **Data at Rest**: Encrypt sensitive data
3. **API Keys**: Never commit to version control, use environment variables
4. **CORS**: Configure appropriate CORS policies
5. **Input Validation**: Validate all file uploads
6. **Rate Limiting**: Implement rate limiting on API endpoints
7. **GDPR/Privacy**: Implement data retention and deletion policies

## Testing

```bash
# Run development server
npm run dev

# Test locally at http://localhost:3000
# Test mobile responsiveness with browser DevTools
# Test accessibility with Lighthouse or WAVE
```

## Contributing

To contribute to MindWell:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

[Add your license here]

## Support

For issues, questions, or feature requests, please:
1. Check the `/docs/API_INTEGRATION.md` for setup guidance
2. Review the code comments
3. Check existing issues/discussions
4. Create a new issue with detailed description

## Legal

- **Privacy Policy**: Available at `/privacy`
- **Terms of Service**: Available at `/terms`
- **Medical Disclaimer**: Included throughout the application

Always consult with legal counsel regarding compliance with healthcare regulations in your jurisdiction.

---

**Built with care for mental health awareness. For informational purposes only.**
