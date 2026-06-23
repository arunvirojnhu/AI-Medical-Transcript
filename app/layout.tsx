import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Arunesh E — Creative Designer',
  description:
    'Portfolio of Arunesh E, a passionate Creative Designer specializing in UI/UX, branding, visual design, and multimedia assets.',
  keywords: ['Creative Designer', 'UI/UX', 'Figma', 'Branding', 'Visual Design', 'Graphic Design'],
  authors: [{ name: 'Arunesh E' }],
  openGraph: {
    title: 'Arunesh E — Creative Designer',
    description:
      'Portfolio of Arunesh E, a passionate Creative Designer specializing in UI/UX, branding, and visual design.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0d14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${geistMono.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
