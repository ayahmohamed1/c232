import type { Metadata } from 'next'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'

export const metadata: Metadata = {
  metadataBase: new URL('https://happybirthdaynora-topaz.vercel.app/'),
  title: 'عيد ميلاد سعيد يا نوره 🎂',
  description: 'رسالة عيد ميلاد خاصة لنورة من علي 🤍',
  openGraph: {
    title: 'عيد ميلاد سعيد يا نوره 🎂',
    description: 'رسالة عيد ميلاد خاصة لنوره من علي 🤍',
    url: 'https://happybirthdaynora-topaz.vercel.app',
    siteName: 'Birthday Gift',
    type: 'website',
    images: [
      {
        url: 'https://happybirthdaynora-topaz.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://happybirthdaynora-topaz.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'عيد ميلاد سعيد يا نورة 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'عيد ميلاد سعيد يا نوره 🎂',
    description: 'رسالة عيد ميلاد خاصة لنوره من علي 🤍',
    images: ['https://happybirthdaynora-topaz.vercel.app/images/og-cat.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.amir
  return <GiftClient data={data} />
}