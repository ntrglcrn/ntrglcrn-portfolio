import type { Metadata, Viewport } from "next";
import { Lora, Manrope } from "next/font/google";
import { headers } from "next/headers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-geist-sans",
  subsets: ["cyrillic", "latin"],
});

const lora = Lora({
  variable: "--font-instrument-serif",
  subsets: ["cyrillic", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const image = new URL("/og.png", `${protocol}://${host}`).toString();

  return {
    title: site.seo.title,
    description: site.seo.description,
    openGraph: {
      title: site.seo.title,
      description: site.seo.description,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: site.seo.title }],
    },
    twitter: { card: "summary_large_image", images: [image] },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${lora.variable}`}
      style={
        {
          "--font-geist-sans": manrope.style.fontFamily,
          "--font-instrument-serif": lora.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <body>
        <a className="skip-link" href="#main-content">
          {site.ui.skipToContent}
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
