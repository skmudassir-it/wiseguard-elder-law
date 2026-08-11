import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand, SectionHeading, ServiceCard } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { services } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.short,
      images: [
        { url: `/images/${service.image}`, width: 1200, height: 675, alt: service.title },
      ],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const [intro, ...rest] = service.description.split("\n\n");
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <section className="relative mx-auto max-w-6xl px-4 pb-14 pt-32 md:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="glass-strong inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Icon className="h-4 w-4" aria-hidden="true" />
              Practice area
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-primary md:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg font-medium text-foreground/70">
              {service.tagline}
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-foreground/75">
              {intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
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
                All services
              </Link>
            </div>
          </div>
          <div className="relative hidden h-72 overflow-hidden rounded-3xl border border-white/60 shadow-2xl shadow-primary/10 md:h-80 lg:block">
            <Image
              src={`/images/${service.image}`}
              alt={service.title}
              fill
              sizes="(max-width: 1024px) 0px, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-10">
          <div className="glass rounded-3xl p-8 md:p-10">
            <p className="leading-relaxed text-foreground/75">
              {rest.join("\n\n")}
            </p>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-16">
        <FadeIn>
          <SectionHeading
            eyebrow="What&rsquo;s included"
            title="Everything we handle for you"
          />
        </FadeIn>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((f, i) => (
            <FadeIn key={f} delay={i * 0.08}>
              <div className="glass glass-hover flex h-full items-start gap-3 rounded-2xl p-5">
                <span className="bg-gradient-brand mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-medium leading-relaxed text-foreground/80">
                  {f}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="How it works"
            title="Your path, step by step"
          />
        </FadeIn>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {service.process.map((step, i) => (
            <FadeIn key={step} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-5">
                <span className="font-display text-3xl font-semibold text-accent/80">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-sm font-semibold leading-snug text-primary">
                  {step}
                </h3>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Related services"
            title="Families often pair these together"
            center={false}
          />
        </FadeIn>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
          <Link
            href="/services"
            className="glass glass-hover group flex flex-col items-start justify-center rounded-2xl p-6"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 text-primary shadow-sm">
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-primary">
              View all services
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Explore the full range of elder law counsel we offer.
            </p>
          </Link>
        </div>
      </section>

      <div className="pb-4">
        <CtaBand
          title={`Ready to talk about ${service.title.toLowerCase()}?`}
          description="Book a free, confidential consultation. You will leave with a clear next step — and a written fixed-fee quote."
        />
      </div>
    </>
  );
}
