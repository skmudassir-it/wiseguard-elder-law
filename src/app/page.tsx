import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn, EmblaSlider } from "@/components/motion";
import {
  CtaBand,
  FaqSection,
  FeatureGrid,
  ProjectCard,
  SectionHeading,
  ServiceCard,
  StatsStrip,
  TestimonialCard,
} from "@/components/blocks";
import { projects, services, site, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "WiseGuard Elder Law — Elder Law Consulting",
  description:
    "Compassionate elder law consulting for seniors and their families: estate planning, Medicaid planning, guardianship, wills & trusts, long-term care, elder fraud protection, and veterans benefits.",
  alternates: { canonical: "/" },
};

const checklist = [
  "Estate plans that keep your family out of court",
  "Medicaid and veterans benefits without losing savings",
  "Same-day response when a crisis hits",
  "One attorney who stays with you for the long haul",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.legalName,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/og.jpg`,
  description:
    "Compassionate elder law consulting: estate planning for seniors, Medicaid planning, guardianship, wills & trusts, long-term care, elder fraud protection, and veterans benefits planning.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1180 Harborview Plaza, Suite 400",
    addressLocality: "Portland",
    addressRegion: "OR",
    postalCode: "97205",
    addressCountry: "US",
  },
  openingHours: "Mo-Fr 08:30-17:30",
  priceRange: "$$",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 md:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="glass-strong inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Elder law &middot; Estate planning &middot; Guardianship
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-primary sm:text-5xl lg:text-6xl">
              Protect your family&rsquo;s{" "}
              <span className="text-gradient">future</span> with elder law
              counsel you can trust
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">
              WiseGuard Elder Law helps seniors and their families navigate
              estate planning, Medicaid, guardianship, and long-term care —
              with compassion, clarity, and results.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
                )}
              >
                Book a free consultation
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "glass border-white/70",
                )}
              >
                Explore services
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {site.phone} &middot; {site.hours}
            </p>
          </div>

          <div className="relative">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-2 shadow-2xl shadow-primary/10">
              <div className="relative h-72 overflow-hidden rounded-[1.4rem] md:h-96">
                <Image
                  src="/images/hero.jpg"
                  alt="WiseGuard attorney reviewing estate documents with a senior couple"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="glass-strong absolute -bottom-5 -left-4 rounded-2xl px-5 py-3 shadow-xl md:-left-8">
              <p className="font-display text-2xl font-semibold text-primary">
                25+
              </p>
              <p className="text-xs text-muted-foreground">Years of experience</p>
            </div>
            <div className="glass-strong absolute -right-2 -top-4 rounded-2xl px-5 py-3 shadow-xl md:-right-6">
              <p className="font-display text-2xl font-semibold text-accent">
                1,200+
              </p>
              <p className="text-xs text-muted-foreground">Families protected</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="pt-10">
        <FadeIn>
          <StatsStrip />
        </FadeIn>
      </div>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Why WiseGuard"
            title="Why families choose WiseGuard"
            description="Elder law is deeply personal. We pair board-certified expertise with a process built around your family — never the other way around."
          />
        </FadeIn>
        <div className="mt-12">
          <FeatureGrid />
        </div>
      </section>

      {/* Mission band */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn className="relative order-2 lg:order-1">
            <div className="glass-strong relative h-72 overflow-hidden rounded-3xl p-2 shadow-2xl shadow-primary/10 md:h-96">
              <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/family.jpg"
                  alt="Three generations of a family on a sunlit porch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="order-1 lg:order-2">
            <SectionHeading
              center={false}
              eyebrow="Who we serve"
              title="Every family deserves a plan — and an advocate"
            />
            <p className="mt-5 leading-relaxed text-foreground/75">
              Most families call us in a crisis. The ones who call early never
              regret it. Whether you are planning ahead or scrambling to
              protect a parent today, we give you a clear path, a written plan,
              and an attorney who answers the phone.
            </p>
            <ul className="mt-7 space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="bg-gradient-brand mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-foreground/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "glass mt-8 border-white/70",
              )}
            >
              Meet the team
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Practice areas"
            title="Elder law services that protect your family"
            description="Seven practice areas, one mission: keep your family out of court, out of crisis, and on solid ground."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeIn key={s.slug} delay={i * 0.08}>
              <ServiceCard service={s} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Case studies */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Case studies"
            title="Real families. Real outcomes."
            description="A few recent matters — anonymized, as promised — and the results our clients count on."
          />
        </FadeIn>
        <div className="mt-12">
          <EmblaSlider
            label="case studies"
            slides={projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Testimonials"
            title="What families say about us"
            description="We measure success in thank-you notes, not billable hours."
          />
        </FadeIn>
        <div className="mt-12">
          <EmblaSlider
            label="testimonials"
            slides={testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions families ask us first"
            description="Straight answers to the questions we hear in every first consultation."
          />
        </FadeIn>
        <div className="mt-12">
          <FaqSection />
        </div>
      </section>

      {/* CTA */}
      <div className="pb-4">
        <FadeIn>
          <CtaBand />
        </FadeIn>
      </div>
    </>
  );
}
