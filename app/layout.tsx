import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maniac Design System',
  description: 'A dark, glassmorphic UI component library for React + Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
