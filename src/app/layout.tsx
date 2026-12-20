import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { mono, sans } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(`${siteUrl}/`) } : {}),
  title: {
    default: site.title,
    template: site.titleTemplate,
  },
  description: site.description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  // The email address is shown as plain, selectable text; don't let phones turn it into a link.
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#fff9ed",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="flex min-h-svh flex-col font-sans">
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=window.matchMedia('(prefers-color-scheme: dark)').matches?'sunset':'daylight';try{var s=localStorage.getItem('portfolio-theme');if(s==='sunset'||s==='daylight')t=s;}catch(e){}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='sunset'?'#231f3a':'#fff9ed';})();` }} />
        <div className="sunset-wash" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50 focus-visible:bg-ink focus-visible:px-4 focus-visible:py-3 focus-visible:text-sm focus-visible:font-medium focus-visible:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
