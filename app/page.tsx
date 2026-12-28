import type { Metadata } from "next";
import Link from "next/link";
import {
  AudioLines,
  Backpack,
  BellRing,
  Mail,
  MoonStar,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // The layout's title template doesn't apply to the root page, so set it fully here.
  title: `${site.appName}: clap twice and it rings`,
};

const features = [
  {
    icon: BellRing,
    title: "Rings on silent",
    text: "It uses the alarm volume at full, blinks the flashlight and vibrates. Your old volume comes back afterwards.",
  },
  {
    icon: AudioLines,
    title: "Knows your voice",
    text: "Teach it a phrase in any language, a whistle or a snap. Strict matching helps keep other voices from setting it off.",
  },
  {
    icon: Backpack,
    title: "Checks your bag",
    text: "List what you carry on each day and where you keep it. Before you leave, it tells you what is not packed.",
  },
  {
    icon: MoonStar,
    title: "Checks itself at night",
    text: "An optional evening message warns you if listening is off, or the battery is too low to ring.",
  },
  {
    icon: WifiOff,
    title: "Has no internet access",
    text: "Android does not let the app go online, so your audio, voiceprints and lists cannot be sent anywhere.",
  },
];

const questions = [
  {
    q: "It doesn't hear my claps",
    a: "Open Settings in the app and set Sensitivity to High. Clap sharply, with a short gap between claps.",
  },
  {
    q: "It rings by mistake",
    a: "Set Sensitivity to Low, or choose 3 claps instead of 2.",
  },
  {
    q: "It stops listening after a while",
    a: "Some phones close apps to save battery. In your phone's settings, open the app's battery page and choose Unrestricted.",
  },
  {
    q: "It is off after a restart",
    a: "If you left listening on, you get a notification after a restart. Tap Turn on, and it listens again without opening the app. Newer Android versions require that tap before any app can use the microphone. On Android 10 and older, listening comes back by itself.",
  },
];

export default function HomePage() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `${site.appName} support`,
  )}`;

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Clap twice. Your phone answers.</h1>
          <p>
            It rings, flashes and vibrates until you find it, even when it is on
            silent under a pillow.
          </p>
          <a className="button" href={site.playStoreUrl}>
            Get it on Google Play
          </a>
          <p className="small">Free for Android. No ads, no account.</p>
        </div>
        <div className="waves" aria-hidden="true">
          <span />
          <span />
          <span />
          <div>
            <Smartphone size={64} strokeWidth={1.5} />
          </div>
        </div>
      </section>

      <section aria-labelledby="features">
        <h2 id="features">What it does</h2>
        <ul className="features">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={26} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="help">
        <h2 id="help">Quick fixes</h2>
        {questions.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="contact" aria-labelledby="contact">
        <h2 id="contact">Still stuck? Write to us</h2>
        <p>
          Tell us your phone model and Android version. We usually reply within 2
          business days. For privacy questions, see the{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>
        <a className="button" href={mailto}>
          <Mail size={20} aria-hidden="true" />
          {site.email}
        </a>
      </section>
    </>
  );
}
