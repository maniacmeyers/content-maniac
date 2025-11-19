# Getting Started with Maniac Design System
## Complete Beginner's Guide

Welcome! This guide will walk you through everything you need to use the Maniac Design System, even if you've never worked with React or Next.js before.

---

## 📋 What You'll Need

Before starting, make sure you have these installed on your computer:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Choose the "LTS" (Long Term Support) version
   - After installing, verify by opening your terminal and typing: `node --version`

2. **A Code Editor**
   - We recommend **VS Code**: https://code.visualstudio.com/
   - It's free and works on Mac, Windows, and Linux

3. **Git** (for downloading the code)
   - Download from: https://git-scm.com/
   - Verify by typing in terminal: `git --version`

---

## 🚀 Step 1: Get the Code

### Option A: If you have Git access to the repository

Open your terminal (Mac/Linux) or Command Prompt (Windows) and run:

```bash
# Navigate to where you want to put the project
cd ~/Documents  # or wherever you keep your projects

# Clone the repository
git clone [YOUR_REPO_URL]

# Enter the project folder
cd content-maniac

# Switch to the design system branch
git checkout claude/maniac-design-system-01Fbb5uj6bGoe6RNZAQikw1S
```

### Option B: If you have the code as a ZIP file

1. Unzip the file to a location like `Documents` or `Desktop`
2. Remember where you put it!

---

## 🔧 Step 2: Install Dependencies

Dependencies are the code libraries that the design system needs to run.

1. **Open your terminal**
   - Mac: Open "Terminal" app
   - Windows: Open "Command Prompt" or "PowerShell"
   - VS Code: Go to Terminal → New Terminal

2. **Navigate to the project folder**
   ```bash
   cd path/to/content-maniac
   ```

3. **Install everything**
   ```bash
   npm install
   ```

   This will take 1-3 minutes. You'll see lots of text scroll by - that's normal! ☕

---

## ▶️ Step 3: Start the Development Server

This runs the design system locally on your computer so you can see it in your browser.

```bash
npm run dev
```

You should see something like:

```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Ready in 2.1s
```

**Keep this terminal window open!** The server needs to stay running.

---

## 👀 Step 4: View the Design System

1. **Open your web browser** (Chrome, Safari, Firefox, etc.)

2. **Go to:** `http://localhost:3000`

3. **You should see the home page** with three cards:
   - Interview Maniac
   - Schedule Maniac
   - Faith Maniac

4. **Click on any card** to see the example pages!

### Pages You Can Visit:

- **Home:** http://localhost:3000
- **Interview Maniac:** http://localhost:3000/interview-maniac
- **Schedule Maniac:** http://localhost:3000/schedule-maniac
- **Faith Maniac:** http://localhost:3000/faith-maniac

---

## 🎨 Step 5: Understanding the Project Structure

Open the `content-maniac` folder in VS Code. Here's what everything is:

```
content-maniac/
│
├── app/                          ← Your pages go here
│   ├── page.tsx                  ← Home page
│   ├── interview-maniac/         ← Interview Maniac app
│   ├── schedule-maniac/          ← Schedule Maniac app
│   └── faith-maniac/             ← Faith Maniac app
│
├── components/                   ← Reusable UI components
│   ├── layout/                   ← AppShell, Card, Grid, etc.
│   ├── ui/                       ← Buttons, Inputs, etc.
│   ├── navigation/               ← Sidebar, TopNav, etc.
│   └── overlay/                  ← Modals, Drawers, etc.
│
├── lib/                          ← Helper functions
│   └── utils.ts
│
├── tailwind.config.ts            ← Design tokens (colors, fonts, etc.)
├── package.json                  ← Project dependencies list
└── README.md                     ← Technical documentation
```

### Key Files to Know:

- **`app/page.tsx`** - The home page you see at http://localhost:3000
- **`tailwind.config.ts`** - All the colors, fonts, and design tokens
- **`components/`** - All the reusable UI components

---

## 🧩 Step 6: Using Components in Your Own Pages

Let's create a simple example page to learn how to use the components.

### Create a New Page

1. **Create a new folder and file:**
   ```
   app/my-first-page/page.tsx
   ```

2. **Add this code:**

```tsx
import { PageSection } from '@/components/layout/PageSection'
import { Card, CardHeader, CardBody } from '@/components/layout/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Grid } from '@/components/layout/Grid'
import { Sparkles } from 'lucide-react'

export default function MyFirstPage() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <PageSection>
        {/* Page Title */}
        <h1 className="text-display-lg text-gradient mb-8 text-center">
          My First Page
        </h1>

        {/* Grid of Cards */}
        <Grid cols={2} gap={6}>
          {/* Card 1 */}
          <Card variant="glow-teal" hover>
            <CardHeader>
              <h2 className="text-h4 text-neutral-100">Card Title 1</h2>
            </CardHeader>
            <CardBody>
              <p className="text-body text-neutral-300 mb-4">
                This is a glowing teal card with hover effect.
              </p>
              <Badge variant="success">Active</Badge>
            </CardBody>
          </Card>

          {/* Card 2 */}
          <Card variant="glow-blue" hover>
            <CardHeader>
              <h2 className="text-h4 text-neutral-100">Card Title 2</h2>
            </CardHeader>
            <CardBody>
              <p className="text-body text-neutral-300 mb-4">
                This is a glowing blue card.
              </p>
              <Button
                variant="primary"
                leftIcon={<Sparkles className="h-4 w-4" />}
              >
                Click Me!
              </Button>
            </CardBody>
          </Card>
        </Grid>
      </PageSection>
    </div>
  )
}
```

3. **View your page at:** http://localhost:3000/my-first-page

You should see two glowing cards! 🎉

---

## 🎓 Common Components & How to Use Them

### Button

```tsx
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

<Button variant="primary" size="md">
  Click Me
</Button>

<Button variant="outline" leftIcon={<Plus className="h-4 w-4" />}>
  Add Item
</Button>
```

**Variants:** `primary`, `secondary`, `ghost`, `destructive`, `outline`
**Sizes:** `sm`, `md`, `lg`, `icon`

### Card

```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/layout/Card'

<Card variant="glow-teal" hover>
  <CardHeader>Title Here</CardHeader>
  <CardBody>Content goes here</CardBody>
  <CardFooter>Footer content</CardFooter>
</Card>
```

**Variants:** `solid`, `glass`, `glow`, `glow-teal`, `glow-blue`, `glow-purple`

### Input

```tsx
import { Input } from '@/components/ui/Input'
import { Mail } from 'lucide-react'

<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  leftIcon={<Mail className="h-5 w-5" />}
/>
```

### Badge

```tsx
import { Badge } from '@/components/ui/Badge'

<Badge variant="success">Active</Badge>
<Badge variant="warning" dot>Pending</Badge>
<Badge variant="error">Failed</Badge>
```

### Grid

```tsx
import { Grid } from '@/components/layout/Grid'

<Grid cols={3} gap={6}>
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</Grid>
```

**Cols:** `1`, `2`, `3`, `4`, `5`, `6` (automatically responsive!)

---

## 🎨 Using Design Tokens (Colors, Fonts, etc.)

The design system uses Tailwind CSS classes. Here are the most common ones:

### Colors

```tsx
{/* Text colors */}
<p className="text-neutral-100">White text</p>
<p className="text-neutral-400">Gray text</p>
<p className="text-primary-500">Teal text</p>
<p className="text-secondary-500">Blue text</p>

{/* Background colors */}
<div className="bg-neutral-900">Dark background</div>
<div className="bg-primary-500/20">Teal with 20% opacity</div>

{/* Gradient text */}
<h1 className="text-gradient">Rainbow gradient text!</h1>
```

### Typography

```tsx
<h1 className="text-display-lg">Huge display text</h1>
<h2 className="text-h2">Heading 2</h2>
<p className="text-body">Normal body text</p>
<span className="text-caption">Small caption text</span>
```

### Effects

```tsx
{/* Glass effect */}
<div className="glass p-6 rounded-2xl">
  Glassmorphism effect!
</div>

{/* Glow border */}
<div className="glow-border-teal p-6 rounded-2xl">
  Glowing teal border!
</div>

{/* Gradient background */}
<div className="bg-gradient-maniac p-6 rounded-2xl">
  Gradient background!
</div>
```

---

## 🛠️ Common Tasks

### How to Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

### How to Restart the Server

```bash
npm run dev
```

### How to Build for Production

```bash
npm run build
npm start
```

### How to Add New Dependencies

```bash
npm install package-name
```

---

## 🐛 Troubleshooting

### "Command not found: npm"

**Problem:** Node.js isn't installed or not in your PATH.
**Solution:** Download and install Node.js from https://nodejs.org/

### "Port 3000 is already in use"

**Problem:** Something else is using port 3000.
**Solution:**
- Stop other servers running on port 3000, OR
- Use a different port: `npm run dev -- -p 3001`

### Changes aren't showing up

**Problem:** The page hasn't refreshed.
**Solution:**
1. Hard refresh your browser: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Check the terminal for errors
3. Restart the dev server

### "Module not found" errors

**Problem:** Dependencies aren't installed.
**Solution:** Run `npm install` again

### The page is blank or showing errors

**Problem:** There might be a syntax error in your code.
**Solution:**
1. Check the terminal for error messages
2. Check the browser console (F12 → Console tab)
3. Make sure you're importing components correctly

---

## 📚 Next Steps

### Learn More About:

1. **React Basics**
   - Official tutorial: https://react.dev/learn

2. **Next.js**
   - Official docs: https://nextjs.org/docs

3. **Tailwind CSS**
   - Official docs: https://tailwindcss.com/docs

4. **TypeScript**
   - Handbook: https://www.typescriptlang.org/docs/handbook/

### Explore the Example Apps

Look at the code for the three example apps to see how components are used:
- `app/interview-maniac/page.tsx`
- `app/schedule-maniac/page.tsx`
- `app/faith-maniac/page.tsx`

### Customize the Design

- Edit `tailwind.config.ts` to change colors, fonts, etc.
- Create new components in `components/`
- Add new pages in `app/`

---

## 💡 Quick Tips

1. **Auto-import in VS Code:** Type a component name and VS Code will suggest imports
2. **Hot reload:** Changes automatically appear in the browser when you save
3. **Component props:** Hover over components in VS Code to see available props
4. **Icons:** We use Lucide React - browse icons at https://lucide.dev/
5. **Copy examples:** The easiest way to learn is to copy code from the example pages

---

## 🆘 Getting Help

If you get stuck:

1. Check the error message in the terminal
2. Check the browser console (F12 → Console)
3. Look at the example pages for reference
4. Read the main README.md for component documentation
5. Search for the error message online

---

## 🎉 You're Ready!

You now have everything you need to use the Maniac Design System. Start by:

1. Exploring the example pages
2. Creating a simple test page
3. Experimenting with different components
4. Building your first real page!

**Happy coding!** 🚀

---

*Last updated: November 2025*
