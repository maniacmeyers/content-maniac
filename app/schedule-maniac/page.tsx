'use client'

import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Sidebar } from '@/components/navigation/Sidebar'
import { TopNav, Avatar } from '@/components/navigation/TopNav'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { PageSection } from '@/components/layout/PageSection'
import { Card, CardHeader, CardBody } from '@/components/layout/Card'
import { Grid } from '@/components/layout/Grid'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Pill } from '@/components/ui/Pill'
import { Toggle } from '@/components/ui/Toggle'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import {
  Calendar,
  Home,
  ListTodo,
  Timer,
  Settings,
  Plus,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '/schedule-maniac', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Calendar',
    href: '/schedule-maniac/calendar',
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    label: 'Tasks',
    href: '/schedule-maniac/tasks',
    icon: <ListTodo className="h-5 w-5" />,
    badge: 7,
  },
  {
    label: 'Focus Timer',
    href: '/schedule-maniac/timer',
    icon: <Timer className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/schedule-maniac/settings',
    icon: <Settings className="h-5 w-5" />,
  },
]

const breadcrumbs = [
  { label: 'Schedule Maniac', href: '/schedule-maniac' },
  { label: 'Day View' },
]

const timeBlocks = [
  {
    id: 1,
    time: '9:00 - 10:30',
    title: 'Deep Work: Feature Development',
    type: 'focus',
    status: 'completed',
  },
  {
    id: 2,
    time: '10:30 - 11:00',
    title: 'Team Standup',
    type: 'meeting',
    status: 'completed',
  },
  {
    id: 3,
    time: '11:00 - 12:30',
    title: 'Code Review & PR Feedback',
    type: 'focus',
    status: 'in_progress',
  },
  {
    id: 4,
    time: '12:30 - 13:30',
    title: 'Lunch Break',
    type: 'break',
    status: 'upcoming',
  },
  {
    id: 5,
    time: '13:30 - 15:00',
    title: 'Design System Architecture',
    type: 'focus',
    status: 'upcoming',
  },
  {
    id: 6,
    time: '15:00 - 15:30',
    title: 'Sprint Planning Meeting',
    type: 'meeting',
    status: 'upcoming',
  },
  {
    id: 7,
    time: '15:30 - 17:00',
    title: 'Testing & Documentation',
    type: 'focus',
    status: 'upcoming',
  },
]

const tasks = [
  { id: 1, title: 'Review pull requests', priority: 'high', completed: false },
  { id: 2, title: 'Update design system docs', priority: 'medium', completed: false },
  { id: 3, title: 'Fix navigation bug', priority: 'high', completed: true },
  { id: 4, title: 'Write unit tests', priority: 'medium', completed: false },
  { id: 5, title: 'Team 1:1 prep', priority: 'low', completed: false },
]

export default function ScheduleManiacPage() {
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary-500 to-accent-500 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Schedule Maniac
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
            <>
              <SegmentedControl
                options={[
                  { value: 'day', label: 'Day' },
                  { value: 'week', label: 'Week' },
                  { value: 'month', label: 'Month' },
                ]}
                value="day"
              />
              <Button leftIcon={<Plus className="h-4 w-4" />} size="sm">
                New Block
              </Button>
            </>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <PageSection>
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Time Blocks - Main Content */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-h4 text-neutral-100">Time Blocks</h2>
              <div className="text-caption text-neutral-400">
                4 of 7 blocks remaining
              </div>
            </div>

            {timeBlocks.map((block) => (
              <Card
                key={block.id}
                variant={
                  block.status === 'in_progress'
                    ? 'glow-blue'
                    : block.status === 'completed'
                    ? 'glass'
                    : 'solid'
                }
                className={block.status === 'completed' ? 'opacity-60' : ''}
              >
                <CardBody className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {block.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-success-400" />
                    ) : block.status === 'in_progress' ? (
                      <div className="h-5 w-5 rounded-full border-2 border-secondary-400 border-t-transparent animate-spin" />
                    ) : (
                      <Clock className="h-5 w-5 text-neutral-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-h6 text-neutral-100">{block.title}</h3>
                      <Badge
                        variant={
                          block.type === 'focus'
                            ? 'info'
                            : block.type === 'meeting'
                            ? 'warning'
                            : 'neutral'
                        }
                        size="sm"
                      >
                        {block.type}
                      </Badge>
                    </div>
                    <div className="text-caption text-neutral-400">{block.time}</div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Sidebar - Tasks & Focus Timer */}
          <div className="space-y-6">
            {/* Focus Timer Card */}
            <Card variant="glow-teal">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Timer className="h-5 w-5 text-primary-400" />
                  <h3 className="text-h5 text-neutral-100">Focus Timer</h3>
                </div>
              </CardHeader>
              <CardBody className="text-center">
                <div className="text-display-lg text-neutral-100 mb-6 font-mono">
                  {focusMinutes}:00
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full mb-4"
                  leftIcon={
                    isTimerRunning ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )
                  }
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                >
                  {isTimerRunning ? 'Pause' : 'Start Focus'}
                </Button>
                <div className="space-y-3">
                  <SegmentedControl
                    options={[
                      { value: '15', label: '15m' },
                      { value: '25', label: '25m' },
                      { value: '45', label: '45m' },
                    ]}
                    value={focusMinutes.toString()}
                    onChange={(val) => setFocusMinutes(parseInt(val))}
                  />
                  <Toggle
                    label="Auto-start breaks"
                    description="Start break timer automatically"
                  />
                </div>
              </CardBody>
            </Card>

            {/* Today's Tasks */}
            <Card variant="solid">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ListTodo className="h-5 w-5 text-neutral-400" />
                    <h3 className="text-h5 text-neutral-100">Today's Tasks</h3>
                  </div>
                  <Badge variant="info" size="sm">
                    {tasks.filter((t) => !t.completed).length}
                  </Badge>
                </div>
              </CardHeader>
              <CardBody className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-start gap-3 ${
                      task.completed ? 'opacity-50' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      className="mt-1 h-4 w-4 rounded border-neutral-700 bg-neutral-800 text-primary-500 focus:ring-2 focus:ring-primary-500"
                      readOnly
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm ${
                          task.completed
                            ? 'line-through text-neutral-500'
                            : 'text-neutral-200'
                        }`}
                      >
                        {task.title}
                      </div>
                      <Pill
                        variant={
                          task.priority === 'high'
                            ? 'error'
                            : task.priority === 'medium'
                            ? 'warning'
                            : 'default'
                        }
                        className="mt-1 text-xs"
                      >
                        {task.priority}
                      </Pill>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Quick Stats */}
            <Card variant="glass">
              <CardBody>
                <div className="text-caption text-neutral-400 mb-3">
                  Today's Progress
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-neutral-300">Focus Time</span>
                      <span className="text-neutral-100 font-semibold">3.5h / 6h</span>
                    </div>
                    <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                        style={{ width: '58%' }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-neutral-300">Tasks Done</span>
                      <span className="text-neutral-100 font-semibold">1 / 5</span>
                    </div>
                    <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                        style={{ width: '20%' }}
                      />
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </PageSection>
    </AppShell>
  )
}
