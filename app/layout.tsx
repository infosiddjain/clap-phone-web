import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

// Self-hosted at build time: visitors' browsers never contact Google.
const figtree = Figtree({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s | ${site.appName}`,
    default: site.appName,
  },
  description:
    "Clap twice and your phone rings, flashes and vibrates, even on silent. Works offline and keeps everything on your phone.",
};

export const viewport: Viewport = { themeColor: "#0f172a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={figtree.className}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <footer>
          <p>
            © 2026 {site.appName}. Developed by {site.developer}.
          </p>
          <ul aria-label={`${site.developer} online`}>
            {site.developerLinks.map(({ name, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy policy</Link>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>This website sets no cookies and runs no analytics.</p>
        </footer>
      </body>
    </html>
  );
}
