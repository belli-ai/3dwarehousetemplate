import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D Narita Warehouse Visualization',
  description: 'Interactive 3D visualization of Narita Airport cargo terminal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
