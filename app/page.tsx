import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/layout/Card'
import { PageSection } from '@/components/layout/PageSection'
import { Grid } from '@/components/layout/Grid'
import { Sparkles, Calendar, Heart, Brain } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <PageSection className="py-20">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-display-lg text-gradient mb-6">
            Maniac Design System
          </h1>
          <p className="text-body-lg text-neutral-300 mb-8">
            A dark, glassmorphic UI component library for building beautiful React apps
            with Tailwind CSS. Futuristic, bold, and ready for your next project.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/interview-maniac">
              <Button size="lg" leftIcon={<Sparkles className="h-5 w-5" />}>
                View Examples
              </Button>
            </Link>
            <Link href="https://github.com" target="_blank">
              <Button variant="outline" size="lg">
                Documentation
              </Button>
            </Link>
          </div>
        </div>

        {/* Example Apps */}
        <Grid cols={4} gap={6}>
          <Link href="/interview-maniac">
            <Card variant="glow-teal" hover className="h-full">
              <CardBody className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500/20 text-primary-400 mb-4">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="text-h4 text-neutral-100 mb-2">
                  Interview Maniac
                </h3>
                <p className="text-body-sm text-neutral-400">
                  Practice your interview stories and track your progress with an
                  elegant dashboard.
                </p>
              </CardBody>
            </Card>
          </Link>

          <Link href="/schedule-maniac">
            <Card variant="glow-blue" hover className="h-full">
              <CardBody className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary-500/20 text-secondary-400 mb-4">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-h4 text-neutral-100 mb-2">
                  Schedule Maniac
                </h3>
                <p className="text-body-sm text-neutral-400">
                  Manage your time like a pro with time blocks, tasks, and a focus
                  timer.
                </p>
              </CardBody>
            </Card>
          </Link>

          <Link href="/faith-maniac">
            <Card variant="glow-purple" hover className="h-full">
              <CardBody className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-500/20 text-accent-400 mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-h4 text-neutral-100 mb-2">Faith Maniac</h3>
                <p className="text-body-sm text-neutral-400">
                  Reflect and journal with morning, evening, and gratitude prompts.
                </p>
              </CardBody>
            </Card>
          </Link>

          <Link href="/therapist-maniac">
            <Card variant="glow-teal" hover className="h-full">
              <CardBody className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500/20 text-primary-400 mb-4">
                  <Brain className="h-8 w-8" />
                </div>
                <h3 className="text-h4 text-neutral-100 mb-2">
                  Therapist Maniac
                </h3>
                <p className="text-body-sm text-neutral-400">
                  ADHD support chatbot with coping strategies and emotional tools.
                </p>
              </CardBody>
            </Card>
          </Link>
        </Grid>
      </PageSection>
    </div>
  )
}
