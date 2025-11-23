import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bad-time-simulator-nextjs.vercel.app'),
  title: {
    default: 'Bad Time Simulator Collection - Play Sans & Undertale Games Online',
    template: '%s | Bad Time Simulator'
  },
  description: 'Play the ultimate collection of Undertale fan games! Fight Sans, experience Bad Time Trio, rhythm battles in FNF, Last Breath phases, and intense bullet hell. 5 games, all free to play online.',
  keywords: [
    'bad time simulator',
    'undertale games',
    'sans fight',
    'bad time trio',
    'fnf undertale',
    'last breath',
    'bullet hell',
    'undertale fan games',
    'browser games',
    'free online games'
  ],
  authors: [{ name: 'Bad Time Simulator Collection' }],
  creator: 'Bad Time Simulator',
  publisher: 'Bad Time Simulator',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bad-time-simulator-nextjs.vercel.app',
    siteName: 'Bad Time Simulator Collection',
    title: 'Bad Time Simulator Collection - 5 Undertale Games',
    description: 'Play 5 amazing Undertale fan games in one place! Sans fight, Bad Time Trio, FNF battles, Last Breath, and Bullet Hell. All free online.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bad Time Simulator Collection - Multiple Undertale Games',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bad Time Simulator Collection - Play 5 Games',
    description: 'Collection of the best Undertale fan games. Sans fight, Trio, FNF, Last Breath & more!',
    images: ['/twitter-image.png'],
    creator: '@badtimesim',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://bad-time-simulator-nextjs.vercel.app',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* Preconnect to game domains */}
        <link rel="preconnect" href="https://bad-time-simulator-compiled-eight.vercel.app" />
        <link rel="preconnect" href="https://lunianfu1986.github.io" />
        <link rel="preconnect" href="https://mario1d240.github.io" />
        <link rel="dns-prefetch" href="https://bad-time-simulator-compiled-eight.vercel.app" />
        <link rel="dns-prefetch" href="https://lunianfu1986.github.io" />
        <link rel="dns-prefetch" href="https://mario1d240.github.io" />
        
        {/* Schema.org structured data for game collection */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Bad Time Simulator Collection",
              "url": "https://bad-time-simulator-nextjs.vercel.app",
              "description": "Collection of 5 Undertale fan games including Bad Time Simulator, Bad Time Trio, FNF vs Undertale, Last Breath, and Bullet Hell",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://bad-time-simulator-nextjs.vercel.app/?search={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "about": {
                "@type": "GameServer",
                "name": "Undertale Fan Games Collection",
                "game": [
                  {
                    "@type": "VideoGame",
                    "name": "Bad Time Simulator",
                    "genre": ["Action", "Bullet Hell", "Boss Battle"],
                    "gamePlatform": "Web Browser"
                  },
                  {
                    "@type": "VideoGame",
                    "name": "Bad Time Trio",
                    "genre": ["Action", "Multi-Boss", "Bullet Hell"],
                    "gamePlatform": "Web Browser"
                  },
                  {
                    "@type": "VideoGame",
                    "name": "FNF vs Undertale",
                    "genre": ["Rhythm", "Music", "Rap Battle"],
                    "gamePlatform": "Web Browser"
                  },
                  {
                    "@type": "VideoGame",
                    "name": "Undertale Last Breath",
                    "genre": ["Action", "Multi-Phase", "Boss Battle"],
                    "gamePlatform": "Web Browser"
                  },
                  {
                    "@type": "VideoGame",
                    "name": "Bullet Hell",
                    "genre": ["Arcade", "Bullet Hell", "Survival"],
                    "gamePlatform": "Web Browser"
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "ratingCount": "25600",
                "bestRating": "5"
              },
              "isAccessibleForFree": true
            })
          }}
        />
      </head>
      <body>
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        {children}
        
        {/* Google Analytics - Replace with your GA ID */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
