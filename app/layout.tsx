import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coding Interview Weakness Analyzer',
  description: 'Identify coding interview weak spots from practice. Analyze your mistakes and get personalized study plans.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1bc0bd70-11cf-433b-b440-da29e8672e8f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
