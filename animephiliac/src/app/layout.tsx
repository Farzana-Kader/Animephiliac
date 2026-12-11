import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://animephiliac.dev"),
  title: {
    default: "Animephiliac — AI & Cybersecurity Innovation Studio",
    template: "%s | Animephiliac",
  },
  description: "Engineering Intelligence. Securing Tomorrow. A collaborative innovation studio focused on AI agent engineering, AI-powered cybersecurity, and research & innovation.",
  keywords: ["AI", "cybersecurity", "innovation studio", "AI agents", "security research", "software engineering"],
  authors: [{ name: "Farzana Kader", url: "https://animephiliac.dev/cv" }],
  creator: "Farzana Kader",
  publisher: "Animephiliac",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://animephiliac.dev",
    siteName: "Animephiliac",
    title: "Animephiliac — AI & Cybersecurity Innovation Studio",
    description: "Engineering Intelligence. Securing Tomorrow.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Animephiliac - AI & Cybersecurity Innovation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Animephiliac — AI & Cybersecurity Innovation Studio",
    description: "Engineering Intelligence. Securing Tomorrow.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1020" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-navy text-main-text dark:text-white transition-colors duration-200">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}