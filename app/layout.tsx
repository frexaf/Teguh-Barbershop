import type { Metadata, Viewport } from 'next'
import { Archivo, Fraunces } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/config/site.config'

// Archivo — neutral grotesk for all UI/body text (editorial, slightly condensed).
const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
})

// Fraunces — high-contrast serif used only for the wordmark and big display
// headings, for that premium fashion-editorial feel.
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: ['500', '600', '700'],
})

export const metadata: Metadata = {
  title: siteConfig.businessName,
  description: siteConfig.tagline,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${archivo.variable} ${fraunces.variable}`}
      style={
        {
          '--brand': siteConfig.primaryColor,
          '--accent': siteConfig.accentColor,
        } as React.CSSProperties
      }
    >
      <body>{children}</body>
    </html>
  )
}
