import type { Metadata } from "next";
import Link from "next/link";
import { Bug, Lightbulb, Mail, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // The layout's title template doesn't apply to the root page, so set it fully here.
  title: `Contact Us | ${site.appName}`,
  description: `Contact the ${site.appName} team for support, feedback or privacy questions: ${site.email}`,
};

export default function ContactPage() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `${site.appName} support`,
  )}`;

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt={`${site.appName} logo`} width={112} height={112} />
        <h1>Contact us</h1>
        <p>
          Have a question, found a bug, or have an idea for the app? We read
          every message.
        </p>
      </section>

      <section className="card">
        <h2>Email support</h2>
        <p>
          Write to us and we&apos;ll get back to you as soon as possible,
          usually within 2 business days.
        </p>
        <a className="email-btn" href={mailto}>
          <Mail size={20} aria-hidden="true" />
          {site.email}
        </a>
      </section>

      <section className="grid">
        <div className="card">
          <div className="icon">
            <Bug size={22} aria-hidden="true" />
          </div>
          <h3>Report a problem</h3>
          <p>
            Tell us your phone model and Android version so we can fix it
            faster.
          </p>
        </div>
        <div className="card">
          <div className="icon">
            <Lightbulb size={22} aria-hidden="true" />
          </div>
          <h3>Suggest a feature</h3>
          <p>Ideas for new sounds, settings or improvements are welcome.</p>
        </div>
        <div className="card">
          <div className="icon">
            <ShieldCheck size={22} aria-hidden="true" />
          </div>
          <h3>Privacy questions</h3>
          <p>
            Read our <Link href="/privacy-policy">privacy policy</Link>. Your
            audio never leaves your phone.
          </p>
        </div>
      </section>
    </>
  );
}
