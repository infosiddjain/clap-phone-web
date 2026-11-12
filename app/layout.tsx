import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.appName}`,
    default: site.appName,
  },
  description:
    "Clap to Find Phone: clap twice and your phone rings, flashes and vibrates so you can find it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer>
          © 2026 {site.appName} ·{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </footer>
      </body>
    </html>
  );
}
