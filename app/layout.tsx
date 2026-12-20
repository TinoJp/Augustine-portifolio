import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

import { ThemeProvider } from '@/components/theme-provider';
import { ScrollProgress } from '@/components/scroll-progress';
import { BackToTop } from '@/components/back-to-top';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const siteUrl = 'https://augustine-portifolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Augustine Jp Portfolio',
  title: {
    default: 'Augustine Jp | Computer Engineering Student & Software Developer',
    template: '%s | Augustine Jp',
  },
  description:
    'Augustine Jp is a Computer Engineering student at the Dar es Salaam Institute of Technology, building software projects and developing practical skills in backend engineering and cybersecurity.',
  keywords: [
    'Augustine Jp',
    'Augustine John Pauline',
    'Computer Engineering',
    'Software Developer Tanzania',
    'Backend Development',
    'Cybersecurity',
    'Java',
    'Python',
    'FastAPI',
    'PostgreSQL',
  ],
  authors: [{ name: 'Augustine Jp', url: siteUrl }],
  creator: 'Augustine Jp',
  publisher: 'Augustine Jp',
  category: 'Technology',
  manifest: '/site.webmanifest',
  verification: {
    google: 'rQpVGENOkwkx-tI4ezThYiE-dM0prNTM90jMCeVrS38',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
  alternates: {
    canonical: '/',
    languages: {
      'en-TZ': '/',
    },
  },
  icons: {
    icon: '/logo.ico',
    shortcut: '/logo.ico',
    apple: '/IMG_20250910_141529_792.jpg',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_TZ',
    url: siteUrl,
    siteName: 'Augustine Jp Portfolio',
    title: 'Augustine Jp | Computer Engineering Student & Software Developer',
    description:
      'Explore Augustine Jp’s projects and learning journey in software development, backend engineering, and cybersecurity.',
    images: [
      {
        url: '/IMG_20250910_141529_792.jpg',
        width: 1200,
        height: 630,
        alt: 'Augustine Jp — Computer Engineering Student and Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Augustine Jp | Computer Engineering Student & Software Developer',
    description:
      'Projects and learning journey in software development and cybersecurity.',
    images: ['/IMG_20250910_141529_792.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  referrer: 'origin-when-cross-origin',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Augustine Jp',
      alternateName: 'Augustine John Pauline',
      url: siteUrl,
      image: `${siteUrl}/IMG_20250910_141529_792.jpg`,
      email: 'mailto:johnaugustine900@gmail.com',
      jobTitle: 'Computer Engineering Student',
      description:
        'Computer Engineering student and software developer specializing in backend development and cybersecurity learning.',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Dar es Salaam Institute of Technology',
      },
      sameAs: [
        'https://github.com/TinoJp',
        'https://linkedin.com/in/augustine-john-b052a435b',
      ],
      knowsAbout: [
        'Computer Engineering',
        'Software Development',
        'Backend Development',
        'Cybersecurity',
        'Java',
        'Python',
        'FastAPI',
        'PostgreSQL',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Augustine Jp Portfolio',
      description: 'Portfolio of Augustine Jp — Computer Engineering student and software developer.',
      inLanguage: 'en-TZ',
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
