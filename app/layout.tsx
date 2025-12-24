import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Header from "@/components/header"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Excavator Track Repair & Parts | Gurudev Engineering Works",
  description:
    "Premium excavator track repair, maintenance, and spare parts. Expert technicians, quality components, on-site and workshop services.",

  metadataBase: new URL("https://gurudevengineering.netlify.app"),

  openGraph: {
    title: "Excavator Track Repair & Parts | Gurudev Engineering Works",
    description:
      "Professional excavator track repair, maintenance, and spare parts services by expert technicians.",
    url: "https://gurudevengineering.netlify.app/",
    siteName: "Gurudev Engineering Works",
    images: [
      {
        url: "/og-image.png", // 👈 MUST exist in /public
        width: 1200,
        height: 630,
        alt: "Gurudev Engineering Works Logo",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Excavator Track Repair & Parts | Gurudev Engineering Works",
    description:
      "Premium excavator track repair, maintenance, and spare parts services.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },

  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-slate-950 antialiased`}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
