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
import { Slider } from '@/components/ui/Slider'
import {
  Lightbulb,
  Home,
  Rocket,
  Settings,
  Mic,
  MicOff,
  Upload,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Phone,
  PhoneOff,
  Clock,
  User,
  Users,
  Building2,
  Target,
  TrendingUp,
  Shield,
  ArrowRight,
  FileText,
  CheckCircle2,
  AlertCircle,
  Database,
  Globe,
  DollarSign,
  MessageSquare,
  Search,
  Filter,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '/ideabrowser', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Ideas',
    href: '/ideabrowser/ideas',
    icon: <Lightbulb className="h-5 w-5" />,
    badge: 3,
  },
  {
    label: 'Calls',
    href: '/ideabrowser/calls',
    icon: <Phone className="h-5 w-5" />,
    badge: 8,
  },
  {
    label: 'Validation',
    href: '/ideabrowser/validation',
    icon: <Target className="h-5 w-5" />,
  },
  {
    label: 'Roadmap',
    href: '/ideabrowser/roadmap',
    icon: <Rocket className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/ideabrowser/settings',
    icon: <Settings className="h-5 w-5" />,
  },
]

const breadcrumbs = [
  { label: 'Ideabrowser', href: '/ideabrowser' },
  { label: 'Calls' },
]

// Sample transcript segments with speaker detection and timestamps
type TranscriptSegment = {
  id: number
  speaker: 'rep' | 'prospect'
  speakerName: string
  timestamp: string
  text: string
  crmSignal?: {
    field: string
    value: string
    confidence: number
  }
}

const sampleTranscript: TranscriptSegment[] = [
  {
    id: 1,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '0:00',
    text: "Hi Sarah, thanks for taking the time today. I know you mentioned your team's been dealing with some CRM adoption challenges — I'd love to hear more about that.",
  },
  {
    id: 2,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '0:15',
    text: "Yeah, absolutely. So we have about 200 reps and honestly, our Salesforce adoption is probably around 60%. The biggest complaint is the time it takes after every call to log everything.",
    crmSignal: {
      field: 'Company Size',
      value: '~200 reps',
      confidence: 95,
    },
  },
  {
    id: 3,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '0:38',
    text: "That's a common pain point we hear. How much time would you estimate reps spend on post-call data entry?",
  },
  {
    id: 4,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '0:47',
    text: "It's easily 30 minutes after every call. They have to fill in deal stage, next steps, objections, notes — and half the time they skip fields because they're rushing to the next call.",
    crmSignal: {
      field: 'Pain Point',
      value: '30+ min post-call data entry',
      confidence: 98,
    },
  },
  {
    id: 5,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '1:12',
    text: "Have you tried any solutions for this before?",
  },
  {
    id: 6,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '1:16',
    text: "We looked at Gong, and it's great for coaching and call analytics, but it doesn't actually push structured data back into Salesforce fields. We still need reps to do the CRM entry manually.",
    crmSignal: {
      field: 'Competitor',
      value: 'Gong (coaching only, no CRM push)',
      confidence: 92,
    },
  },
  {
    id: 7,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '1:41',
    text: "That's exactly the gap we fill. Our system listens to the call in real time and auto-populates the CRM — deal stage, next steps, objections, custom fields — all without any typing.",
  },
  {
    id: 8,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '2:04',
    text: "That sounds promising. My main concern would be security though. We're in healthcare, so we need HIPAA compliance. All our call recordings contain PHI.",
    crmSignal: {
      field: 'Objection',
      value: 'Security — HIPAA compliance required',
      confidence: 96,
    },
  },
  {
    id: 9,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '2:22',
    text: "Totally understand. We're SOC 2 Type II certified and we offer a HIPAA-compliant deployment option with BAA. Happy to walk your security team through our architecture.",
  },
  {
    id: 10,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '2:40',
    text: "Good to know. Our budget cycle kicks off in Q3, so if we could see a demo before then — maybe next Tuesday? I'd want to bring in our sales ops lead, Mike, too.",
    crmSignal: {
      field: 'Next Step',
      value: 'Demo next Tuesday with Sales Ops lead',
      confidence: 97,
    },
  },
  {
    id: 11,
    speaker: 'rep',
    speakerName: 'You',
    timestamp: '2:58',
    text: "Tuesday works great. I'll send over a one-pager and a calendar invite for you and Mike. Looking forward to it.",
  },
  {
    id: 12,
    speaker: 'prospect',
    speakerName: 'Sarah Chen',
    timestamp: '3:08',
    text: "Perfect. Thanks for reaching out — this could really move the needle for us.",
    crmSignal: {
      field: 'Interest Level',
      value: '8/10',
      confidence: 88,
    },
  },
]

// Extracted CRM fields from the call
type CrmField = {
  field: string
  value: string
  confidence: number
  source: string
  icon: React.ReactNode
}

const extractedFields: CrmField[] = [
  {
    field: 'Prospect',
    value: 'Sarah Chen, VP of Sales',
    confidence: 97,
    source: 'Speaker identification',
    icon: <User className="h-4 w-4 text-secondary-400" />,
  },
  {
    field: 'Company',
    value: 'Meridian Health',
    confidence: 95,
    source: 'Caller ID + mentioned',
    icon: <Building2 className="h-4 w-4 text-secondary-400" />,
  },
  {
    field: 'Industry',
    value: 'Healthcare SaaS',
    confidence: 91,
    source: 'HIPAA mention + context',
    icon: <Globe className="h-4 w-4 text-secondary-400" />,
  },
  {
    field: 'Team Size',
    value: '~200 reps',
    confidence: 95,
    source: '0:15 — "we have about 200 reps"',
    icon: <Users className="h-4 w-4 text-primary-400" />,
  },
  {
    field: 'Pain Points',
    value: '30+ min/call data entry, 60% CRM adoption, skipped fields',
    confidence: 98,
    source: '0:47 — time estimate + details',
    icon: <Target className="h-4 w-4 text-error-400" />,
  },
  {
    field: 'Competitor',
    value: 'Gong (coaching, no CRM auto-fill)',
    confidence: 92,
    source: '1:16 — direct mention',
    icon: <Shield className="h-4 w-4 text-warning-400" />,
  },
  {
    field: 'Objection',
    value: 'Security — HIPAA compliance required',
    confidence: 96,
    source: '2:04 — "we need HIPAA compliance"',
    icon: <AlertCircle className="h-4 w-4 text-warning-400" />,
  },
  {
    field: 'Interest Level',
    value: '8/10',
    confidence: 88,
    source: 'Sentiment analysis + language',
    icon: <TrendingUp className="h-4 w-4 text-success-400" />,
  },
  {
    field: 'Next Step',
    value: 'Demo next Tuesday — Sarah + Mike (Sales Ops)',
    confidence: 97,
    source: '2:40 — explicit agreement',
    icon: <ArrowRight className="h-4 w-4 text-primary-400" />,
  },
  {
    field: 'Timeline',
    value: 'Budget cycle starts Q3',
    confidence: 94,
    source: '2:40 — "budget cycle kicks off in Q3"',
    icon: <Clock className="h-4 w-4 text-accent-400" />,
  },
  {
    field: 'Deal Size (est.)',
    value: '$19,800/yr (200 seats x $99/mo)',
    confidence: 72,
    source: 'Team size x standard pricing',
    icon: <DollarSign className="h-4 w-4 text-success-400" />,
  },
]

// Recent calls list
type RecentCall = {
  id: number
  prospect: string
  company: string
  duration: string
  date: string
  fieldsExtracted: number
  crmSynced: boolean
  interest: number
  status: 'synced' | 'pending' | 'review'
}

const recentCalls: RecentCall[] = [
  {
    id: 1,
    prospect: 'Sarah Chen',
    company: 'Meridian Health',
    duration: '3:12',
    date: 'Today, 2:30 PM',
    fieldsExtracted: 11,
    crmSynced: false,
    interest: 8,
    status: 'review',
  },
  {
    id: 2,
    prospect: 'Marcus Rivera',
    company: 'TechFlow Systems',
    duration: '8:45',
    date: 'Today, 11:15 AM',
    fieldsExtracted: 9,
    crmSynced: true,
    interest: 6,
    status: 'synced',
  },
  {
    id: 3,
    prospect: 'Lisa Park',
    company: 'Greenfield Capital',
    duration: '5:22',
    date: 'Yesterday, 4:00 PM',
    fieldsExtracted: 7,
    crmSynced: true,
    interest: 9,
    status: 'synced',
  },
  {
    id: 4,
    prospect: 'James O\'Brien',
    company: 'Atlas Logistics',
    duration: '2:10',
    date: 'Yesterday, 1:30 PM',
    fieldsExtracted: 5,
    crmSynced: false,
    interest: 4,
    status: 'pending',
  },
  {
    id: 5,
    prospect: 'Priya Patel',
    company: 'NovaBridge AI',
    duration: '6:33',
    date: 'Mar 19, 10:00 AM',
    fieldsExtracted: 10,
    crmSynced: true,
    interest: 7,
    status: 'synced',
  },
]

function confidenceColor(confidence: number) {
  if (confidence >= 90) return 'text-success-400'
  if (confidence >= 75) return 'text-warning-400'
  return 'text-error-400'
}

function confidenceBg(confidence: number) {
  if (confidence >= 90) return 'bg-success-500/20 border-success-500/30'
  if (confidence >= 75) return 'bg-warning-500/20 border-warning-500/30'
  return 'bg-error-500/20 border-error-500/30'
}

export default function CallsPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTranscript, setShowTranscript] = useState(true)
  const [playbackPosition, setPlaybackPosition] = useState(48)
  const [selectedCall, setSelectedCall] = useState<number | null>(1)
  const [activeTab, setActiveTab] = useState<'recording' | 'history'>('recording')

  const totalDuration = '3:12'
  const currentTime = '1:32'

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-maniac flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Ideabrowser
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
                <div className="text-xs text-neutral-500">Founder</div>
              </div>
            </div>
          }
        />
      }
      topNav={
        <TopNav
          title="Call Recordings"
          actions={
            <div className="flex gap-2">
              <Button
                variant={isRecording ? 'primary' : 'outline'}
                size="sm"
                leftIcon={isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                onClick={() => setIsRecording(!isRecording)}
              >
                {isRecording ? 'Stop Recording' : 'Record Call'}
              </Button>
              <Button variant="ghost" size="sm" leftIcon={<Upload className="h-4 w-4" />}>
                Upload
              </Button>
            </div>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <PageSection>
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === 'recording' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('recording')}
            leftIcon={<Mic className="h-4 w-4" />}
          >
            Active Call
          </Button>
          <Button
            variant={activeTab === 'history' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('history')}
            leftIcon={<Clock className="h-4 w-4" />}
          >
            Call History
          </Button>
        </div>

        {activeTab === 'recording' && (
          <>
            {/* Recording Status Bar */}
            {isRecording && (
              <Card variant="glow-teal" className="mb-6">
                <CardBody>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-3 h-3 bg-error-500 rounded-full animate-pulse" />
                      <div className="absolute inset-0 w-3 h-3 bg-error-500 rounded-full animate-ping" />
                    </div>
                    <span className="text-body text-neutral-100 font-medium">Recording in progress</span>
                    <Badge variant="error" dot size="sm">LIVE</Badge>
                    <span className="text-caption text-neutral-400 ml-auto">
                      <Clock className="h-4 w-4 inline mr-1" />
                      0:42
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<PhoneOff className="h-4 w-4" />}
                      onClick={() => setIsRecording(false)}
                    >
                      End Call
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Main Content: Transcript + CRM Fields */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
              {/* Audio Player + Transcript (3 cols) */}
              <div className="lg:col-span-3 space-y-4">
                {/* Audio Player */}
                <Card variant="solid">
                  <CardBody>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-h5 text-neutral-100">Sarah Chen — Meridian Health</h3>
                        <span className="text-caption-sm text-neutral-500">Today, 2:30 PM</span>
                      </div>
                      <Badge variant="success" size="sm">11 fields extracted</Badge>
                    </div>

                    {/* Waveform visualization placeholder */}
                    <div className="relative h-16 bg-neutral-800/50 rounded-lg mb-3 overflow-hidden">
                      <div className="absolute inset-0 flex items-center px-2">
                        {Array.from({ length: 80 }).map((_, i) => {
                          const height = Math.sin(i * 0.3) * 30 + Math.random() * 20 + 10
                          const isPlayed = (i / 80) * 100 < playbackPosition
                          return (
                            <div
                              key={i}
                              className="flex-1 mx-px rounded-full transition-colors"
                              style={{
                                height: `${height}%`,
                                backgroundColor: isPlayed
                                  ? 'rgba(20, 184, 166, 0.8)'
                                  : 'rgba(115, 115, 115, 0.4)',
                              }}
                            />
                          )
                        })}
                      </div>
                      {/* Playhead */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-primary-400 transition-all"
                        style={{ left: `${playbackPosition}%` }}
                      />
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setPlaybackPosition(Math.max(0, playbackPosition - 10))}
                        >
                          <SkipBack className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
                        >
                          {isPlaying
                            ? <Pause className="h-5 w-5" />
                            : <Play className="h-5 w-5 ml-0.5" />
                          }
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setPlaybackPosition(Math.min(100, playbackPosition + 10))}
                        >
                          <SkipForward className="h-4 w-4" />
                        </Button>
                      </div>
                      <span className="text-caption text-neutral-400 font-mono">
                        {currentTime} / {totalDuration}
                      </span>
                      <div className="flex-1">
                        <Slider
                          value={playbackPosition}
                          onChange={(e) => setPlaybackPosition(Number(e.target.value))}
                          min={0}
                          max={100}
                          showValue={false}
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowTranscript(!showTranscript)}
                      >
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardBody>
                </Card>

                {/* Transcript */}
                {showTranscript && (
                  <Card variant="glass">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-h5 text-neutral-100">Transcript</h3>
                        <div className="flex gap-2">
                          <Pill variant="primary" className="text-xs">
                            <User className="h-3 w-3 inline mr-1" />
                            You
                          </Pill>
                          <Pill variant="accent" className="text-xs">
                            <User className="h-3 w-3 inline mr-1" />
                            Sarah Chen
                          </Pill>
                        </div>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                        {sampleTranscript.map((seg) => (
                          <div key={seg.id} className="flex gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              seg.speaker === 'rep'
                                ? 'bg-primary-500/20 text-primary-400'
                                : 'bg-accent-500/20 text-accent-400'
                            }`}>
                              <User className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-caption font-semibold ${
                                  seg.speaker === 'rep' ? 'text-primary-400' : 'text-accent-400'
                                }`}>
                                  {seg.speakerName}
                                </span>
                                <span className="text-caption-sm text-neutral-600">{seg.timestamp}</span>
                              </div>
                              <p className="text-body-sm text-neutral-300">{seg.text}</p>
                              {seg.crmSignal && (
                                <div className={`mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border ${confidenceBg(seg.crmSignal.confidence)}`}>
                                  <Database className="h-3 w-3 text-secondary-400" />
                                  <span className="text-caption-sm text-neutral-300">
                                    {seg.crmSignal.field}:
                                  </span>
                                  <span className="text-caption-sm text-neutral-100 font-medium">
                                    {seg.crmSignal.value}
                                  </span>
                                  <span className={`text-caption-sm ${confidenceColor(seg.crmSignal.confidence)}`}>
                                    {seg.crmSignal.confidence}%
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                )}
              </div>

              {/* Extracted CRM Fields Sidebar (2 cols) */}
              <div className="lg:col-span-2 space-y-4">
                <Card variant="glow-blue">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Database className="h-5 w-5 text-secondary-400" />
                        <h3 className="text-h5 text-neutral-100">Extracted Fields</h3>
                      </div>
                      <Badge variant="success" size="sm">{extractedFields.length} found</Badge>
                    </div>
                  </CardHeader>
                  <CardBody>
                    <div className="space-y-3">
                      {extractedFields.map((field) => (
                        <div key={field.field} className="group">
                          <div className="flex items-start gap-2.5">
                            <div className="mt-0.5 shrink-0">{field.icon}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-caption text-neutral-400">{field.field}</span>
                                <span className={`text-caption-sm font-mono ${confidenceColor(field.confidence)}`}>
                                  {field.confidence}%
                                </span>
                              </div>
                              <div className="text-body-sm text-neutral-100 break-words">
                                {field.value}
                              </div>
                              <div className="text-caption-sm text-neutral-600 mt-0.5">
                                {field.source}
                              </div>
                            </div>
                          </div>
                          {field !== extractedFields[extractedFields.length - 1] && (
                            <div className="border-b border-neutral-800/50 mt-3" />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardBody>
                  <CardFooter>
                    <div className="flex gap-2 w-full">
                      <Button variant="primary" size="sm" className="flex-1" leftIcon={<Database className="h-4 w-4" />}>
                        Push to Salesforce
                      </Button>
                      <Button variant="ghost" size="sm" leftIcon={<FileText className="h-4 w-4" />}>
                        Edit
                      </Button>
                    </div>
                  </CardFooter>
                </Card>

                {/* Quick Stats */}
                <Card variant="glass">
                  <CardBody>
                    <h4 className="text-caption text-neutral-400 mb-3 uppercase tracking-wider">Call Summary</h4>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-body-sm text-neutral-400">Duration</span>
                        <span className="text-body-sm text-neutral-100 font-medium">3:12</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-body-sm text-neutral-400">Talk ratio</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-neutral-800 rounded-full overflow-hidden flex">
                            <div className="h-full bg-primary-500 rounded-l-full" style={{ width: '35%' }} />
                            <div className="h-full bg-accent-500 rounded-r-full" style={{ width: '65%' }} />
                          </div>
                          <span className="text-caption-sm text-neutral-500">35/65</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-body-sm text-neutral-400">Sentiment</span>
                        <Badge variant="success" size="sm">Positive</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-body-sm text-neutral-400">Avg. confidence</span>
                        <span className="text-body-sm text-success-400 font-medium">93%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-body-sm text-neutral-400">Time saved</span>
                        <span className="text-body-sm text-primary-400 font-medium">~32 min</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>

            {/* Upload zone */}
            <Card variant="glass" className="mb-8">
              <CardBody>
                <div className="border-2 border-dashed border-neutral-700 rounded-xl p-8 text-center hover:border-primary-500/50 transition-colors cursor-pointer">
                  <Upload className="h-10 w-10 text-neutral-500 mx-auto mb-3" />
                  <h3 className="text-h5 text-neutral-200 mb-1">Upload a call recording</h3>
                  <p className="text-body-sm text-neutral-500 mb-3">
                    Drag and drop an audio file, or click to browse. Supports MP3, WAV, M4A, WebM.
                  </p>
                  <Button variant="outline" size="sm">Choose File</Button>
                </div>
              </CardBody>
            </Card>
          </>
        )}

        {activeTab === 'history' && (
          <>
            {/* Stats row */}
            <Grid cols={4} gap={4} className="mb-6">
              <Card variant="glass">
                <CardBody>
                  <div className="text-caption text-neutral-400 mb-1">Total Calls</div>
                  <div className="text-display-sm text-neutral-100">47</div>
                  <div className="text-caption-sm text-success-400 mt-1">+8 this week</div>
                </CardBody>
              </Card>
              <Card variant="glass">
                <CardBody>
                  <div className="text-caption text-neutral-400 mb-1">Fields Extracted</div>
                  <div className="text-display-sm text-neutral-100">384</div>
                  <div className="text-caption-sm text-neutral-500 mt-1">8.2 avg/call</div>
                </CardBody>
              </Card>
              <Card variant="glass">
                <CardBody>
                  <div className="text-caption text-neutral-400 mb-1">CRM Synced</div>
                  <div className="text-display-sm text-neutral-100">89%</div>
                  <div className="text-caption-sm text-success-400 mt-1">42/47 calls</div>
                </CardBody>
              </Card>
              <Card variant="glass">
                <CardBody>
                  <div className="text-caption text-neutral-400 mb-1">Time Saved</div>
                  <div className="text-display-sm text-neutral-100">24h</div>
                  <div className="text-caption-sm text-primary-400 mt-1">~31 min/call</div>
                </CardBody>
              </Card>
            </Grid>

            {/* Call list */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-h3 text-neutral-100">Recent Calls</h2>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" leftIcon={<Filter className="h-4 w-4" />}>
                  Filter
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Search className="h-4 w-4" />}>
                  Search
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {recentCalls.map((call) => (
                <Card
                  key={call.id}
                  variant={selectedCall === call.id ? 'glow-blue' : 'solid'}
                  hover
                >
                  <CardBody>
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        call.interest >= 7
                          ? 'bg-success-500/20 text-success-400'
                          : call.interest >= 5
                          ? 'bg-warning-500/20 text-warning-400'
                          : 'bg-neutral-700 text-neutral-400'
                      }`}>
                        <Phone className="h-5 w-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="text-h6 text-neutral-100 truncate">{call.prospect}</h4>
                          <span className="text-caption-sm text-neutral-500">{call.company}</span>
                        </div>
                        <div className="flex items-center gap-3 text-caption-sm text-neutral-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {call.duration}
                          </span>
                          <span>{call.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-caption-sm text-neutral-400">
                            {call.fieldsExtracted} fields
                          </div>
                          <div className="flex items-center gap-1 text-caption-sm">
                            <span className="text-neutral-500">Interest:</span>
                            <span className={
                              call.interest >= 7
                                ? 'text-success-400'
                                : call.interest >= 5
                                ? 'text-warning-400'
                                : 'text-neutral-400'
                            }>
                              {call.interest}/10
                            </span>
                          </div>
                        </div>

                        <Badge
                          variant={
                            call.status === 'synced'
                              ? 'success'
                              : call.status === 'review'
                              ? 'warning'
                              : 'neutral'
                          }
                          size="sm"
                        >
                          {call.status === 'synced' && <CheckCircle2 className="h-3 w-3 mr-1 inline" />}
                          {call.status === 'review' && <AlertCircle className="h-3 w-3 mr-1 inline" />}
                          {call.status.charAt(0).toUpperCase() + call.status.slice(1)}
                        </Badge>

                        <ChevronRight className="h-4 w-4 text-neutral-600" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </>
        )}
      </PageSection>
    </AppShell>
  )
}
