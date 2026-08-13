import { Link } from "@tanstack/react-router";
import { ArrowRight, Linkedin, Mail, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { profile } from "@/data/profile";

export function ContactCta({ index = "13" }: { index?: string }) {
  return (
    <Section id="contact">
      <Reveal className="max-w-3xl">
        <p className="index-label">{index} — Contact</p>
        <h2 className="mt-4 text-3xl leading-[1.05] font-semibold text-balance sm:text-4xl lg:text-5xl">
          Planning a complex infrastructure project?
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Let's discuss how project planning, controls and performance visibility can
          support successful project delivery.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface"
          >
            Send a message
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email directly
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface"
          >
            <Linkedin className="size-4" aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
