import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Berg Finance – Daniel Berg",
  description:
    "Starkes Finanz-Leadership für wachsende Unternehmen. Struktur, Klarheit und Effizienz für Ihre Finanzabteilung.",
  lang: "de",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
