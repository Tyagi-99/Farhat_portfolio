import { createFileRoute } from "@tanstack/react-router";
import { Download, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";

import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/site/reveal";
import { profile } from "@/data/profile";

const title = "Contact Farhat Tyagi — Project Planning & Controls";
const description =
  "Discuss project planning, project controls and performance visibility for complex infrastructure projects. Reach Farhat Tyagi by email or LinkedIn.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-[86rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <Reveal className="max-w-3xl">
        <p className="index-label">Contact</p>
        <h1 className="mt-4 text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
          Planning a complex infrastructure project?
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Let's discuss how project planning, controls and performance visibility can
          support successful project delivery.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-px bg-border sm:grid-cols-2">
        <Reveal className="bg-surface p-8">
          <Mail className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">Email</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Direct enquiries about planning, project controls and PMO support.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            <Mail className="size-4" aria-hidden="true" />
            Start a conversation
          </a>
        </Reveal>

        <Reveal className="bg-surface p-8" delay={100}>
          <Linkedin className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">LinkedIn</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Professional profile, project history and network.
          </p>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            <Linkedin className="size-4" aria-hidden="true" />
            View LinkedIn profile
          </a>
        </Reveal>

        <Reveal className="bg-surface p-8" delay={150}>
          <MessageCircle className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">WhatsApp</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Quick messages and project discussions.
          </p>
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Connect on WhatsApp
          </a>
        </Reveal>

        <Reveal className="bg-surface p-8" delay={200}>
          <MessageCircle className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">WeChat</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Connect for project coordination in China Railway network.
          </p>
          <p className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium">
            ID: {profile.wechatId || "Coming soon"}
          </p>
        </Reveal>

        <Reveal className="bg-surface p-8" delay={250}>
          <Download className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">Resume</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Download the complete CV for detailed experience, qualifications and certifications.
          </p>
          <a
            href={profile.resume}
            download
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            <Download className="size-4" aria-hidden="true" />
            Download CV
          </a>
        </Reveal>
      </div>

      <Reveal className="mt-14 border border-border p-6 sm:p-10">
        <h2 className="text-2xl font-semibold">Send a message</h2>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Share a short brief and it will be answered by email.
        </p>
        <div className="mt-8">
          <ContactForm />
        </div>
      </Reveal>

      <Reveal className="mt-px grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border border-border p-8">
        <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="min-w-0 text-sm text-muted-foreground">
          Based in {profile.location}. {profile.availability}.
        </p>
      </Reveal>
    </section>
  );
}
