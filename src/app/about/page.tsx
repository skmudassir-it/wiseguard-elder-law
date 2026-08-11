import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand, PageHero, SectionHeading, StatsStrip } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet WiseGuard Elder Law — a team of board-certified elder law attorneys and advocates committed to protecting seniors, their savings, and their dignity.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About WiseGuard"
        title="The firm families call when it matters most"
        description="For 25 years, our attorneys have stood beside seniors and their families through life's hardest transitions — with the expertise to win and the heart to care."
        image="/images/about.jpg"
        imageAlt="The WiseGuard Elder Law team in their office"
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
          href="/projects"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "glass border-white/70",
          )}
        >
          See our results
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn className="relative order-2 lg:order-1">
            <div className="glass-strong relative h-72 overflow-hidden rounded-3xl p-2 shadow-2xl shadow-primary/10 md:h-96">
              <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/about.jpg"
                  alt="WiseGuard team collaborating in a bright glass office"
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
              eyebrow="Our story"
              title="Built by caregivers, staffed by advocates"
            />
            <div className="mt-5 space-y-4 leading-relaxed text-foreground/75">
              <p>
                WiseGuard began around a kitchen table in 2001, when our
                founding attorney watched her own family navigate a guardianship
                crisis with no one to translate the legal system. She promised
                herself no family would face that alone again.
              </p>
              <p>
                Today our team of board-certified elder law attorneys,
                paralegals, and care coordinators serves more than 1,200
                families across the region. We are small enough that your call
                is answered by a person, and experienced enough that the answer
                is usually the right one.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Our values"
            title="What we hold ourselves to"
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <span className="bg-gradient-brand inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md">
                  <v.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {v.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <div className="pb-4">
        <FadeIn>
          <StatsStrip />
        </FadeIn>
      </div>

      <div className="pt-20">
        <CtaBand
          title="Let us earn your family's trust"
          description="Come meet us. Bring your questions, your documents, or just your worries — we will take it from there."
        />
      </div>
    </>
  );
}
