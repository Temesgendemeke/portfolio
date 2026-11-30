import type { Metadata, Viewport } from "next";
import { site } from "@/lib/content";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software Engineer in Ethiopia`,
    template: `%s | ${site.name}`,
  },
  description:
    "Temesgen Demeke is an Ethiopia-based software engineer building web and mobile applications, backend services, and automation tools.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} | Software Engineer in Ethiopia`,
    description:
      "Ethiopia-based software engineer building web and mobile applications, backend services, and automation tools.",
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: site.photo,
        alt: `${site.name}, software engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Software Engineer in Ethiopia`,
    description:
      "Ethiopia-based software engineer building web and mobile applications, backend services, and automation tools.",
    images: [site.photo],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1b1b" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class before React hydrates
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
