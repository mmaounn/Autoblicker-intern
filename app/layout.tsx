import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google" // Using Inter as a modern default font
import "./globals.css" // Your global Tailwind CSS styles

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Autoblicker - All-in-one Software für Autohändler",
  description: "Autoblicker: All-in-one Software für Autohändler", // Updated description
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
