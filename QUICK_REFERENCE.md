# Quick Reference - Maniac Design System

A quick cheat sheet for common tasks and components.

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

**View in browser:** http://localhost:3000

---

## 🎨 Most Common Components

### Button
```tsx
import { Button } from '@/components/ui/Button'

<Button variant="primary">Click Me</Button>
<Button variant="outline" size="sm">Small Button</Button>
<Button variant="ghost" leftIcon={<Icon />}>With Icon</Button>
```

### Card
```tsx
import { Card, CardBody } from '@/components/layout/Card'

<Card variant="glow-teal">
  <CardBody>Content here</CardBody>
</Card>
```

### Input
```tsx
import { Input } from '@/components/ui/Input'

<Input label="Name" placeholder="Enter name" />
```

### Grid
```tsx
import { Grid } from '@/components/layout/Grid'

<Grid cols={3} gap={6}>
  <Card>1</Card>
  <Card>2</Card>
  <Card>3</Card>
</Grid>
```

---

## 🎨 Color Classes

### Text Colors
```tsx
text-neutral-100    // White
text-neutral-400    // Gray
text-primary-500    // Teal
text-secondary-500  // Blue
text-accent-500     // Purple
text-gradient       // Rainbow gradient
```

### Background Colors
```tsx
bg-neutral-950      // Almost black
bg-neutral-900      // Dark
bg-primary-500      // Teal
bg-secondary-500    // Blue
bg-gradient-maniac  // Brand gradient
```

---

## 📏 Typography Classes

```tsx
text-display-lg     // Huge display text
text-h1 ... text-h6 // Headings
text-body           // Normal text
text-body-sm        // Small text
text-caption        // Tiny text
```

---

## ✨ Effect Classes

```tsx
glass               // Glassmorphism
glass-strong        // Stronger glass
glow-border-teal    // Glowing teal border
glow-border-blue    // Glowing blue border
shadow-glow-teal    // Teal glow shadow
```

---

## 📦 Layout Structure

```tsx
import { PageSection } from '@/components/layout/PageSection'

<div className="min-h-screen bg-neutral-950">
  <PageSection>
    {/* Your content */}
  </PageSection>
</div>
```

---

## 🎯 Component Variants

### Button variants
`primary` | `secondary` | `ghost` | `destructive` | `outline`

### Card variants
`solid` | `glass` | `glow` | `glow-teal` | `glow-blue` | `glow-purple`

### Badge variants
`info` | `success` | `warning` | `error` | `neutral`

### Pill variants
`default` | `primary` | `secondary` | `success` | `warning` | `error`

---

## 🔧 Common Patterns

### Full Page Layout
```tsx
<div className="min-h-screen bg-neutral-950">
  <PageSection maxWidth="4xl">
    <h1 className="text-display-lg text-gradient mb-8">Title</h1>
    {/* content */}
  </PageSection>
</div>
```

### Card Grid
```tsx
<Grid cols={3} gap={6}>
  <Card variant="glow-teal" hover>
    <CardBody>Card 1</CardBody>
  </Card>
  {/* more cards */}
</Grid>
```

### Form
```tsx
<div className="space-y-4">
  <Input label="Email" type="email" />
  <Textarea label="Message" rows={4} />
  <Button variant="primary">Submit</Button>
</div>
```

---

## 🎨 Icons

Using Lucide React:

```tsx
import { Home, Settings, Plus } from 'lucide-react'

<Button leftIcon={<Plus className="h-4 w-4" />}>
  Add New
</Button>
```

Browse all icons: https://lucide.dev/

---

## 📱 Responsive Design

Grid automatically adjusts:
- `cols={1}` → Always 1 column
- `cols={2}` → 1 col mobile, 2 cols tablet+
- `cols={3}` → 1 col mobile, 2 tablet, 3 desktop
- `cols={4}` → 1 col mobile, 2 tablet, 4 desktop

Tailwind responsive prefixes:
```tsx
<div className="p-4 md:p-6 lg:p-8">
  Responsive padding
</div>
```

---

## 🐛 Quick Troubleshooting

**Server won't start?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Changes not showing?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**Import errors?**
- Check the file path starts with `@/`
- Make sure component is exported

---

## 📁 File Locations

- **Pages:** `app/your-page/page.tsx`
- **Components:** `components/`
- **Colors/Design:** `tailwind.config.ts`
- **Global CSS:** `app/globals.css`

---

## 🔗 Useful Links

- Main docs: `README.md`
- Full guide: `GETTING_STARTED.md`
- Tailwind docs: https://tailwindcss.com/docs
- Lucide icons: https://lucide.dev/
- Next.js docs: https://nextjs.org/docs

---

**Print this and keep it at your desk!** 📄
