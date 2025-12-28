import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: {
    default: "Dokimazo Technology - Empowering Innovation Through Technology",
    template: "%s | Dokimazo Technology",
  },
  description:
    "Dokimazo Technology is a leading tech, software, and IT company helping individuals and businesses maximize modern technology to drive growth, efficiency, and digital transformation.",
  keywords: [
    "software development",
    "cloud solutions",
    "mobile app development",
    "cybersecurity",
    "IT consulting",
    "data analytics",
    "AI solutions",
    "digital transformation",
    "technology company",
    "Nigeria tech",
    "Dokimazo",
  ],
  authors: [{ name: "Dokimazo Technology", url: "https://dokimazotech.com" }],
  creator: "Dokimazo Technology",
  publisher: "Dokimazo Technology",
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
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dokimazo Technology - Empowering Innovation Through Technology",
    description:
      "Leading tech, software, and IT company helping individuals and businesses maximize modern technology to drive growth and innovation.",
    siteName: "Dokimazo Technology",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Dokimazo Technology Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dokimazo Technology - Empowering Innovation Through Technology",
    description:
      "Leading tech, software, and IT company helping individuals and businesses maximize modern technology.",
    images: ["/logo.png"],
    creator: "@dokimazotech",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://dokimazotech.com"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
