import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: 'Inchara Poojary — Frontend Developer',
  description: 'Frontend Developer with 1.5+ years building scalable SaaS applications using React.js, Next.js, and TypeScript.',
  keywords: ['Frontend Developer','React.js','Next.js','TypeScript','SaaS','Inchara Poojary'],
  authors: [{ name: 'Inchara Poojary' }],
  openGraph: {
    type: 'website',
    title: 'Inchara Poojary — Frontend Developer',
    description: 'Frontend Developer specializing in scalable SaaS applications',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#09090b' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-white dark:bg-[#09090b] text-zinc-900 dark:text-white antialiased transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
