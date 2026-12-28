import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get help with ${site.appName}, report a problem or suggest an idea.`,
};

export default function ContactPage() {
  return (
    <article className="page">
      <h1>Contact us</h1>
      <p className="lead">
        Report a problem, ask a question or suggest an idea. If the app misses
        your claps or stops listening, the <Link href="/#help">quick fixes</Link>{" "}
        may solve it right away.
      </p>
      <ContactForm />
      <p>
        You can also email <a href={`mailto:${site.email}`}>{site.email}</a>. We
        use what you send only to answer you. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </article>
  );
}
