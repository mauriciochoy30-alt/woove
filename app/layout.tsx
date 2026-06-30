import type { Metadata } from "next"
import { DM_Sans, DM_Serif_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { PostHogProvider } from "@/components/posthog-provider"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Woove — Thoughtfully built. Strategically grown.",
  description:
    "A global digital agency specializing in website design & development, UX/UI strategy, and SEO.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-lang="en" className={`${dmSans.variable} ${dmSerifDisplay.variable}`}>
      <body style={{ fontFamily: "var(--font-dm-sans), 'Helvetica Neue', Arial, sans-serif" }}>
        <PostHogProvider>
          {children}
        </PostHogProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
