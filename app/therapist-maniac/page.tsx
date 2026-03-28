'use client'

import { useState, useRef, useEffect } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Sidebar } from '@/components/navigation/Sidebar'
import { TopNav, Avatar } from '@/components/navigation/TopNav'
import { PageSection } from '@/components/layout/PageSection'
import { Card, CardHeader, CardBody } from '@/components/layout/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Pill } from '@/components/ui/Pill'
import {
  Brain,
  Home,
  MessageCircle,
  Lightbulb,
  Target,
  Timer,
  BookOpen,
  Settings,
  Send,
  Zap,
  Heart,
  RefreshCw,
} from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface QuickPrompt {
  label: string
  message: string
  icon: React.ReactNode
}

const navItems = [
  { label: 'Chat', href: '/therapist-maniac', icon: <MessageCircle className="h-5 w-5" /> },
  { label: 'Coping Tools', href: '/therapist-maniac/tools', icon: <Lightbulb className="h-5 w-5" /> },
  { label: 'Focus Timer', href: '/therapist-maniac/focus', icon: <Timer className="h-5 w-5" /> },
  { label: 'Goals', href: '/therapist-maniac/goals', icon: <Target className="h-5 w-5" /> },
  { label: 'Resources', href: '/therapist-maniac/resources', icon: <BookOpen className="h-5 w-5" /> },
  { label: 'Settings', href: '/therapist-maniac/settings', icon: <Settings className="h-5 w-5" /> },
]

const quickPrompts: QuickPrompt[] = [
  {
    label: 'I can\'t focus',
    message: 'I\'m having trouble focusing right now. Can you help me with some strategies?',
    icon: <Zap className="h-4 w-4" />,
  },
  {
    label: 'Feeling overwhelmed',
    message: 'I\'m feeling really overwhelmed by everything I need to do. How can I manage this?',
    icon: <RefreshCw className="h-4 w-4" />,
  },
  {
    label: 'Need motivation',
    message: 'I\'m struggling with motivation and procrastination. What can I do?',
    icon: <Target className="h-4 w-4" />,
  },
  {
    label: 'Emotional regulation',
    message: 'I\'m having trouble managing my emotions right now. Can we talk about that?',
    icon: <Heart className="h-4 w-4" />,
  },
]

const therapeuticResponses: Record<string, string[]> = {
  focus: [
    "It sounds like focusing is tough right now, and that's completely valid. Here are a few things that can help:\n\n**1. Body Doubling** - Try working alongside someone (even virtually). The presence of another person can help anchor your attention.\n\n**2. The 5-Minute Rule** - Commit to just 5 minutes of the task. Often, starting is the hardest part, and momentum takes over.\n\n**3. Remove Distractions** - Put your phone in another room, use a website blocker, or try noise-canceling headphones with brown noise.\n\n**4. Break It Down** - Split your task into tiny, concrete steps. Instead of \"write report,\" try \"open document and write the first sentence.\"\n\nWhat feels most doable for you right now?",
    "I hear you - difficulty focusing is one of the most frustrating parts of ADHD. Let's try something together:\n\n**Quick Reset Exercise:**\n1. Stand up and stretch for 30 seconds\n2. Take 3 deep breaths (in for 4, hold for 4, out for 6)\n3. Name 5 things you can see around you\n4. Pick ONE small task to start with\n\nRemember: your brain isn't broken - it just needs the right conditions to engage. What are you trying to focus on? Maybe I can help you break it into smaller pieces.",
  ],
  overwhelmed: [
    "Feeling overwhelmed is so common with ADHD, and it makes complete sense. When everything feels urgent, nothing gets done. Let's slow down together.\n\n**The Brain Dump Method:**\n1. Write down EVERYTHING that's on your mind (no organizing yet)\n2. Circle the 3 most important items\n3. Pick just ONE to start with\n4. Set a timer for 25 minutes and work on that one thing\n\n**Remember:** You don't have to do everything today. Progress, not perfection.\n\nWould you like to do a brain dump together right now?",
    "I can feel the weight of what you're carrying. Let's take this one step at a time.\n\n**First, breathe.** In for 4... hold for 4... out for 6.\n\n**Now, let's reframe:** You're not behind - you're exactly where you are, and that's okay.\n\n**The Priority Matrix:**\n- **Urgent + Important** = Do first\n- **Important + Not Urgent** = Schedule it\n- **Urgent + Not Important** = Delegate or simplify\n- **Not Urgent + Not Important** = Let it go\n\nWhat's weighing on you the most? Let's talk through it.",
  ],
  motivation: [
    "Procrastination with ADHD isn't about laziness - it's about your brain's relationship with dopamine and interest. Here are some ADHD-friendly motivation strategies:\n\n**1. Pair It** - Combine a boring task with something enjoyable (music, a favorite drink, a cozy spot)\n\n**2. Gamify It** - Set challenges, use a timer, track streaks, or reward yourself after completing tasks\n\n**3. Accountability** - Tell someone your plan or use a co-working session\n\n**4. Lower the Bar** - \"Done\" beats \"perfect.\" Give yourself permission to do a B- job\n\n**5. Tap Into Urgency** - Sometimes creating a (healthy) deadline can activate your brain\n\nWhat usually gets you going? Let's build on what already works for you.",
    "Let's be honest - ADHD and motivation have a complicated relationship. Your brain craves novelty and interest, not necessarily what's \"important.\"\n\n**Here's what helps:**\n\n**Make It Novel** - Change your environment, use a new app, or try a different approach\n\n**Make It Urgent** - Set a timer, create a deadline, or tell someone you'll finish by a certain time\n\n**Make It Interesting** - Find the one aspect of the task that intrigues you and start there\n\n**Make It Rewarding** - Plan something you enjoy after the task (even small rewards work!)\n\nYou're not lazy. Your brain just needs the right spark. What are you putting off right now?",
  ],
  emotional: [
    "Emotional dysregulation is a core part of ADHD that doesn't get talked about enough. Your feelings are real and valid.\n\n**TIPP Technique (for intense emotions):**\n- **T**emperature - Splash cold water on your face or hold ice\n- **I**ntense Exercise - Even 5 minutes of movement helps\n- **P**aced Breathing - Slow exhales activate your calming system\n- **P**rogressive Relaxation - Tense and release muscle groups\n\n**Then reflect:**\n- What triggered this feeling?\n- Is this emotion proportional to the situation?\n- What do I need right now?\n\nYou're allowed to feel your feelings. What's coming up for you?",
    "I'm glad you brought this up. Emotional intensity with ADHD is real - you feel things deeply and quickly, and that's both a strength and a challenge.\n\n**In this moment:**\n1. **Name it** - What emotion are you feeling? (Naming it reduces its intensity)\n2. **Locate it** - Where do you feel it in your body?\n3. **Accept it** - \"I'm feeling [emotion] and that's okay\"\n4. **Choose** - What would be helpful right now?\n\n**Grounding exercise:** Press your feet firmly into the floor. Feel the chair supporting you. Take one slow breath.\n\nThere's no wrong way to feel. Would you like to talk more about what's happening?",
  ],
  default: [
    "Thank you for sharing that with me. I'm here to support you.\n\nAs an ADHD-focused support companion, I can help with:\n- **Focus strategies** when you can't concentrate\n- **Overwhelm management** when everything feels like too much\n- **Motivation techniques** for procrastination\n- **Emotional regulation** tools for intense feelings\n- **Daily planning** that works with your ADHD brain\n\nWhat would be most helpful for you right now?",
    "I appreciate you opening up. Living with ADHD has unique challenges, and seeking support is a sign of strength.\n\nHere's what I want you to know: **ADHD is not a character flaw.** It's a different way your brain processes the world, and with the right strategies, you can thrive.\n\nWhat's on your mind today? I'm here to listen and help however I can.",
  ],
}

function getResponse(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('focus') || lower.includes('concentrate') || lower.includes('distract') || lower.includes('attention')) {
    const responses = therapeuticResponses.focus
    return responses[Math.floor(Math.random() * responses.length)]
  }
  if (lower.includes('overwhelm') || lower.includes('too much') || lower.includes('stressed') || lower.includes('anxiety') || lower.includes('anxious')) {
    const responses = therapeuticResponses.overwhelmed
    return responses[Math.floor(Math.random() * responses.length)]
  }
  if (lower.includes('motivat') || lower.includes('procrastinat') || lower.includes('lazy') || lower.includes('start') || lower.includes('stuck')) {
    const responses = therapeuticResponses.motivation
    return responses[Math.floor(Math.random() * responses.length)]
  }
  if (lower.includes('emotion') || lower.includes('angry') || lower.includes('sad') || lower.includes('frustrat') || lower.includes('upset') || lower.includes('cry') || lower.includes('mood')) {
    const responses = therapeuticResponses.emotional
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const responses = therapeuticResponses.default
  return responses[Math.floor(Math.random() * responses.length)]
}

const initialMessage: Message = {
  id: '1',
  role: 'assistant',
  content:
    "Hi there! I'm your ADHD support companion. I'm here to help you navigate the unique challenges that come with ADHD - whether it's focus, overwhelm, motivation, or emotional regulation.\n\n**I'm not a replacement for professional therapy**, but I can offer evidence-based strategies, coping tools, and a supportive space to work through what you're feeling.\n\nWhat's going on today? You can type freely or use the quick prompts below to get started.",
  timestamp: new Date(),
}

export default function TherapistManiacPage() {
  const [messages, setMessages] = useState<Message[]>([initialMessage])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate thinking delay
    setTimeout(() => {
      const response = getResponse(content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleQuickPrompt = (prompt: QuickPrompt) => {
    sendMessage(prompt.message)
  }

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-gradient">
                Therapist Maniac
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
              <Brain className="h-5 w-5 text-primary-400" />
              <span>ADHD Support Chat</span>
              <Badge variant="success" size="sm" dot>
                Online
              </Badge>
            </div>
          }
          actions={
            <Button
              leftIcon={<RefreshCw className="h-4 w-4" />}
              size="sm"
              variant="outline"
              onClick={() => {
                setMessages([initialMessage])
                setInput('')
              }}
            >
              New Chat
            </Button>
          }
          avatar={<Avatar fallback="JD" />}
        />
      }
    >
      <div className="flex flex-col h-[calc(100vh-64px)]">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scrollbar-thin">
          <PageSection maxWidth="4xl" className="mx-auto">
            {/* Disclaimer Banner */}
            <Card variant="solid" className="mb-6">
              <CardBody className="py-3">
                <p className="text-caption text-neutral-400 text-center">
                  This is an ADHD support tool, not a substitute for professional mental health care.
                  If you're in crisis, please contact the{' '}
                  <span className="text-primary-400">988 Suicide & Crisis Lifeline</span> (call or text 988).
                </p>
              </CardBody>
            </Card>

            {/* Messages */}
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-primary-500/20 border border-primary-500/30 rounded-2xl rounded-br-md'
                        : 'glass rounded-2xl rounded-bl-md'
                    } px-5 py-4`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                          <Brain className="h-3.5 w-3.5 text-white" />
                        </div>
                        <span className="text-caption-sm text-neutral-400">
                          Therapist Maniac
                        </span>
                      </div>
                    )}
                    <div className="text-body-sm text-neutral-200 whitespace-pre-wrap leading-relaxed [&>strong]:text-primary-300 [&>strong]:font-semibold">
                      {message.content.split('\n').map((line, i) => {
                        const boldReplaced = line.replace(
                          /\*\*(.*?)\*\*/g,
                          '<strong>$1</strong>'
                        )
                        return (
                          <span key={i}>
                            <span dangerouslySetInnerHTML={{ __html: boldReplaced }} />
                            {i < message.content.split('\n').length - 1 && <br />}
                          </span>
                        )
                      })}
                    </div>
                    <div className="mt-2 text-caption-sm text-neutral-500">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="glass rounded-2xl rounded-bl-md px-5 py-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                        <Brain className="h-3.5 w-3.5 text-white" />
                      </div>
                      <span className="text-caption-sm text-neutral-400">
                        Therapist Maniac
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length <= 1 && (
              <div className="mt-6">
                <p className="text-caption text-neutral-400 mb-3">Quick prompts:</p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt.label}
                      onClick={() => handleQuickPrompt(prompt)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-700 bg-neutral-900/50 text-neutral-300 text-sm hover:border-primary-500/50 hover:text-primary-300 transition-all duration-200"
                    >
                      {prompt.icon}
                      {prompt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </PageSection>
        </div>

        {/* Input Area */}
        <div className="border-t border-neutral-800 bg-neutral-950/80 backdrop-blur-sm px-4 py-4">
          <PageSection maxWidth="4xl" className="mx-auto">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <div className="flex-1">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type what's on your mind..."
                  leftIcon={<MessageCircle className="h-4 w-4" />}
                  disabled={isTyping}
                />
              </div>
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || isTyping}
                className="shrink-0 h-[44px] w-[44px]"
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </PageSection>
        </div>
      </div>
    </AppShell>
  )
}
