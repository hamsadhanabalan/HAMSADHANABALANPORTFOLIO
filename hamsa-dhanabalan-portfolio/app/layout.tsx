import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hamsa Dhanabalan - Computer Science Student & Developer',
  description: 'Premium portfolio showcasing AI-inspired development projects, skills, and experience',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/profile.jpeg',
        type: 'image/jpeg',
      },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0B0F19',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
