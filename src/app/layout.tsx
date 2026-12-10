import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  openGraph: { siteName: SITE_NAME, type: "website" },
  description:
    "A free online GIF editor for cropping, resizing, compressing and editing animated GIFs in your browser. Your files stay on your device.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only">Skip to main content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="page-shell mx-auto w-full max-w-6xl flex-1 px-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
