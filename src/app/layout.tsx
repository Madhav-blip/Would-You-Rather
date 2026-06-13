import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import AuroraBackground from "@/components/AuroraBackground";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.noboredom.live";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Would You Rather? Play the Ultimate Would You Rather Game",
    template: "%s | Would You Rather Game",
  },
  description:
    "Play the most addictive Would You Rather game online. 300+ hilarious, dark, deep, and spicy questions across 12 categories, daily challenges, streaks, and achievements. Free, fast, and endlessly replayable.",
  keywords: [
    "would you rather",
    "would you rather game",
    "would you rather questions",
    "this or that game",
    "would you rather online",
    "fun questions game",
    "daily challenge game",
  ],
  applicationName: "Would You Rather",
  authors: [{ name: "Would You Rather Game" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Would You Rather Game",
    title: "Would You Rather? The Ultimate Decision Game",
    description:
      "300+ hilarious, dark, deep, and spicy would-you-rather questions. Vote, build streaks, unlock achievements, and challenge your friends.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Would You Rather Game",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Would You Rather? The Ultimate Decision Game",
    description:
      "300+ hilarious, dark, deep, and spicy would-you-rather questions. Vote, build streaks, unlock achievements, and challenge your friends.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
  manifest: "/manifest.webmanifest",
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('wyr:theme');
    var theme = stored === 'light' ? 'light' : 'dark';
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
  } catch (e) {}
})();
`;

const gtagScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EERYZW7CT0');
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EERYZW7CT0" />
        <script dangerouslySetInnerHTML={{ __html: gtagScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <AuroraBackground />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
