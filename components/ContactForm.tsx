"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck, Send } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { site } from "@/lib/site";

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<HTMLDivElement>(null);

  // Take the visitor (and their screen reader) to the result.
  useEffect(() => {
    if (state.status === "sent") sent.current?.focus();
    if (state.field)
      form.current?.querySelector<HTMLElement>(`#${state.field}`)?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div className="sent" ref={sent} tabIndex={-1} role="status">
        <CircleCheck size={32} aria-hidden="true" />
        <h2>Message sent</h2>
        <p>Thank you. We usually reply by email within 2 business days.</p>
      </div>
    );
  }

  const field = (name: NonNullable<ContactState["field"]>) => ({
    id: name,
    name,
    defaultValue: state.values?.[name],
    "aria-invalid": state.field === name || undefined,
    "aria-describedby": state.field === name ? `${name}-error` : undefined,
  });
  const error = (name: ContactState["field"]) =>
    state.field === name && (
      <p className="error" id={`${name}-error`}>
        {state.error}
      </p>
    );

  return (
    <form className="form" action={action} ref={form}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          {...field("name")}
          placeholder="Your name"
          autoComplete="name"
          maxLength={80}
          required
        />
        {error("name")}
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          {...field("email")}
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
          maxLength={200}
          required
        />
        {error("email")}
      </div>
      <div>
        <label htmlFor="device">Phone model and Android version (optional)</label>
        <input
          {...field("device")}
          placeholder="e.g. Redmi Note 13, Android 14"
          autoComplete="off"
          maxLength={120}
        />
        {error("device")}
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea
          {...field("message")}
          placeholder="What happened, or what would you like to see in the app?"
          rows={6}
          maxLength={4000}
          required
        />
        {error("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && !state.field && (
        <p className="error" role="alert">
          {state.error} <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      )}
      <button className="button" type="submit" disabled={pending}>
        <Send size={20} aria-hidden="true" />
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
