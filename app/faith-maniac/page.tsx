'use client'

import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Sidebar } from '@/components/navigation/Sidebar'
import { TopNav, Avatar } from '@/components/navigation/TopNav'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { PageSection } from '@/components/layout/PageSection'
import { Card, CardHeader, CardBody } from '@/components/layout/Card'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import {
  Heart,
  Home,
  BookOpen,
  Sunrise,
  Sunset,
  Sparkles,
  Settings,
  Save,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '/faith-maniac', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Journal',
    href: '/faith-maniac/journal',
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    label: 'Morning',
    href: '/faith-maniac/morning',
    icon: <Sunrise className="h-5 w-5" />,
  },
  {
    label: 'Evening',
    href: '/faith-maniac/evening',
    icon: <Sunset className="h-5 w-5" />,
  },
  {
    label: 'Gratitude',
    href: '/faith-maniac/gratitude',
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/faith-maniac/settings',
    icon: <Settings className="h-5 w-5" />,
  },
]

const breadcrumbs = [
  { label: 'Faith Maniac', href: '/faith-maniac' },
  { label: 'Journal' },
]

export default function FaithManiacPage() {
  const [morningReflection, setMorningReflection] = useState('')
  const [eveningReflection, setEveningReflection] = useState('')
  const [gratitude1, setGratitude1] = useState('')
  const [gratitude2, setGratitude2] = useState('')
  const [gratitude3, setGratitude3] = useState('')

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Faith Maniac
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
          title={
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span>Today, November 19</span>
              <Button variant="ghost" size="icon">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          }
          actions={
            <Button
              leftIcon={<Save className="h-4 w-4" />}
              size="sm"
              variant="outline"
            >
              Save Entry
            </Button>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <PageSection maxWidth="4xl">
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        {/* Quote of the Day */}
        <Card variant="glow-purple" className="mb-8">
          <CardBody className="text-center py-8">
            <Sparkles className="h-8 w-8 text-accent-400 mx-auto mb-4" />
            <blockquote className="text-body-lg text-neutral-100 italic mb-2 max-w-2xl mx-auto">
              "Be still, and know that I am God."
            </blockquote>
            <cite className="text-caption text-neutral-400">Psalm 46:10</cite>
          </CardBody>
        </Card>

        <div className="space-y-6">
          {/* Morning Reflection */}
          <Card variant="glass">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning-500/20">
                  <Sunrise className="h-5 w-5 text-warning-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-h5 text-neutral-100">Morning Reflection</h2>
                  <p className="text-caption-sm text-neutral-400">
                    Start your day with intention
                  </p>
                </div>
                <Badge variant="warning" size="sm">
                  Morning
                </Badge>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    What am I grateful for this morning?
                  </label>
                  <Textarea
                    value={morningReflection}
                    onChange={(e) => setMorningReflection(e.target.value)}
                    placeholder="Take a moment to reflect on the blessings in your life..."
                    rows={4}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    What is my intention for today?
                  </label>
                  <Textarea
                    placeholder="How do you want to show up today? What values will guide you?"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Prayer or affirmation
                  </label>
                  <Textarea
                    placeholder="A prayer, verse, or affirmation to carry with you..."
                    rows={3}
                  />
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Evening Reflection */}
          <Card variant="glass">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary-500/20">
                  <Sunset className="h-5 w-5 text-secondary-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-h5 text-neutral-100">Evening Reflection</h2>
                  <p className="text-caption-sm text-neutral-400">
                    Review your day with grace
                  </p>
                </div>
                <Badge variant="info" size="sm">
                  Evening
                </Badge>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    What brought me joy today?
                  </label>
                  <Textarea
                    value={eveningReflection}
                    onChange={(e) => setEveningReflection(e.target.value)}
                    placeholder="Reflect on the moments that lifted your spirit..."
                    rows={4}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Where did I see growth or learning?
                  </label>
                  <Textarea
                    placeholder="What lessons did today offer? How did you grow?"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    What am I releasing or letting go of?
                  </label>
                  <Textarea
                    placeholder="Surrender the worries, mistakes, or burdens from today..."
                    rows={3}
                  />
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Gratitude */}
          <Card variant="glow-teal">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary-500/20">
                  <Heart className="h-5 w-5 text-primary-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-h5 text-neutral-100">Three Things I'm Grateful For</h2>
                  <p className="text-caption-sm text-neutral-400">
                    Cultivate an attitude of gratitude
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    1. I am grateful for...
                  </label>
                  <Textarea
                    value={gratitude1}
                    onChange={(e) => setGratitude1(e.target.value)}
                    placeholder="A person, moment, or blessing..."
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    2. I am grateful for...
                  </label>
                  <Textarea
                    value={gratitude2}
                    onChange={(e) => setGratitude2(e.target.value)}
                    placeholder="Something that brought you peace or joy..."
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    3. I am grateful for...
                  </label>
                  <Textarea
                    value={gratitude3}
                    onChange={(e) => setGratitude3(e.target.value)}
                    placeholder="A simple pleasure or gift..."
                    rows={2}
                  />
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Save Actions */}
          <div className="flex items-center justify-end gap-3">
            <Button variant="ghost">Clear All</Button>
            <Button leftIcon={<Save className="h-4 w-4" />}>
              Save Today's Journal
            </Button>
          </div>
        </div>

        {/* Streak Card */}
        <Card variant="solid" className="mt-8">
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-caption text-neutral-400 mb-1">
                  Current Streak
                </div>
                <div className="text-display-md text-gradient">7 Days</div>
              </div>
              <div className="text-right">
                <div className="text-caption text-neutral-400 mb-1">
                  Total Entries
                </div>
                <div className="text-display-md text-neutral-100">42</div>
              </div>
              <div className="text-right">
                <div className="text-caption text-neutral-400 mb-1">
                  This Month
                </div>
                <div className="text-display-md text-neutral-100">18</div>
              </div>
            </div>
          </CardBody>
        </Card>
      </PageSection>
    </AppShell>
  )
}
