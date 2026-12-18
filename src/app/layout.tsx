import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MotionConfig } from "framer-motion";
import { portfolio as p } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(p.site.url),
  title: { default: p.site.title, template: `%s | ${p.person.name}` },
  description: p.site.description,
  keywords: p.site.keywords,
  authors: [{ name: p.person.name, url: p.person.linkedin }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: p.site.url, title: p.site.title, description: p.site.description, siteName: p.person.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: p.site.title, description: p.site.description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#060a16", width: "device-width", initialScale: 1 };

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: p.person.name, jobTitle: "AI/ML Engineer",
    url: p.site.url, email: `mailto:${p.person.email}`, sameAs: [p.person.linkedin, p.person.github],
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    knowsAbout: ["Machine Learning", "Generative AI", "Large Language Models", "Retrieval-Augmented Generation", "Python"],
  };
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">Skip to content</a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
