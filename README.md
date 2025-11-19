# Maniac Design System

A production-ready, dark-themed design system and React + Tailwind CSS UI component library. Built for the "Maniac" brand family (Interview Maniac, Career Maniacs, Schedule Maniac, Faith Maniac, etc.).

**Aesthetic:** Dark background, high-contrast, teal and electric blue gradients, modern glassmorphism with soft glows. Feels like a futuristic dashboard and storytelling studio, not a boring SaaS app.

## Tech Stack

- **React 18** + **TypeScript**
- **Next.js 14** (App Router)
- **Tailwind CSS 3.4**
- **Lucide React** (icons)

## Features

- 🎨 **Complete Design Tokens** - Colors, typography, spacing, shadows, animations
- 🧩 **35+ React Components** - Production-ready, fully typed
- 🌙 **Dark Theme First** - Glassmorphism and glowing accents
- 📱 **Responsive** - Mobile-first design
- ♿ **Accessible** - Keyboard navigation, ARIA labels
- 🎭 **Three Example Apps** - Interview, Schedule, and Faith Maniac

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the design system.

### Build

```bash
npm run build
npm start
```

## Design Tokens

All design tokens are defined in `tailwind.config.ts`:

### Colors

- **Neutrals** - `neutral-950` to `neutral-50` (dark base palette)
- **Primary** - `primary-500` (teal) with full scale
- **Secondary** - `secondary-500` (electric blue) with full scale
- **Accent** - `accent-500` (purple) for highlights
- **Status** - `success`, `warning`, `error` (full scales)
- **Glow** - Special rgba values for glowing effects

### Typography

- **Display** - `text-display-2xl` to `text-display-sm` (hero/landing pages)
- **Headings** - `text-h1` to `text-h6`
- **Body** - `text-body-lg`, `text-body`, `text-body-sm`
- **Captions** - `text-caption`, `text-caption-sm`, `text-overline`

### Effects

- **Glass** - `glass`, `glass-strong` (glassmorphism)
- **Glow Borders** - `glow-border-teal`, `glow-border-blue`, `glow-border-purple`
- **Shadows** - `shadow-glass`, `shadow-glow-teal`, `shadow-elevated`
- **Gradients** - `bg-gradient-maniac`, `text-gradient`

## Component Library

### Layout Components

#### AppShell
```tsx
import { AppShell } from '@/components/layout/AppShell'

<AppShell
  sidebar={<Sidebar />}
  topNav={<TopNav />}
>
  {children}
</AppShell>
```

#### Card
```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/layout/Card'

<Card variant="glow-teal" hover>
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>
```

Variants: `solid`, `glass`, `glow`, `glow-teal`, `glow-blue`, `glow-purple`

#### Grid
```tsx
import { Grid } from '@/components/layout/Grid'

<Grid cols={3} gap={6}>
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</Grid>
```

#### PageSection
```tsx
import { PageSection } from '@/components/layout/PageSection'

<PageSection maxWidth="7xl">
  {content}
</PageSection>
```

### UI Elements

#### Button
```tsx
import { Button } from '@/components/ui/Button'

<Button variant="primary" size="md" leftIcon={<Icon />}>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `ghost`, `destructive`, `outline`
Sizes: `sm`, `md`, `lg`, `icon`

#### Input
```tsx
import { Input } from '@/components/ui/Input'

<Input
  label="Email"
  placeholder="Enter your email"
  leftIcon={<Mail />}
/>
```

#### Textarea
```tsx
import { Textarea } from '@/components/ui/Textarea'

<Textarea
  label="Description"
  rows={4}
/>
```

#### Select
```tsx
import { Select } from '@/components/ui/Select'

<Select label="Choose option">
  <option value="1">Option 1</option>
  <option value="2">Option 2</option>
</Select>
```

#### Toggle
```tsx
import { Toggle } from '@/components/ui/Toggle'

<Toggle
  label="Enable notifications"
  description="Receive updates via email"
/>
```

#### Slider
```tsx
import { Slider } from '@/components/ui/Slider'

<Slider
  label="Volume"
  min={0}
  max={100}
  value={50}
  showValue
/>
```

#### SegmentedControl
```tsx
import { SegmentedControl } from '@/components/ui/SegmentedControl'

<SegmentedControl
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
  value="day"
  onChange={(val) => console.log(val)}
/>
```

#### Pill
```tsx
import { Pill } from '@/components/ui/Pill'

<Pill variant="primary" onRemove={() => {}}>
  Tag
</Pill>
```

Variants: `default`, `primary`, `secondary`, `success`, `warning`, `error`

#### Badge
```tsx
import { Badge } from '@/components/ui/Badge'

<Badge variant="success" size="md" dot>
  Active
</Badge>
```

Variants: `info`, `success`, `warning`, `error`, `neutral`

#### Toast
```tsx
import { Toast, ToastContainer } from '@/components/ui/Toast'

<ToastContainer>
  <Toast
    variant="success"
    message="Successfully saved!"
    duration={5000}
    onClose={() => {}}
  />
</ToastContainer>
```

### Navigation

#### Sidebar
```tsx
import { Sidebar } from '@/components/navigation/Sidebar'

<Sidebar
  logo={<Logo />}
  navItems={[
    { label: 'Home', href: '/', icon: <Home /> },
    { label: 'Settings', href: '/settings', icon: <Settings />, badge: 3 },
  ]}
  footer={<UserProfile />}
/>
```

#### TopNav
```tsx
import { TopNav, Avatar } from '@/components/navigation/TopNav'

<TopNav
  title="Dashboard"
  actions={<Button>Action</Button>}
  avatar={<Avatar fallback="JD" />}
/>
```

#### Breadcrumbs
```tsx
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'

<Breadcrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Settings' },
  ]}
/>
```

### Overlays

#### Modal
```tsx
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@/components/overlay/Modal'

<Modal isOpen={isOpen} onClose={onClose} size="md">
  <ModalHeader onClose={onClose}>Title</ModalHeader>
  <ModalBody>Content</ModalBody>
  <ModalFooter>
    <Button onClick={onClose}>Close</Button>
  </ModalFooter>
</Modal>
```

#### Drawer
```tsx
import { Drawer, DrawerHeader, DrawerBody, DrawerFooter } from '@/components/overlay/Drawer'

<Drawer isOpen={isOpen} onClose={onClose} position="right">
  <DrawerHeader onClose={onClose}>Title</DrawerHeader>
  <DrawerBody>Content</DrawerBody>
  <DrawerFooter>
    <Button onClick={onClose}>Close</Button>
  </DrawerFooter>
</Drawer>
```

#### CommandPalette
```tsx
import { CommandPalette } from '@/components/overlay/CommandPalette'

<CommandPalette
  isOpen={isOpen}
  onClose={onClose}
  items={[
    {
      id: '1',
      label: 'Create new project',
      icon: <Plus />,
      onSelect: () => {},
    },
  ]}
/>
```

## Example Pages

Three fully-built example applications demonstrate the design system in action:

### 1. Interview Maniac (`/interview-maniac`)
Story dashboard with practice tracking, stats cards, and CTA sections.

**Features:**
- Story cards with tags and metadata
- Practice statistics
- Confidence tracking
- Glassmorphic cards with glowing borders

### 2. Schedule Maniac (`/schedule-maniac`)
Day view with time blocks, tasks, and focus timer.

**Features:**
- Time block visualization
- Task management with checkboxes
- Focus timer with Pomodoro presets
- Progress tracking bars

### 3. Faith Maniac (`/faith-maniac`)
Spiritual journal with morning/evening reflections and gratitude.

**Features:**
- Morning and evening reflection prompts
- Gratitude list
- Inspirational quotes
- Streak tracking

## Project Structure

```
content-maniac/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── interview-maniac/
│   ├── schedule-maniac/
│   └── faith-maniac/
├── components/
│   ├── layout/                   # Layout components
│   │   ├── AppShell.tsx
│   │   ├── Card.tsx
│   │   ├── Grid.tsx
│   │   └── PageSection.tsx
│   ├── ui/                       # UI elements
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── ...
│   ├── navigation/               # Navigation components
│   │   ├── Sidebar.tsx
│   │   ├── TopNav.tsx
│   │   └── Breadcrumbs.tsx
│   └── overlay/                  # Overlay components
│       ├── Modal.tsx
│       ├── Drawer.tsx
│       └── CommandPalette.tsx
├── lib/
│   └── utils.ts                  # Utility functions
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript config
└── package.json
```

## Customization

### Extending Colors

Add custom colors in `tailwind.config.ts`:

```ts
colors: {
  brand: {
    500: '#your-color',
  }
}
```

### Creating Custom Components

Use the design tokens and utility classes:

```tsx
import { cn } from '@/lib/utils'

export function CustomCard({ className, ...props }) {
  return (
    <div
      className={cn(
        'glass rounded-2xl p-6 glow-border-teal',
        className
      )}
      {...props}
    />
  )
}
```

## Best Practices

1. **Use Design Tokens** - Always use Tailwind classes from the config instead of arbitrary values
2. **Consistent Spacing** - Use the spacing scale (4, 6, 8, 12, 16, etc.)
3. **Glass Effects** - Use `glass` or `glass-strong` for glassmorphism
4. **Glow Borders** - Add `glow-border-*` classes to cards for emphasis
5. **Gradients** - Use `bg-gradient-maniac` or `text-gradient` for brand consistency
6. **Accessibility** - Always include labels, ARIA attributes, and keyboard support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

This is a proprietary design system for Maniac brand apps. For questions or contributions, please reach out to the team.

---

Built with ❤️ by the Maniac team
