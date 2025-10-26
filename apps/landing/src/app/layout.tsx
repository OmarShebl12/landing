import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'KingTut - Connect with Expert Tutors',
  description: 'Find the perfect tutor for your learning journey. Expert tutors in all subjects.',
  keywords: 'tutoring, online learning, education, tutors, students',
  authors: [{ name: 'KingTut' }],
  openGraph: {
    title: 'KingTut - Connect with Expert Tutors',
    description: 'Find the perfect tutor for your learning journey',
    url: 'https://kingtut.com',
    siteName: 'KingTut',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
