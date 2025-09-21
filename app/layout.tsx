import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil-sans",
  display: "swap",
})

const notoSerifTamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Thirukkural - Ancient Wisdom for Modern Times",
  description:
    "Explore the timeless wisdom of Thirukkural with translations in multiple languages. Interactive, animated, and beautifully designed.",
  generator: "v0.app",
  keywords: ["Thirukkural", "Tamil literature", "ancient wisdom", "philosophy", "translations"],
  authors: [{ name: "Thirukkural App" }],
  openGraph: {
    title: "Thirukkural - Ancient Wisdom for Modern Times",
    description: "Explore the timeless wisdom of Thirukkural with translations in multiple languages.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${notoSansTamil.variable} ${notoSerifTamil.variable}`}
    >
      <head>
        <meta name="theme-color" content="#6366f1" />
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
