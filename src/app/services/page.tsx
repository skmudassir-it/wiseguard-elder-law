import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand, PageHero, SectionHeading, ServiceCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Elder law services for seniors and their families: estate planning, Medicaid planning, guardianship & conservatorship, wills & trusts, long-term care, elder fraud protection, and veterans benefits planning.",
  alternates: { canonical: "/services" },
};

const steps = [
  {
    title: "Free confidential consultation",
    text: "We listen first. You tell us about your family, your concerns, and your goals — no jargon, no pressure.",
  },
  {
    title: "Clear written plan",
    text: "You receive a plain-English roadmap with fixed-fee pricing before any work begins.",
  },
  {
    title: "Execution & implementation",
    text: "Documents drafted, assets titled, applications filed — we handle every detail.",
  },
  {
    title: "Lifelong partnership",
    text: "Annual reviews, law-change updates, and same-day help when life throws a curveball.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our practice"
        title="Elder law services that protect your family"
        description="From estate planning to fraud recovery, every service is delivered by attorneys who specialize in the legal needs of seniors — and who treat your family like their own."
        image="/images/hero.jpg"
        imageAlt="Elder law attorney at a desk with documents"
      >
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
          href="/pricing"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "glass border-white/70",
          )}
        >
          See pricing
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeIn key={s.slug} delay={i * 0.08}>
              <ServiceCard service={s} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="How it works"
            title="A process built for families, not file numbers"
            description="Four steps from first call to lasting protection."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <span className="font-display text-3xl font-semibold text-accent/80">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {step.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <div className="pb-4">
        <CtaBand
          title="Not sure which service fits?"
          description="Tell us what is happening in your family and we will point you to the right starting point — free, confidential, and without obligation."
        />
      </div>
    </>
  );
}
