// /Users/entayr/goaltek-local/frontend/app/layout.tsx
import type { Metadata } from "next";
import Script from "next/script";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goaltek — preview",
  description: "Скелет сайта для переноса с WordPress",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          href="/https_/goaltek.cn/wp-content/themes/woodmart/fonts/woodmart-font-2-400.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff"
          href="/https_/goaltek.cn/wp-content/plugins/revslider/sr6/assets/fonts/revicons/revicons.woff"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/https_/goaltek.cn/wp-content/themes/woodmart/style.css" />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/header.min.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/navigation.min.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/buttons.min.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/190fb4ebe5c262b3f3a6024fe785deec.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/76bb8241697f6a2711dad83e438893b0.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/8e4b845f0634a85e5b46bc34d915d61d.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/5b3e074180c1b3648d5888b2fb8cb986.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/38ce33f07dd9c1fe86705a277d138aad.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/css/1df2a2fcb6958a21863f36f0c4449398.css"
        />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/litespeed/ucss/407af6f1244046ca5f12488b203a2b0c.css"
        />
        <link rel="stylesheet" href="/styles/overrides.css" />
      </head>
      <body>
        <Header />
        <main id="page" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <div id="backToTop" />
        <Script
          src="/https_/goaltek.cn/wp-includes/js/jquery/jquery.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/scripts/elementor-frontend-stub.js" strategy="afterInteractive" />
        <Script
          src="/https_/goaltek.cn/wp-content/plugins/litespeed-cache/assets/js/instant_click.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/https_/goaltek.cn/wp-content/litespeed/js/997fdcfe8ae5cf0a07db2bad22439440.js"
          strategy="afterInteractive"
        />
        <Script
          src="/https_/goaltek.cn/wp-content/plugins/revslider/public/assets/js/rbtools.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/https_/goaltek.cn/wp-content/plugins/revslider/public/assets/js/rs6.min.js"
          strategy="afterInteractive"
        />
        <Script src="/scripts/init-revslider.js" strategy="afterInteractive" />
        <Script src="/scripts/ui-tweaks-2.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
