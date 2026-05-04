import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Tracker — AI Usage Costs by Customer Segment',
  description: 'Monitor AI API usage and calculate prompt costs per customer cohort to identify unprofitable users. Built for SaaS founders using OpenAI, Anthropic, and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bdf2697c-eb86-42e8-ad39-3fca114bef4a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
