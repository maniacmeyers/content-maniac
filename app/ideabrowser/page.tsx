'use client'

import { useState, useMemo } from 'react'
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
import { Textarea } from '@/components/ui/Textarea'
import {
  Lightbulb,
  Home,
  Rocket,
  BarChart3,
  Settings,
  Plus,
  TrendingUp,
  DollarSign,
  Mic,
  Database,
  Users,
  CheckCircle2,
  Circle,
  ArrowRight,
  Zap,
  Target,
  Shield,
  Globe,
  MessageSquare,
  FileText,
  Phone,
  Send,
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
  { label: 'Voice-to-CRM' },
]

type NextStep = {
  id: number
  title: string
  description: string
  phase: string
  effort: 'Low' | 'Medium' | 'High'
  impact: 'Low' | 'Medium' | 'High'
  status: 'done' | 'in_progress' | 'next' | 'upcoming'
}

const nextSteps: NextStep[] = [
  {
    id: 1,
    title: 'Customer discovery interviews',
    description: 'Talk to 20 sales reps and managers about their call-to-CRM pain points. Focus on time spent on manual data entry, missed fields, and CRM adoption rates.',
    phase: 'Validate',
    effort: 'Low',
    impact: 'High',
    status: 'done',
  },
  {
    id: 2,
    title: 'Competitive landscape analysis',
    description: 'Map out Gong, Chorus, Salesforce Einstein, and smaller players. Identify the gap — most focus on coaching, not CRM automation.',
    phase: 'Validate',
    effort: 'Low',
    impact: 'High',
    status: 'done',
  },
  {
    id: 3,
    title: 'Build speech-to-structured-data prototype',
    description: 'Use Whisper for transcription + an LLM to extract structured fields (deal size, next steps, objections, sentiment). Test against 50 real sales call recordings.',
    phase: 'Build',
    effort: 'High',
    impact: 'High',
    status: 'in_progress',
  },
  {
    id: 4,
    title: 'Salesforce & HubSpot integration POC',
    description: 'Build a working connector that auto-populates CRM fields from extracted call data. Measure accuracy vs. manual entry.',
    phase: 'Build',
    effort: 'High',
    impact: 'High',
    status: 'next',
  },
  {
    id: 5,
    title: 'Design the field-mapping UI',
    description: 'Sales ops need to configure which spoken signals map to which CRM fields. Build a drag-and-drop mapping interface.',
    phase: 'Build',
    effort: 'Medium',
    impact: 'Medium',
    status: 'upcoming',
  },
  {
    id: 6,
    title: 'Recruit 5 design partners',
    description: 'Get 5 mid-market sales teams (20-100 reps) to trial the product. Offer free access in exchange for weekly feedback.',
    phase: 'Launch',
    effort: 'Medium',
    impact: 'High',
    status: 'upcoming',
  },
  {
    id: 7,
    title: 'Define pricing model',
    description: 'Test per-seat ($49-99/rep/mo) vs. per-call pricing. Model the path to $5M ARR — likely ~500 seats at $99/mo or 200 teams at $2K/mo.',
    phase: 'Launch',
    effort: 'Low',
    impact: 'High',
    status: 'upcoming',
  },
  {
    id: 8,
    title: 'SOC 2 compliance kickoff',
    description: 'Sales call recordings are sensitive. Start SOC 2 Type II early — it is a dealbreaker for enterprise buyers.',
    phase: 'Scale',
    effort: 'High',
    impact: 'Medium',
    status: 'upcoming',
  },
]

const marketSignals = [
  { label: 'TAM', value: '$4.2B', sublabel: 'Sales intelligence market' },
  { label: 'Pain severity', value: '9/10', sublabel: 'Avg from 20 interviews' },
  { label: 'Willingness to pay', value: '$89/seat', sublabel: 'Median response' },
  { label: 'Time saved', value: '45 min/day', sublabel: 'Per rep estimate' },
]

const riskItems = [
  { risk: 'CRM platforms build native voice features', mitigation: 'Move fast, own the integration layer across CRMs' },
  { risk: 'Transcription accuracy in noisy calls', mitigation: 'Fine-tune models on sales-specific vocabulary' },
  { risk: 'Enterprise security requirements', mitigation: 'SOC 2 + on-prem deployment option' },
]

function statusIcon(status: NextStep['status']) {
  switch (status) {
    case 'done':
      return <CheckCircle2 className="h-5 w-5 text-success-400" />
    case 'in_progress':
      return <Zap className="h-5 w-5 text-warning-400 animate-pulse" />
    case 'next':
      return <ArrowRight className="h-5 w-5 text-primary-400" />
    default:
      return <Circle className="h-5 w-5 text-neutral-600" />
  }
}

function statusBadge(status: NextStep['status']) {
  switch (status) {
    case 'done':
      return <Badge variant="success" size="sm">Done</Badge>
    case 'in_progress':
      return <Badge variant="warning" size="sm">In Progress</Badge>
    case 'next':
      return <Badge variant="info" size="sm">Up Next</Badge>
    default:
      return <Badge variant="default" size="sm">Upcoming</Badge>
  }
}

function effortBadge(level: 'Low' | 'Medium' | 'High') {
  const variant = level === 'Low' ? 'success' : level === 'Medium' ? 'warning' : 'error'
  return <Badge variant={variant} size="sm">{level} effort</Badge>
}

const bdrFields = [
  { key: 'prospect', label: 'Prospect Name & Title', icon: <Users className="h-4 w-4 text-secondary-400" /> },
  { key: 'company', label: 'Company & Industry', icon: <Globe className="h-4 w-4 text-secondary-400" /> },
  { key: 'painPoints', label: 'Pain Points Mentioned', icon: <Target className="h-4 w-4 text-error-400" /> },
  { key: 'interest', label: 'Interest Level (1-10)', icon: <TrendingUp className="h-4 w-4 text-success-400" /> },
  { key: 'objections', label: 'Objections Raised', icon: <Shield className="h-4 w-4 text-warning-400" /> },
  { key: 'nextStep', label: 'Agreed Next Step', icon: <ArrowRight className="h-4 w-4 text-primary-400" /> },
  { key: 'timeline', label: 'Decision Timeline', icon: <Clock className="h-4 w-4 text-accent-400" /> },
  { key: 'notes', label: 'Additional Context', icon: <FileText className="h-4 w-4 text-neutral-400" /> },
]

const sampleBdrDump = `Just got off a cold call with Sarah Chen, VP of Sales at Meridian Health (healthcare SaaS, ~200 reps). She's frustrated — her team spends 30+ min after every call logging notes into Salesforce. They tried Gong but it's all about coaching, doesn't push data back into CRM fields automatically. She said their CRM adoption is at 60% because reps hate the data entry. Budget cycle starts in Q3, she wants to see a demo before then. Main objection was security — they need HIPAA compliance since they're in healthcare. I'd rate interest at 8/10. Next step: sending a one-pager and scheduling a 30-min demo for her and the sales ops lead next Tuesday.`

const sampleParsed: Record<string, string> = {
  prospect: 'Sarah Chen, VP of Sales',
  company: 'Meridian Health — Healthcare SaaS, ~200 reps',
  painPoints: 'Reps spend 30+ min/call on manual CRM entry. 60% CRM adoption rate. Gong doesn\'t auto-fill CRM fields.',
  interest: '8/10',
  objections: 'Security — needs HIPAA compliance (healthcare)',
  nextStep: 'Send one-pager, schedule 30-min demo next Tuesday (Sarah + Sales Ops lead)',
  timeline: 'Budget cycle starts Q3, wants demo before then',
  notes: 'Current tool is Gong (coaching only). Key differentiator for us: automatic CRM field population.',
}

export default function IdeabrowserPage() {
  const [activePhase, setActivePhase] = useState<string | null>(null)
  const [brainDump, setBrainDump] = useState('')
  const [parsedOutput, setParsedOutput] = useState<Record<string, string> | null>(null)
  const [showExample, setShowExample] = useState(false)

  const filteredSteps = activePhase
    ? nextSteps.filter((s) => s.phase === activePhase)
    : nextSteps

  const phases = ['Validate', 'Build', 'Launch', 'Scale']
  const completedCount = nextSteps.filter((s) => s.status === 'done').length
  const progressPct = Math.round((completedCount / nextSteps.length) * 100)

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
          title="Voice-to-CRM"
          actions={
            <Button leftIcon={<Plus className="h-4 w-4" />} size="sm">
              New Idea
            </Button>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <PageSection>
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        {/* Idea Header */}
        <Card variant="glow-teal" className="mb-8">
          <CardBody>
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-primary-500/20 shrink-0">
                <Mic className="h-10 w-10 text-primary-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-h2 text-neutral-100">
                    Voice-to-CRM Automation
                  </h1>
                  <Badge variant="success" size="lg">$5M ARR</Badge>
                </div>
                <p className="text-body text-neutral-300 mb-4">
                  Software that turns sales calls into automated CRM data entry. Reps talk,
                  the system listens, and the CRM fills itself — deal stages, next steps,
                  objections, and custom fields all captured without typing.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Pill variant="primary">SaaS</Pill>
                  <Pill variant="secondary">AI / ML</Pill>
                  <Pill variant="accent">Sales Tech</Pill>
                  <Pill variant="primary">Voice AI</Pill>
                  <Pill variant="secondary">CRM Integration</Pill>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Market Signals */}
        <h2 className="text-h3 text-neutral-100 mb-4">Market Signals</h2>
        <Grid cols={4} gap={4} className="mb-8">
          {marketSignals.map((signal) => (
            <Card key={signal.label} variant="glass">
              <CardBody>
                <div className="text-caption text-neutral-400 mb-1">
                  {signal.label}
                </div>
                <div className="text-display-sm text-neutral-100">{signal.value}</div>
                <div className="text-caption-sm text-neutral-500 mt-1">
                  {signal.sublabel}
                </div>
              </CardBody>
            </Card>
          ))}
        </Grid>

        {/* BDR Brain Dump */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-h3 text-neutral-100">BDR Brain Dump</h2>
            <Badge variant="info" size="sm">Cold Call Mode</Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (!showExample) {
                setBrainDump(sampleBdrDump)
                setParsedOutput(sampleParsed)
                setShowExample(true)
              } else {
                setBrainDump('')
                setParsedOutput(null)
                setShowExample(false)
              }
            }}
          >
            {showExample ? 'Clear Example' : 'See Example'}
          </Button>
        </div>
        <Card variant="glass" className="mb-4">
          <CardBody>
            <div className="flex items-start gap-3 mb-3">
              <Phone className="h-5 w-5 text-primary-400 mt-1 shrink-0" />
              <p className="text-body-sm text-neutral-300">
                Just got off a cold call? Dump everything here — who you talked to, what they said,
                objections, interest level, next steps. We&apos;ll format it into a clean CRM-ready call log.
              </p>
            </div>
            <Textarea
              placeholder="I just talked to [name] at [company]. They're dealing with [pain point]... Their main objection was [objection]. Interest level is [1-10]. Next step is [action]..."
              value={brainDump}
              onChange={(e) => setBrainDump(e.target.value)}
              rows={5}
              className="mb-3"
            />
            <div className="flex items-center gap-3">
              <Button
                leftIcon={<Send className="h-4 w-4" />}
                size="sm"
                onClick={() => {
                  if (brainDump.trim()) {
                    setParsedOutput(sampleParsed)
                  }
                }}
                disabled={!brainDump.trim()}
              >
                Parse Brain Dump
              </Button>
              <span className="text-caption-sm text-neutral-500">
                AI extracts structured fields from your free-form notes
              </span>
            </div>
          </CardBody>
        </Card>

        {parsedOutput && (
          <Card variant="glow-blue" className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-secondary-400" />
                  <h3 className="text-h5 text-neutral-100">Formatted Call Log</h3>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" leftIcon={<MessageSquare className="h-4 w-4" />}>
                    Push to CRM
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {bdrFields.map((field) => {
                  const value = parsedOutput[field.key]
                  if (!value) return null
                  return (
                    <div key={field.key} className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">{field.icon}</div>
                      <div>
                        <div className="text-caption text-neutral-400 mb-0.5">{field.label}</div>
                        <div className="text-body-sm text-neutral-200">{value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardBody>
          </Card>
        )}

        {!parsedOutput && <div className="mb-8" />}

        {/* Progress bar */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-h3 text-neutral-100">What&apos;s Next</h2>
          <span className="text-caption text-neutral-400">
            {completedCount}/{nextSteps.length} steps ({progressPct}%)
          </span>
        </div>
        <div className="w-full h-2 bg-neutral-800 rounded-full mb-6">
          <div
            className="h-2 bg-gradient-maniac rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Phase filter */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activePhase === null ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActivePhase(null)}
          >
            All
          </Button>
          {phases.map((phase) => (
            <Button
              key={phase}
              variant={activePhase === phase ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setActivePhase(activePhase === phase ? null : phase)}
            >
              {phase}
            </Button>
          ))}
        </div>

        {/* Next Steps */}
        <div className="space-y-4 mb-8">
          {filteredSteps.map((step) => (
            <Card
              key={step.id}
              variant={step.status === 'next' ? 'glow-blue' : 'solid'}
              hover={step.status !== 'done'}
            >
              <CardBody>
                <div className="flex items-start gap-4">
                  <div className="mt-0.5">{statusIcon(step.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`text-h5 ${step.status === 'done' ? 'text-neutral-500 line-through' : 'text-neutral-100'}`}>
                        {step.title}
                      </h3>
                      {statusBadge(step.status)}
                      <Pill variant="secondary" className="text-xs">{step.phase}</Pill>
                    </div>
                    <p className={`text-body-sm mb-3 ${step.status === 'done' ? 'text-neutral-600' : 'text-neutral-400'}`}>
                      {step.description}
                    </p>
                    <div className="flex items-center gap-3">
                      {effortBadge(step.effort)}
                      <Badge variant={step.impact === 'High' ? 'success' : step.impact === 'Medium' ? 'warning' : 'default'} size="sm">
                        {step.impact} impact
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Risk Radar */}
        <h2 className="text-h3 text-neutral-100 mb-4">Risk Radar</h2>
        <Grid cols={3} gap={4} className="mb-8">
          {riskItems.map((item) => (
            <Card key={item.risk} variant="glass">
              <CardBody>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-error-400" />
                  <span className="text-caption text-error-400 font-semibold uppercase">Risk</span>
                </div>
                <p className="text-body-sm text-neutral-200 mb-3">{item.risk}</p>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-success-400" />
                  <span className="text-caption text-success-400 font-semibold uppercase">Mitigation</span>
                </div>
                <p className="text-body-sm text-neutral-400">{item.mitigation}</p>
              </CardBody>
            </Card>
          ))}
        </Grid>

        {/* CTA */}
        <Card variant="glow-purple">
          <CardBody className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-500/20 text-accent-400 mb-4">
              <Rocket className="h-8 w-8" />
            </div>
            <h3 className="text-h4 text-neutral-100 mb-2">
              Ready to validate faster?
            </h3>
            <p className="text-body-sm text-neutral-400 mb-6 max-w-md mx-auto">
              The next critical move is building the Salesforce & HubSpot integration POC.
              Prove the CRM auto-fill works and design partners will line up.
            </p>
            <Button size="lg" leftIcon={<Zap className="h-5 w-5" />}>
              Start CRM Integration POC
            </Button>
          </CardBody>
        </Card>
      </PageSection>
    </AppShell>
  )
}
