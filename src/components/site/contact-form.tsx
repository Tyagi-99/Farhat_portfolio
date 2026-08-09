import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      organisation: String(data.get("organisation") ?? "").trim() || null,
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setError("Please complete name, email and message.");
      return;
    }

    setStatus("sending");
    setError(null);

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert(payload);

    if (insertError) {
      setStatus("error");
      setError("The message could not be sent. Please email directly instead.");
      return;
    }

    form.reset();
    setStatus("sent");
  }

  const fieldClass =
    "mt-2 w-full min-h-12 rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary";

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor="contact-name" className="index-label">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          placeholder="Your full name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="index-label">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="you@company.com"
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-org" className="index-label">
          Organisation <span className="normal-case">(optional)</span>
        </label>
        <input
          id="contact-org"
          name="organisation"
          type="text"
          maxLength={160}
          autoComplete="organization"
          placeholder="Company or project organisation"
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className="index-label">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Project, scope and what you need from planning or project controls."
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {status === "sending" ? "Sending" : "Send message"}
        </button>

        <p aria-live="polite" className="min-w-0 text-sm">
          {status === "sent" ? (
            <span className="text-primary">
              Message sent. You'll receive a reply by email.
            </span>
          ) : null}
          {status === "error" && error ? (
            <span className="text-destructive">{error}</span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
