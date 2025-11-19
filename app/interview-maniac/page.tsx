'use client'

import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Sidebar } from '@/components/navigation/Sidebar'
import { TopNav, Avatar } from '@/components/navigation/TopNav'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { PageSection } from '@/components/layout/PageSection'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/layout/Card'
import { Grid } from '@/components/layout/Grid'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Pill } from '@/components/ui/Pill'
import {
  Sparkles,
  Home,
  BookOpen,
  Target,
  Settings,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '/interview-maniac', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Stories',
    href: '/interview-maniac/stories',
    icon: <BookOpen className="h-5 w-5" />,
    badge: 12,
  },
  {
    label: 'Practice',
    href: '/interview-maniac/practice',
    icon: <Target className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/interview-maniac/settings',
    icon: <Settings className="h-5 w-5" />,
  },
]

const breadcrumbs = [
  { label: 'Interview Maniac', href: '/interview-maniac' },
  { label: 'Dashboard' },
]

const stories = [
  {
    id: 1,
    title: 'Led cross-functional team to launch mobile app',
    situation: 'Product launch behind schedule',
    tags: ['Leadership', 'Product'],
    lastPracticed: '2 days ago',
    practiced: 8,
    confidence: 'high',
  },
  {
    id: 2,
    title: 'Resolved critical production bug under pressure',
    situation: 'System outage affecting 10k users',
    tags: ['Problem Solving', 'Technical'],
    lastPracticed: '5 days ago',
    practiced: 12,
    confidence: 'high',
  },
  {
    id: 3,
    title: 'Improved team velocity by 40% with new process',
    situation: 'Team struggling with deliverables',
    tags: ['Process', 'Leadership'],
    lastPracticed: '1 week ago',
    practiced: 5,
    confidence: 'medium',
  },
  {
    id: 4,
    title: 'Negotiated conflict between engineering and design',
    situation: 'Disagreement on implementation approach',
    tags: ['Communication', 'Conflict'],
    lastPracticed: '2 weeks ago',
    practiced: 3,
    confidence: 'low',
  },
]

export default function InterviewManiacPage() {
  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-maniac flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Interview Maniac
              </span>
            </div>
          }
          navItems={navItems}
          footer={
            <div className="flex items-center gap-3">
              <Avatar fallback="JD" size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-neutral-200 truncate">
                  John Doe
                </div>
                <div className="text-xs text-neutral-500">View profile</div>
              </div>
            </div>
          }
        />
      }
      topNav={
        <TopNav
          title="Dashboard"
          actions={
            <Button leftIcon={<Plus className="h-4 w-4" />} size="sm">
              New Story
            </Button>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <PageSection>
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        {/* Stats Grid */}
        <Grid cols={3} gap={6} className="mb-8">
          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">
                    Total Stories
                  </div>
                  <div className="text-display-sm text-neutral-100">12</div>
                </div>
                <div className="p-3 rounded-xl bg-primary-500/20">
                  <BookOpen className="h-6 w-6 text-primary-400" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">
                    Practice Sessions
                  </div>
                  <div className="text-display-sm text-neutral-100">28</div>
                </div>
                <div className="p-3 rounded-xl bg-secondary-500/20">
                  <Target className="h-6 w-6 text-secondary-400" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">
                    Avg. Confidence
                  </div>
                  <div className="text-display-sm text-neutral-100">82%</div>
                </div>
                <div className="p-3 rounded-xl bg-success-500/20">
                  <TrendingUp className="h-6 w-6 text-success-400" />
                </div>
              </div>
            </CardBody>
          </Card>
        </Grid>

        {/* Stories Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-h3 text-neutral-100">Your Stories</h2>
          <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
            View All
          </Button>
        </div>

        <Grid cols={2} gap={6} className="mb-8">
          {stories.map((story) => (
            <Card key={story.id} variant="solid" hover>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-h5 text-neutral-100 flex-1">{story.title}</h3>
                  <Badge
                    variant={
                      story.confidence === 'high'
                        ? 'success'
                        : story.confidence === 'medium'
                        ? 'warning'
                        : 'error'
                    }
                    size="sm"
                  >
                    {story.confidence}
                  </Badge>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-body-sm text-neutral-400 mb-4">{story.situation}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {story.tags.map((tag) => (
                    <Pill key={tag} variant="primary" className="text-xs">
                      {tag}
                    </Pill>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-caption-sm text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{story.lastPracticed}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{story.practiced} practices</span>
                  </div>
                </div>
              </CardBody>
              <CardFooter>
                <Button variant="ghost" size="sm" className="w-full">
                  Practice Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </Grid>

        {/* CTA Card */}
        <Card variant="glow-teal">
          <CardBody className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500/20 text-primary-400 mb-4">
              <Plus className="h-8 w-8" />
            </div>
            <h3 className="text-h4 text-neutral-100 mb-2">
              Ready to add another story?
            </h3>
            <p className="text-body-sm text-neutral-400 mb-6 max-w-md mx-auto">
              Build your interview arsenal with more compelling stories from your
              experience.
            </p>
            <Button size="lg">Create New Story</Button>
          </CardBody>
        </Card>
      </PageSection>
    </AppShell>
  )
}
