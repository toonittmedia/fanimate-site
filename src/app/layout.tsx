import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import RouteTop from "@/components/RouteTop";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const description = "Free, open-source 2D animation for Windows, macOS and Linux.";

// Absolute address on the Netlify host, so link previews (WhatsApp in particular)
// can fetch the picture even before fanimate.org's DNS points at Netlify.
// Once it does, Netlify redirects this host to fanimate.org.
const SHARE_IMAGE = "https://fanimate.netlify.app/brand/social-card.jpg";

export const metadata: Metadata = {
  metadataBase: new URL("https://fanimate.org"),
  title: {
    template: "%s | Fanimate",
    default: "Fanimate: free to animate",
  },
  description,
  applicationName: "Fanimate",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://fanimate.org",
    siteName: "Fanimate",
    title: "Fanimate: free to animate",
    description,
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, type: "image/jpeg", alt: "Fanimate: free to animate." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fanimate: free to animate",
    description,
    images: [SHARE_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0B14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// Runs before paint: marks JS as available, so reveal styles apply only when the motion script can undo them.
const boot = `document.documentElement.classList.add('js');`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <RouteTop />
      </body>
    </html>
  );
}
