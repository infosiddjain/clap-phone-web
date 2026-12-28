"use server";

const ENDPOINT = "https://hub-form.vercel.app/api/f/3lyFZ8RpBAqp";

// "device", not "phone": HubForm checks a field called "phone" as a phone number.
const LIMITS = { name: 80, email: 200, device: 120, message: 4000 };
type Field = keyof typeof LIMITS;

export type ContactState = {
  status: "idle" | "sent" | "error";
  error?: string;
  field?: Field;
  /** What was typed, so nothing is lost when sending fails. */
  values?: Record<Field, string>;
};

const isField = (f: unknown): f is Field =>
  typeof f === "string" && Object.hasOwn(LIMITS, f);

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const values = {
    name: read("name"),
    email: read("email"),
    device: read("device"),
    message: read("message"),
  };
  const fail = (error: string, field?: Field): ContactState => ({
    status: "error",
    error,
    field,
    values,
  });

  // Hidden from people. Only spam bots fill it in, so pretend it worked.
  if (read("website")) return { status: "sent" };

  if (!values.name) return fail("Enter your name.", "name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    return fail("Enter a full email address, like name@example.com.", "email");
  if (!values.message) return fail("Write a message.", "message");
  for (const key of Object.keys(LIMITS) as Field[]) {
    if (values[key].length > LIMITS[key])
      return fail(`Keep this under ${LIMITS[key]} characters.`, key);
  }

  const notSent = "Your message was not sent. Try again, or email us instead.";
  const key = process.env.HUB_KEY;
  if (!key) {
    console.error("Contact form: HUB_KEY is not set");
    return fail(notSent);
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        ...(values.device && { device: values.device }),
        message: values.message,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) return { status: "sent" };

    console.error("Contact form: HubForm refused", res.status, data?.code);
    // Only show HubForm's own text when it is about something the visitor typed.
    if (typeof data?.error === "string" && isField(data.field))
      return fail(data.error, data.field);
    return fail(notSent);
  } catch (e) {
    console.error("Contact form: could not reach HubForm", e);
    return fail(notSent);
  }
}
