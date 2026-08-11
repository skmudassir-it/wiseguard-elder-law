import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PageHero, SectionHeading } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { ContactForm } from "@/components/forms";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact WiseGuard Elder Law for a free, confidential consultation. Same-day response for families in crisis.",
  alternates: { canonical: "/contact" },
};

const contactCards = [
  { icon: Phone, title: "Call us", lines: [site.phone, "Mon–Fri, 8:30am – 5:30pm PT"], href: site.phoneHref },
  { icon: Mail, title: "Email us", lines: [site.email, "Replies within one business day"], href: `mailto:${site.email}` },
  { icon: MapPin, title: "Visit us", lines: [site.address, "Free parking in the plaza garage"] },
  { icon: Clock, title: "Hours", lines: ["Mon–Fri 8:30am – 5:30pm", "Evenings by appointment"] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with a free, confidential conversation"
        description="Call, email, or send the form — a real person on our team will respond within one business day. In a crisis? Tell us and we will make time today."
        image="/images/cta.jpg"
        imageAlt="Bright consultation room at WiseGuard Elder Law"
      >
        <a
          href={site.phoneHref}
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
          )}
        >
          Call {site.phone}
        </a>
        <Link
          href="/services"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "glass border-white/70",
          )}
        >
          Explore services
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <span className="bg-gradient-brand inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md">
                  <c.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-primary">
                  {c.title}
                </h2>
                {c.href ? (
                  <a
                    href={c.href}
                    className="mt-2 block text-sm font-medium text-foreground/75 transition hover:text-primary"
                  >
                    {c.lines[0]}
                  </a>
                ) : (
                  <p className="mt-2 text-sm font-medium text-foreground/75">
                    {c.lines[0]}
                  </p>
                )}
                <p className="mt-1 text-sm text-muted-foreground">
                  {c.lines[1]}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3">
            <div className="glass-strong h-full rounded-3xl p-8 md:p-10">
              <SectionHeading
                center={false}
                eyebrow="Send a message"
                title="How can we help?"
              />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="glass rounded-3xl p-8">
              <span className="bg-gradient-brand inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md">
                <Siren className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-primary">
                In a crisis right now?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                If a loved one is being exploited, facing eviction from care, or
                a court hearing is imminent, do not wait for email. Call our
                urgent line and say the word &ldquo;crisis&rdquo; — a live
                attorney will pick up.
              </p>
              <a
                href={site.phoneHref}
                className={cn(
                  buttonVariants({ className: "mt-6 w-full" }),
                  "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
                )}
              >
                Call the urgent line
              </a>
              <div className="mt-6 border-t border-white/60 pt-5 text-sm text-muted-foreground">
                <p className="font-medium text-foreground/75">
                  What happens next?
                </p>
                <ul className="mt-2 space-y-1.5">
                  <li>1. We listen — no pressure, no jargon.</li>
                  <li>2. You get a written plan and fixed-fee quote.</li>
                  <li>3. You decide. No obligation either way.</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
