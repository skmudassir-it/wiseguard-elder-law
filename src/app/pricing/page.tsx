import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { FaqSection, PageHero, SectionHeading } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { QuoteForm } from "@/components/forms";
import { pricingTiers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, fixed-fee pricing from WiseGuard Elder Law. Free initial consultations and written quotes before any work begins.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear fees. No surprises. Ever."
        description="Elder law should never be a mystery bill. Every engagement starts with a free consultation and a written fixed-fee quote you approve before we begin."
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
          href="/services"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "glass border-white/70",
          )}
        >
          Explore services
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier, i) => (
            <FadeIn key={tier.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "glass glass-hover relative flex h-full flex-col rounded-3xl p-8",
                  i === 1 && "glass-strong ring-2 ring-accent/70",
                )}
              >
                {i === 1 && (
                  <span className="bg-gradient-brand absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold text-white shadow-md">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold text-primary">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {tier.description}
                </p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold text-primary">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tier.cadence}
                  </span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ className: "mt-8 w-full" }),
                    i === 1 ? "bg-gradient-brand border-0 shadow-lg shadow-primary/25" : "glass border-white/70",
                  )}
                >
                  Get started
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Medicaid and Veterans planning engagements are quoted individually
            after your free consultation — most families pay less than the
            first month of care costs they save. Low-income seniors may qualify
            for pro bono assistance through our community partners.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Start here"
            title="Request your free quote"
            description="Tell us about your situation and we will prepare a written, fixed-fee proposal before we ever schedule the work."
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="glass-strong mx-auto mt-10 max-w-2xl rounded-3xl p-8 md:p-10">
            <QuoteForm />
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="FAQ"
            title="Pricing questions, answered"
          />
        </FadeIn>
        <div className="mt-10">
          <FaqSection />
        </div>
      </section>
    </>
  );
}
