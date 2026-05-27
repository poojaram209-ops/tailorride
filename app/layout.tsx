import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TailorRide – Book a Professional Tailor at Your Doorstep',
  description: 'On-demand tailoring marketplace. Book verified local tailors for measurements, stitching, alterations, and more. Like Uber, but for tailoring services.',
  keywords: 'tailor booking, on-demand tailoring, alterations, stitching, measurements, tailor near me, TailorRide',
  openGraph: {
    title: 'TailorRide – On-Demand Tailoring Marketplace',
    description: 'Book a professional tailor at your doorstep. Real-time matching, live tracking, and seamless payments.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✂️</text></svg>" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
