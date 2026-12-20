import './globals.css';
import type { Metadata } from 'next';

import { ThemeProvider } from '@/components/theme-provider';
import { ScrollProgress } from '@/components/scroll-progress';
import { BackToTop } from '@/components/back-to-top';
import { CustomCursor } from '@/components/custom-cursor';

export const metadata: Metadata = {
  title: 'Augustine John Pauline | Computer Engineering Student & Backend Developer',
  description:
    'Computer Engineering student at DIT, backend developer, and cybersecurity enthusiast focused on Java, Spring Boot, REST APIs, databases, and secure software development.',
  keywords: [
    'Backend Developer',
    'Java',
    'Spring Boot',
    'Cybersecurity',
    'Software Engineer',
    'REST APIs',
    'PostgreSql',
    'C++',
    'Python',
  ],
  authors: [{ name: 'Eng Augustine' }],
  creator: 'Eng Augustine',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Engineer Portfolio',
    title: 'Eng Augustine  | Backend Developer & Cybersecurity Enthusiast',
    description:
      'Computer Engineering Student specializing in Java, Spring Boot, REST APIs, PostgreSQL, C++, Python, and Cybersecurity.',
    images: [
      {
        url: 'public/IMG_20250910_141529_792.jpg',
        width: 1200,
        height: 630,
        alt: 'Engineer Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Eng Augustine  | Backend Developer & Cybersecurity Enthusiast',
    description:
      'Computer Engineering Student specializing in Java, Spring Boot, REST APIs, SQL, C++, Python, and Cybersecurity.',
    images: ['public/IMG_20250910_141529_792.jpg'],
    creator: '@engaugustine',
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Comment out kwanza ili kuthibitisha chanzo */}
          {/* <CustomCursor /> */}

          <ScrollProgress />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}