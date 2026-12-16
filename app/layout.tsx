import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Noto_Sans_Bengali } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { PwaBoot } from '@/components/pwa/PwaBoot'

// latin-ext: the dotless ı of the Mino wordmark (loaded only where used, via unicode-range).
const geist = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
// Bangla glyphs; Geist has no Bengali coverage, so the stack falls through to this.
const notoBengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-bengali', weight: ['400', '500', '600'] })

// Production URL for absolute Open Graph links. Set NEXT_PUBLIC_APP_URL when a
// custom domain is connected; Vercel's own URL is used until then.
const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: APP_NAME,
  title: {
    default: `${APP_NAME} · IELTS, Vocabulary & Study Abroad`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_TAGLINE,
  openGraph: {
    type: 'website',
    siteName: APP_NAME,
    title: `${APP_NAME} · IELTS, Vocabulary & Study Abroad`,
    description: APP_TAGLINE,
    locale: 'en_US',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary',
    title: APP_NAME,
    description: APP_TAGLINE,
  },
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: 'default' },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png?v=mino',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png?v=mino',
        media: '(prefers-color-scheme: dark)',
      },
      { url: '/icon-48.png?v=mino', sizes: '48x48', type: 'image/png' },
    ],
    apple: '/apple-icon.png?v=mino',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // The browser bar follows the theme the page is showing.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafc' },
    { media: '(prefers-color-scheme: dark)', color: '#080e20' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${notoBengali.variable}`}>
      <body className="font-sans antialiased">
        {/* next-themes puts a tiny script in <head> that sets the class before first paint, so there is no flash of the wrong theme. */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="mino-theme" themes={['light', 'dark']}>
          <PwaBoot />
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
