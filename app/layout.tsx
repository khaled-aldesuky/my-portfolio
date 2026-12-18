import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://khaledib-portfolio.vercel.app"),
  title: "Khaled Al-Desuky | Software Engineer",
  description:
    "Portfolio of Khaled Ibrahem Al-Desuky, a software engineer specializing in .NET, backend development, cloud technologies, and technical project coordination.",
  keywords: ["software engineer", ".NET", "backend development", "project coordination", "cloud computing"],
  openGraph: {
    title: "Khaled Al-Desuky | Software Engineer",
    description:
      "Explore Khaled's software engineering portfolio, featuring .NET projects, backend development, and technical project coordination.",
    url: "https://khaledib-portfolio.vercel.app/",
    siteName: "Khaled Al-Desuky Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Khaled Al-Desuky's software engineering portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khaled Al-Desuky | Software Engineer",
    description:
      "Explore Khaled's software engineering portfolio, featuring .NET projects and technical project coordination.",
    images: ["/portfolio-preview.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
