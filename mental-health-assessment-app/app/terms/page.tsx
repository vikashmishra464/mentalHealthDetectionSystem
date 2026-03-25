import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function TermsPage() {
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
          <h1 className="text-3xl font-bold text-foreground">Terms of Service</h1>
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
              Terms and Conditions
            </h2>
            <p className="text-foreground leading-relaxed">
              Welcome to MindWell. These terms and conditions outline the rules
              and regulations for the use of our website and services.
            </p>
          </section>

          {/* Use License */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              License to Use
            </h2>
            <p className="text-foreground leading-relaxed">
              Unless otherwise stated, MindWell and its licensors own the
              intellectual property rights for all material on the website. All
              intellectual property rights are reserved. You may view and print
              pages from the website for personal use, subject to restrictions
              set in these terms and conditions.
            </p>
          </section>

          {/* Restrictions */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Restrictions
            </h2>
            <p className="text-foreground mb-3">
              You are restricted from:
            </p>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Publishing any material from MindWell without consent</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>
                  Selling, renting, or sub-licensing material from the website
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>
                  Reproducing, duplicating, or copying material for commercial
                  purposes
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Accessing or attempting to gain unauthorized access</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent mt-1">•</span>
                <span>Harassing or causing distress or inconvenience</span>
              </li>
            </ul>
          </section>

          {/* Disclaimer */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Medical Disclaimer
            </h2>
            <Card className="p-6 border-destructive/20 bg-destructive/5">
              <p className="text-foreground leading-relaxed font-semibold mb-3">
                IMPORTANT: MindWell is for informational and self-awareness purposes only.
              </p>
              <p className="text-foreground leading-relaxed">
                The analysis and insights provided by MindWell are not medical advice
                and should not be used as a substitute for professional medical
                diagnosis, treatment, or advice from a qualified healthcare provider.
              </p>
              <p className="text-foreground leading-relaxed mt-3">
                If you are experiencing a mental health crisis or have concerns about
                your mental health, please seek immediate assistance from a qualified
                mental health professional or emergency services.
              </p>
            </Card>
          </section>

          {/* Limitations of Liability */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Limitations of Liability
            </h2>
            <p className="text-foreground leading-relaxed">
              In no event shall MindWell or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use MindWell, even if we or our authorized
              representative has been notified orally or in writing of the
              possibility of such damage.
            </p>
          </section>

          {/* Accuracy of Materials */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Accuracy of Materials
            </h2>
            <p className="text-foreground leading-relaxed">
              The materials appearing on MindWell could include technical,
              typographical, or photographic errors. MindWell does not warrant
              that any of the materials on its website are accurate, complete, or
              current. MindWell may make changes to the materials contained on
              its website at any time without notice.
            </p>
          </section>

          {/* Links */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Links to Third-Party Websites
            </h2>
            <p className="text-foreground leading-relaxed">
              MindWell has not reviewed all of the sites linked to its website
              and is not responsible for the contents of any such linked site.
              The inclusion of any link does not imply endorsement by MindWell
              of the site. Use of any such linked website is at the user&apos;s own
              risk.
            </p>
          </section>

          {/* Modifications */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Modifications
            </h2>
            <p className="text-foreground leading-relaxed">
              MindWell may revise these terms of service for its website at any
              time without notice. By using this website, you are agreeing to be
              bound by the then current version of these terms of service.
            </p>
          </section>

          {/* Governing Law */}
          <section className="space-y-4 pt-8 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground">
              Governing Law
            </h2>
            <p className="text-foreground">
              These terms and conditions are governed by and construed in
              accordance with the laws of applicable jurisdiction and you
              irrevocably submit to the exclusive jurisdiction of the courts
              located there.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
