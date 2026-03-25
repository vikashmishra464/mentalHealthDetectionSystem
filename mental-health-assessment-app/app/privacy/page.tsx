import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {/* Introduction */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Our Commitment to Your Privacy
            </h2>
            <p className="text-foreground leading-relaxed">
              MindWell is committed to protecting your privacy and ensuring you
              have a positive experience on our platform. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your
              information.
            </p>
          </section>

          {/* Data Collection */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Information We Collect
            </h2>
            <div className="space-y-4">
              <Card className="p-6 border-primary/10">
                <h3 className="font-semibold text-foreground mb-2">
                  Media Content
                </h3>
                <p className="text-muted-foreground">
                  Photos and videos you upload for analysis. These are processed
                  to generate emotional and stress level insights.
                </p>
              </Card>

              <Card className="p-6 border-primary/10">
                <h3 className="font-semibold text-foreground mb-2">
                  Analysis Results
                </h3>
                <p className="text-muted-foreground">
                  The insights and metrics generated from your submissions,
                  including stress levels, emotional sentiment, and wellness
                  indicators.
                </p>
              </Card>

              <Card className="p-6 border-primary/10">
                <h3 className="font-semibold text-foreground mb-2">
                  Usage Data
                </h3>
                <p className="text-muted-foreground">
                  Information about how you interact with the platform, such as
                  pages visited, time spent, and features used. This helps us
                  improve your experience.
                </p>
              </Card>
            </div>
          </section>

          {/* Data Usage */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              How We Use Your Data
            </h2>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>To provide and improve our analysis services</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>To personalize your experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>To understand how users interact with MindWell</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>To send you important updates about our service</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>To comply with legal obligations</span>
              </li>
            </ul>
          </section>

          {/* Data Security */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Data Security
            </h2>
            <p className="text-foreground leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your personal data against unauthorized access, alteration,
              disclosure, or destruction. All data transmissions are encrypted
              using secure protocols.
            </p>
            <p className="text-foreground leading-relaxed">
              However, no method of transmission over the Internet or electronic
              storage is 100% secure. While we strive to use commercially
              acceptable means to protect your personal data, we cannot
              guarantee absolute security.
            </p>
          </section>

          {/* Data Sharing */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Who We Share Your Data With
            </h2>
            <p className="text-foreground leading-relaxed">
              We do not sell, trade, or otherwise transfer to outside parties your
              personally identifiable information. This does not include trusted
              third parties who assist us in operating our website or conducting
              our business, so long as those parties agree to keep this
              information confidential.
            </p>
            <p className="text-foreground leading-relaxed">
              We may also release information when we believe release is
              appropriate to comply with the law or protect our and others'
              rights, privacy, safety, or property.
            </p>
          </section>

          {/* Your Rights */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Your Rights
            </h2>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Right to access your personal data</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Right to correct inaccurate data</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Right to request deletion of your data</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Right to object to data processing</span>
              </li>
            </ul>
          </section>

          {/* Important Disclaimer */}
          <Card className="p-6 border-destructive/20 bg-destructive/5">
            <h3 className="font-semibold text-foreground mb-2">Important</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              MindWell is for awareness and personal reflection purposes only. It
              is not a medical tool and should not be used as a substitute for
              professional medical advice, diagnosis, or treatment. If you are
              experiencing mental health concerns, please consult with a qualified
              healthcare professional.
            </p>
          </Card>

          {/* Contact */}
          <section className="space-y-4 pt-8 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground">
              Contact Us
            </h2>
            <p className="text-foreground">
              If you have questions about this Privacy Policy or our privacy
              practices, please contact us at:{' '}
              <a
                href="mailto:privacy@mindwell.app"
                className="text-accent hover:underline"
              >
                privacy@mindwell.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
