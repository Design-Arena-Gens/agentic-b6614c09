import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FitTrack - Your Personal Fitness Companion',
  description: 'Track workouts, monitor nutrition, and achieve your fitness goals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
