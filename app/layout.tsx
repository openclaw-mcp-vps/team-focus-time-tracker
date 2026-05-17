import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FocusGuard — Protect Your Team\'s Deep Work Hours',
  description: 'Automatically detect and protect blocks of uninterrupted focus time for every team member. Integrates with Google Calendar and Slack.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fb00ff0c-8fe6-4305-9c87-0c84be27c1a9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
