import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://agiftforyouuu.vercel.app'),
  title: 'عيد ميلاد سعيد يا نورة 🎂',
  description: 'رسالة عيد ميلاد خاصة لنورة من علي 🤍',
  openGraph: {
    title: 'عيد ميلاد سعيد يا نورة 🎂',
    description: 'رسالة عيد ميلاد خاصة لنورة من علي 🤍',
    url: 'https://agiftforyouuu.vercel.app',
    siteName: 'Birthday Gift',
    type: 'website',
    images: [
      {
        url: 'https://agiftforyouuu.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://agiftforyouuu.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'عيد ميلاد سعيد يا نورة 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'عيد ميلاد سعيد يا نورة 🎂',
    description: 'رسالة عيد ميلاد خاصة لنورة من علي 🤍',
    images: ['https://agiftforyouuu.vercel.app/images/og-cat.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Tajawal:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
