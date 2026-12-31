import { SITE_ORIGIN } from "../src/siteOrigin.js";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { primaryPageMetadata } from "../src/pageMetadata.js";
import "../src/styles.css";
import "../src/clinic.css";
import "../src/refinements.css";
import "../src/practiceInfographics.css";
import "../src/videoLibrary.css";
import "../src/hairFallGuide.css";
import "../src/mnrfGuide.css";

const origin = SITE_ORIGIN;

export function generateMetadata(): Metadata {
  return {
    ...primaryPageMetadata.home,
    metadataBase: new URL(origin),
    applicationName: "Riva Skin & Hair Aesthetic Clinic",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
        { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
  } as Metadata;
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3efe6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="describedby" href="/llms.txt" />
        <link rel="preload" href="/fonts/inter-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          href="/riva-doctor-mobile.webp"
          media="(max-width: 580px)"
          type="image/webp"
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NSWX8XGB5V"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-NSWX8XGB5V');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
