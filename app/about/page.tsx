import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  BedDouble,
  BellOff,
  BriefcaseBusiness,
  Moon,
  Users,
} from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${site.appName} exists, when it helps, how it works and what it cannot do.`,
};

const uses = [
  {
    icon: BellOff,
    title: "Your phone is on silent",
    text: "Calling it from another phone doesn't help when it can't ring. A clap makes it ring at alarm volume.",
  },
  {
    icon: BedDouble,
    title: "It slipped out of sight",
    text: "Under a pillow, between sofa cushions or inside a blanket, you can follow the sound to it.",
  },
  {
    icon: Moon,
    title: "The room is dark",
    text: "The flashlight blinks while it rings, so you can see where it is.",
  },
  {
    icon: Users,
    title: "You live alone",
    text: "There is nobody to ask for a call. You don't need a second phone, a watch or a computer.",
  },
  {
    icon: Accessibility,
    title: "Searching is hard for you",
    text: "If bending, walking around or seeing small things is difficult, clapping from your chair is easier. You can use a saved phrase instead of a clap.",
  },
  {
    icon: BriefcaseBusiness,
    title: "You are about to leave",
    text: "The daily list reminds you of your keys, wallet and anything else you carry, before you are out of the door.",
  },
];

export default function AboutPage() {
  return (
    <article className="page wide">
      <h1>Stop searching. Just clap.</h1>
      <p className="lead">
        {site.appName} is an Android app that listens for your clap and makes
        your phone ring, flash and vibrate until you find it.
      </p>

      <h2>Why it matters</h2>
      <p>
        Your phone holds your calls, payments, tickets and alarms. When it goes
        missing at home, everything waits while you lift cushions and empty
        bags. It is worse when you are late, or when the phone is on silent and
        calling it does nothing.
      </p>
      <p>
        Most of the time the phone is only a few steps away. It just needs a way
        to answer you.
      </p>

      <h2>When it helps</h2>
      <ul className="features">
        {uses.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon size={26} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <h2>How it works</h2>
      <ol>
        <li>Open the app and turn listening on. A notification shows it is on.</li>
        <li>Put the phone down anywhere at home. The screen can be off.</li>
        <li>
          Can&apos;t find it? Clap twice, or use a phrase, whistle or snap you
          have saved.
        </li>
        <li>Follow the sound and the light, then tap Stop.</li>
      </ol>

      <h2>Private by design</h2>
      <p>
        An app that listens has to earn your trust. This one has no permission to
        use the internet, so what it hears cannot leave your phone. It keeps no
        recordings and has no ads or accounts. The{" "}
        <Link href="/privacy-policy">privacy policy</Link> has the details.
      </p>

      <h2>What it cannot do</h2>
      <ul>
        <li>
          Find a phone that is far away or was stolen. It has to be close enough
          to hear you. For a phone lost outside, use Google&apos;s Find Hub.
        </li>
        <li>Ring when the battery is empty or listening is off.</li>
        <li>
          Hear every clap. Loud music, thick covers and distance make it harder,
          and you can change the sensitivity.
        </li>
      </ul>

      <h2>Who makes it</h2>
      <p>
        {site.appName} is developed by {site.developer}. Links to more work are
        at the bottom of this page.
      </p>
      <p className="actions">
        <a className="button" href={site.playStoreUrl}>
          Get it on Google Play
        </a>
        <Link href="/contact">Contact us</Link>
      </p>
    </article>
  );
}
