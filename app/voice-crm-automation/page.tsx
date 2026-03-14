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
  Mic,
  Home,
  Lightbulb,
  Target,
  Settings,
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Rocket,
  Shield,
  BarChart3,
  Globe,
  Clock,
  Database,
  Phone,
  BrainCircuit,
} from 'lucide-react'

const navItems = [
  { label: 'Overview', href: '/voice-crm-automation', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Validation',
    href: '/voice-crm-automation#validation',
    icon: <Target className="h-5 w-5" />,
    badge: 5,
  },
  {
    label: 'Roadmap',
    href: '/voice-crm-automation#roadmap',
    icon: <Rocket className="h-5 w-5" />,
  },
  {
    label: 'Settings',
    href: '/voice-crm-automation#settings',
    icon: <Settings className="h-5 w-5" />,
  },
]

const breadcrumbs = [
  { label: 'Ideabrowser', href: '/' },
  { label: 'Voice-to-CRM Automation' },
]

const validationSteps = [
  {
    id: 1,
    title: 'Customer Discovery Interviews',
    description: 'Interview 30 sales managers at mid-market companies ($10M-$100M revenue) to validate pain points around manual CRM data entry after calls.',
    status: 'next',
    priority: 'critical',
    tags: ['Research', 'Validation'],
    metric: 'Target: 30 interviews in 3 weeks',
    keyQuestions: [
      'How many hours/week does your team spend on CRM entry?',
      'What data gets lost between calls and CRM updates?',
      'What have you tried before? Why did it fail?',
    ],
  },
  {
    id: 2,
    title: 'Competitive Landscape Deep-Dive',
    description: 'Map all existing solutions (Gong, Chorus, Fireflies, Salesforce Einstein) and identify the specific gap in automated field-level CRM population.',
    status: 'next',
    priority: 'high',
    tags: ['Research', 'Strategy'],
    metric: 'Map 15+ competitors, find 3 defensible differentiators',
    keyQuestions: [
      'Where do Gong/Chorus stop short on CRM write-back?',
      'What integration gaps exist with Salesforce/HubSpot?',
      'Is there a wedge for SMB teams underserved by enterprise tools?',
    ],
  },
  {
    id: 3,
    title: 'Build Voice-to-Fields Prototype',
    description: 'Build a working demo that records a mock sales call, transcribes it, extracts structured data (deal size, next steps, objections), and populates CRM fields.',
    status: 'pending',
    priority: 'high',
    tags: ['Engineering', 'Product'],
    metric: '90%+ extraction accuracy on 10 test calls',
    keyQuestions: [
      'Which ASR engine gives best sales jargon accuracy?',
      'Can LLM extraction reliably map to custom CRM fields?',
      'What latency is acceptable for post-call processing?',
    ],
  },
  {
    id: 4,
    title: 'Design Pricing & Packaging',
    description: 'Model pricing tiers based on per-seat, per-call, or platform fee. Validate willingness to pay with discovery interview contacts.',
    status: 'pending',
    priority: 'medium',
    tags: ['Business', 'Pricing'],
    metric: '$200-500/seat/month target validated with 10 prospects',
    keyQuestions: [
      'Per-seat vs per-call vs hybrid pricing?',
      'What is the ROI story (hours saved x hourly cost)?',
      'Can we anchor to Gong pricing ($100-150/user) and charge a premium for CRM automation?',
    ],
  },
  {
    id: 5,
    title: 'Secure 3 Design Partners',
    description: 'Convert discovery interview contacts into paid design partners who commit to 6-month pilot with feedback loops.',
    status: 'pending',
    priority: 'medium',
    tags: ['Sales', 'Partnerships'],
    metric: '3 signed LOIs with $1K-5K/month commitments',
    keyQuestions: [
      'What CRM do they use (Salesforce, HubSpot, Pipedrive)?',
      'Will they give API access for integration testing?',
      'What does success look like after 90 days?',
    ],
  },
]

const marketData = {
  tam: '$12.4B',
  tamLabel: 'Conversation Intelligence + CRM Automation TAM',
  sam: '$3.1B',
  samLabel: 'Mid-market sales teams (50-500 reps)',
  som: '$5M',
  somLabel: 'Year 3 ARR target (1,000 seats)',
}

const risks = [
  {
    title: 'Platform Risk',
    description: 'Salesforce or HubSpot ships native voice-to-CRM, collapsing the market.',
    severity: 'high',
    mitigation: 'Go multi-CRM from day one. Build proprietary extraction models that outperform generic solutions.',
  },
  {
    title: 'Gong/Chorus Expansion',
    description: 'Incumbents add automated CRM write-back to their existing platform.',
    severity: 'high',
    mitigation: 'Focus on accuracy and customization depth. Enterprise tools have rigid schemas; we own flexible mapping.',
  },
  {
    title: 'ASR Accuracy in Noisy Calls',
    description: 'Poor audio quality on mobile/car calls reduces extraction accuracy below usable threshold.',
    severity: 'medium',
    mitigation: 'Use ensemble ASR approach. Add human-in-the-loop review for low-confidence extractions.',
  },
  {
    title: 'CRM Integration Complexity',
    description: 'Custom fields, validation rules, and workflows vary wildly between orgs.',
    severity: 'medium',
    mitigation: 'Build a mapping studio UI. Start with Salesforce + HubSpot only; prove the model before expanding.',
  },
]

const techStack = [
  { name: 'Speech-to-Text', tool: 'Deepgram / AssemblyAI', why: 'Best accuracy for sales conversations, speaker diarization' },
  { name: 'LLM Extraction', tool: 'Claude API', why: 'Structured output, tool use for field mapping, high accuracy on nuanced sales data' },
  { name: 'CRM Integration', tool: 'Salesforce + HubSpot APIs', why: 'Covers 70%+ of target market' },
  { name: 'Telephony', tool: 'Twilio / Native dialer SDKs', why: 'Call recording, real-time streaming, broad compatibility' },
  { name: 'Backend', tool: 'Next.js + PostgreSQL', why: 'Rapid iteration, real-time capabilities, familiar stack' },
  { name: 'Queue / Processing', tool: 'BullMQ + Redis', why: 'Async call processing, retry logic, job monitoring' },
]

const revenueModel = [
  { year: 'Month 6', seats: 50, arr: '$150K', milestone: '3 design partners live' },
  { year: 'Year 1', seats: 200, arr: '$600K', milestone: 'Product-market fit signal' },
  { year: 'Year 2', seats: 600, arr: '$2.1M', milestone: 'Series A ready' },
  { year: 'Year 3', seats: 1500, arr: '$5M+', milestone: 'Category leadership in SMB' },
]

export default function VoiceCRMAutomationPage() {
  const [expandedRisk, setExpandedRisk] = useState<number | null>(null)

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-maniac flex items-center justify-center">
                <Mic className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Voice-to-CRM
              </span>
            </div>
          }
          navItems={navItems}
          footer={
            <div className="flex items-center gap-3">
              <Avatar fallback="IM" size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-neutral-200 truncate">
                  Idea Maniac
                </div>
                <div className="text-xs text-neutral-500">Ideabrowser</div>
              </div>
            </div>
          }
        />
      }
      topNav={
        <TopNav
          title="Voice-to-CRM Automation"
          actions={
            <Badge variant="success" size="md">
              $5M ARR Potential
            </Badge>
          }
          avatar={<Avatar fallback="IM" />}
        />
      }
    >
      <PageSection>
        <Breadcrumbs items={breadcrumbs} className="mb-6" />

        {/* Idea Summary Hero */}
        <Card variant="glow-teal" className="mb-8">
          <CardBody className="py-8">
            <div className="flex items-start gap-6">
              <div className="hidden md:flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-500/20 text-primary-400 flex-shrink-0">
                <Mic className="h-10 w-10" />
              </div>
              <div className="flex-1">
                <h1 className="text-h2 text-neutral-100 mb-3">
                  Voice-to-CRM: Turn Sales Calls into Automated Data Entry
                </h1>
                <p className="text-body text-neutral-300 mb-4 max-w-3xl">
                  Software that listens to sales calls in real-time, extracts key data points
                  (deal size, next steps, objections, contact info, sentiment), and automatically
                  populates the right CRM fields — eliminating hours of manual entry per rep per week.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Pill variant="primary">B2B SaaS</Pill>
                  <Pill variant="primary">Sales Tech</Pill>
                  <Pill variant="primary">Voice AI</Pill>
                  <Pill variant="primary">CRM Automation</Pill>
                  <Pill variant="default">Mid-Market</Pill>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Market Size Stats */}
        <Grid cols={3} gap={6} className="mb-8">
          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">{marketData.tamLabel}</div>
                  <div className="text-display-sm text-neutral-100">{marketData.tam}</div>
                  <div className="text-caption-sm text-primary-400 mt-1">TAM</div>
                </div>
                <div className="p-3 rounded-xl bg-primary-500/20">
                  <Globe className="h-6 w-6 text-primary-400" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">{marketData.samLabel}</div>
                  <div className="text-display-sm text-neutral-100">{marketData.sam}</div>
                  <div className="text-caption-sm text-secondary-400 mt-1">SAM</div>
                </div>
                <div className="p-3 rounded-xl bg-secondary-500/20">
                  <Users className="h-6 w-6 text-secondary-400" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card variant="glass">
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption text-neutral-400 mb-1">{marketData.somLabel}</div>
                  <div className="text-display-sm text-neutral-100">{marketData.som}</div>
                  <div className="text-caption-sm text-success-400 mt-1">SOM (Year 3)</div>
                </div>
                <div className="p-3 rounded-xl bg-success-500/20">
                  <DollarSign className="h-6 w-6 text-success-400" />
                </div>
              </div>
            </CardBody>
          </Card>
        </Grid>

        {/* What's Next: Validation Steps */}
        <div className="mb-6 flex items-center justify-between" id="validation">
          <h2 className="text-h3 text-neutral-100">What&apos;s Next: Validation Roadmap</h2>
          <Badge variant="info" size="md">5 Steps</Badge>
        </div>

        <div className="space-y-4 mb-10">
          {validationSteps.map((step, index) => (
            <Card
              key={step.id}
              variant={step.status === 'next' ? 'glow-blue' : 'solid'}
              hover
            >
              <CardBody>
                <div className="flex items-start gap-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${
                    step.status === 'next'
                      ? 'bg-secondary-500/20 text-secondary-400'
                      : 'bg-neutral-800 text-neutral-500'
                  }`}>
                    <span className="font-display font-bold text-lg">{step.id}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-h5 text-neutral-100">{step.title}</h3>
                      <Badge
                        variant={
                          step.priority === 'critical'
                            ? 'error'
                            : step.priority === 'high'
                            ? 'warning'
                            : 'info'
                        }
                        size="sm"
                      >
                        {step.priority}
                      </Badge>
                    </div>
                    <p className="text-body-sm text-neutral-400 mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {step.tags.map((tag) => (
                        <Pill key={tag} variant="primary" className="text-xs">
                          {tag}
                        </Pill>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-caption-sm text-primary-400 mb-4">
                      <BarChart3 className="h-4 w-4" />
                      <span>{step.metric}</span>
                    </div>
                    <div className="bg-neutral-900/50 rounded-xl p-4">
                      <div className="text-caption text-neutral-400 mb-2">Key Questions to Answer:</div>
                      <ul className="space-y-1.5">
                        {step.keyQuestions.map((q, i) => (
                          <li key={i} className="flex items-start gap-2 text-body-sm text-neutral-300">
                            <Lightbulb className="h-4 w-4 text-accent-400 flex-shrink-0 mt-0.5" />
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Revenue Model */}
        <div className="mb-6 flex items-center justify-between" id="roadmap">
          <h2 className="text-h3 text-neutral-100">Revenue Trajectory</h2>
          <Badge variant="success" size="md">Path to $5M</Badge>
        </div>

        <Card variant="glass" className="mb-8">
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-800">
                    <th className="text-left text-caption text-neutral-400 pb-3 pr-6">Timeline</th>
                    <th className="text-left text-caption text-neutral-400 pb-3 pr-6">Seats</th>
                    <th className="text-left text-caption text-neutral-400 pb-3 pr-6">ARR</th>
                    <th className="text-left text-caption text-neutral-400 pb-3">Milestone</th>
                  </tr>
                </thead>
                <tbody>
                  {revenueModel.map((row, i) => (
                    <tr key={i} className="border-b border-neutral-800/50 last:border-0">
                      <td className="py-3 pr-6">
                        <span className="text-body font-medium text-neutral-200">{row.year}</span>
                      </td>
                      <td className="py-3 pr-6">
                        <span className="text-body text-neutral-300">{row.seats}</span>
                      </td>
                      <td className="py-3 pr-6">
                        <span className="text-body font-semibold text-primary-400">{row.arr}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-body-sm text-neutral-400">{row.milestone}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        {/* Proposed Tech Stack */}
        <div className="mb-6">
          <h2 className="text-h3 text-neutral-100">Proposed Tech Stack</h2>
        </div>

        <Grid cols={2} gap={4} className="mb-10">
          {techStack.map((tech, i) => (
            <Card key={i} variant="solid" hover>
              <CardBody>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 flex-shrink-0">
                    {i === 0 ? <Phone className="h-5 w-5" /> :
                     i === 1 ? <BrainCircuit className="h-5 w-5" /> :
                     i === 2 ? <Database className="h-5 w-5" /> :
                     i === 3 ? <Mic className="h-5 w-5" /> :
                     i === 4 ? <Globe className="h-5 w-5" /> :
                     <Zap className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="text-caption text-neutral-400">{tech.name}</div>
                    <div className="text-body font-medium text-neutral-100 mb-1">{tech.tool}</div>
                    <div className="text-caption-sm text-neutral-500">{tech.why}</div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </Grid>

        {/* Risks */}
        <div className="mb-6">
          <h2 className="text-h3 text-neutral-100">Key Risks & Mitigations</h2>
        </div>

        <div className="space-y-4 mb-10">
          {risks.map((risk, i) => (
            <Card key={i} variant="solid" hover>
              <CardBody>
                <button
                  className="w-full text-left"
                  onClick={() => setExpandedRisk(expandedRisk === i ? null : i)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`h-5 w-5 ${
                        risk.severity === 'high' ? 'text-error-400' : 'text-warning-400'
                      }`} />
                      <h3 className="text-h5 text-neutral-100">{risk.title}</h3>
                      <Badge
                        variant={risk.severity === 'high' ? 'error' : 'warning'}
                        size="sm"
                      >
                        {risk.severity}
                      </Badge>
                    </div>
                    <ArrowRight className={`h-4 w-4 text-neutral-500 transition-transform ${
                      expandedRisk === i ? 'rotate-90' : ''
                    }`} />
                  </div>
                </button>
                {expandedRisk === i && (
                  <div className="mt-4 pl-8 space-y-3">
                    <p className="text-body-sm text-neutral-400">{risk.description}</p>
                    <div className="flex items-start gap-2 bg-neutral-900/50 rounded-lg p-3">
                      <Shield className="h-4 w-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-caption text-primary-400 mb-1">Mitigation</div>
                        <p className="text-body-sm text-neutral-300">{risk.mitigation}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Bottom Line CTA */}
        <Card variant="glow-teal">
          <CardBody className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500/20 text-primary-400 mb-4">
              <Rocket className="h-8 w-8" />
            </div>
            <h3 className="text-h4 text-neutral-100 mb-2">
              Bottom Line: Start with Customer Discovery
            </h3>
            <p className="text-body-sm text-neutral-400 mb-4 max-w-2xl mx-auto">
              The $5M ARR path is real if the pain is real. The #1 next action is booking 30
              sales manager interviews to validate that manual CRM entry is painful enough to
              pay $300-500/seat/month to solve. Everything else follows from that signal.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button size="lg" leftIcon={<Users className="h-5 w-5" />}>
                Start Customer Discovery
              </Button>
              <Button variant="outline" size="lg" leftIcon={<Zap className="h-5 w-5" />}>
                Build Prototype
              </Button>
            </div>
          </CardBody>
        </Card>
      </PageSection>
    </AppShell>
  )
}
