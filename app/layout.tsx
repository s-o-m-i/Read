import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import JsonLd from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL } from "@/lib/i18n/locales";
import { SITE_EMAIL, SITE_INSTAGRAM, SITE_OWNER } from "@/lib/site";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const naskh = localFont({
  src: [
    { path: "./fonts/noto-naskh-arabic-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/noto-naskh-arabic-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/noto-naskh-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tasbih Hub",
  description: "Free online tasbih, istighfar, dhikr, and durood counters. Simple, mobile-friendly Islamic tools to track your daily zikr.",
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/tasbih.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable} ${naskh.variable}`} suppressHydrationWarning>
      <head>
        <Script id="theme-boot" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`}
        </Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5142710339811514"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: "Tasbih Hub",
                url: SITE_URL,
                logo: {
                  "@type": "ImageObject",
                  url: `${SITE_URL}/images/tasbih.png`,
                  width: 512,
                  height: 512,
                },
                email: SITE_EMAIL,
                sameAs: [SITE_INSTAGRAM],
                founder: {
                  "@type": "Person",
                  name: SITE_OWNER,
                  email: SITE_EMAIL,
                  sameAs: [SITE_INSTAGRAM],
                },
              },
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: "Tasbih Hub",
                url: SITE_URL,
                inLanguage: "en",
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
            ],
          }}
        />
        {process.env.NEXT_PUBLIC_GA_ID ? <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} /> : null}
        <ThemeProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[var(--bg-elevated)] focus:px-4 focus:py-2">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
