# 📚 Maniac Design System - Documentation Index

Welcome to the Maniac Design System! Here's where to find everything:

---

## 🚦 Start Here (Pick One Based on Your Experience)

### 🟢 **Complete Beginner?**
**→ Start with:** [`GETTING_STARTED.md`](./GETTING_STARTED.md)

This guide assumes zero knowledge and walks you through:
- Installing required software
- Getting the code running
- Creating your first page
- Understanding the project structure
- Common troubleshooting

**Time:** 15-30 minutes

---

### 🟡 **Have Some Experience?**
**→ Start with:** [`QUICK_REFERENCE.md`](./QUICK_REFERENCE.md)

A cheat sheet with:
- Common commands
- Most-used components
- Color and typography classes
- Quick code snippets

**Time:** 5 minutes to scan, then bookmark it!

---

### 🔵 **Ready to Build?**
**→ Start with:** [`README.md`](./README.md)

Full technical documentation:
- Complete component API
- All design tokens
- Advanced usage patterns
- Project architecture

**Time:** Read as needed

---

## 📖 All Documentation Files

| File | Purpose | For Who |
|------|---------|---------|
| **GETTING_STARTED.md** | Complete beginner tutorial | New developers |
| **QUICK_REFERENCE.md** | Quick cheat sheet | Everyone (bookmark this!) |
| **README.md** | Full technical docs | Experienced developers |
| **INDEX.md** | This file - documentation map | Finding your way around |

---

## 🎯 Quick Links by Task

### "I want to..."

#### 🎨 **Learn about the design (colors, fonts, etc.)**
- Read: [Design Tokens in README.md](./README.md#design-tokens)
- See: `tailwind.config.ts` file
- Reference: [Color Classes in QUICK_REFERENCE.md](./QUICK_REFERENCE.md#-color-classes)

#### 🧩 **Use a specific component**
- Browse: [Component Library in README.md](./README.md#component-library)
- Quick lookup: [Most Common Components in QUICK_REFERENCE.md](./QUICK_REFERENCE.md#-most-common-components)
- See examples: Look at the example apps in `app/` folder

#### 🏗️ **Build a new page**
- Tutorial: [Step 6 in GETTING_STARTED.md](./GETTING_STARTED.md#-step-6-using-components-in-your-own-pages)
- Examples: Look at `app/interview-maniac/page.tsx`, `app/schedule-maniac/page.tsx`, or `app/faith-maniac/page.tsx`

#### 🐛 **Fix a problem**
- Check: [Troubleshooting in GETTING_STARTED.md](./GETTING_STARTED.md#-troubleshooting)
- Quick fix: [Quick Troubleshooting in QUICK_REFERENCE.md](./QUICK_REFERENCE.md#-quick-troubleshooting)

#### 📱 **Make it responsive**
- Read: [Responsive Design in QUICK_REFERENCE.md](./QUICK_REFERENCE.md#-responsive-design)
- See: Grid component examples in README.md

#### 🎓 **Learn React/Next.js**
- Start: [Next Steps in GETTING_STARTED.md](./GETTING_STARTED.md#-next-steps)
- External resources linked there

---

## 📁 Important Files & Folders

```
content-maniac/
│
├── 📚 DOCUMENTATION
│   ├── INDEX.md              ← You are here!
│   ├── GETTING_STARTED.md    ← Beginner tutorial
│   ├── QUICK_REFERENCE.md    ← Cheat sheet
│   └── README.md             ← Technical docs
│
├── 📱 EXAMPLE APPS (Learn from these!)
│   └── app/
│       ├── interview-maniac/page.tsx
│       ├── schedule-maniac/page.tsx
│       └── faith-maniac/page.tsx
│
├── 🧩 COMPONENTS (Use these in your pages!)
│   └── components/
│       ├── layout/           ← Cards, Grid, etc.
│       ├── ui/               ← Buttons, Inputs, etc.
│       ├── navigation/       ← Sidebar, TopNav, etc.
│       └── overlay/          ← Modals, Drawers, etc.
│
└── 🎨 DESIGN TOKENS
    └── tailwind.config.ts    ← Colors, fonts, effects
```

---

## 🎓 Learning Path

### Day 1: Get It Running
1. Read GETTING_STARTED.md steps 1-4
2. Get the server running
3. Click around the example apps
4. Celebrate! 🎉

### Day 2: First Page
1. Follow Step 6 in GETTING_STARTED.md
2. Create a simple test page
3. Try 3-4 different components
4. Experiment with colors

### Day 3: Deep Dive
1. Pick one example app
2. Read through its code
3. Copy parts you like
4. Modify them for your needs

### Week 2+: Build Your App
1. Keep QUICK_REFERENCE.md open
2. Reference README.md when needed
3. Copy patterns from example apps
4. Build something awesome!

---

## 🆘 Still Lost?

1. **Start here:** Read GETTING_STARTED.md from top to bottom
2. **Get stuck?** Check the troubleshooting sections
3. **Need quick info?** Use QUICK_REFERENCE.md
4. **Want deep knowledge?** Read README.md

---

## 💡 Pro Tips

- **Bookmark QUICK_REFERENCE.md** - You'll use it constantly
- **Open example apps** side-by-side with your code
- **Use VS Code** - It auto-completes component props
- **Start simple** - Copy working examples, then modify
- **Check the terminal** - Most errors show up there first

---

## 🎯 Common First Questions

**Q: Where do I start?**
A: GETTING_STARTED.md, Step 1

**Q: How do I use Component X?**
A: README.md → Component Library section → Search for component name

**Q: What colors are available?**
A: QUICK_REFERENCE.md → Color Classes OR tailwind.config.ts

**Q: How do I create a page?**
A: GETTING_STARTED.md → Step 6

**Q: The examples are too complex!**
A: Start with the "My First Page" example in GETTING_STARTED.md Step 6

**Q: Can I customize the colors?**
A: Yes! Edit `tailwind.config.ts` → colors section

---

## 📞 Need More Help?

Check in this order:
1. Error message in terminal
2. Browser console (F12 → Console)
3. Troubleshooting sections in docs
4. Example app code
5. Google the error message

---

**Happy coding!** 🚀

*Pro tip: Print out QUICK_REFERENCE.md and keep it by your desk!*
