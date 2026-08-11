import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  faqs,
  features,
  site,
  stats,
  type Project,
  type Service,
  type Testimonial,
} from "@/lib/data";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-primary md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-foreground/70">{description}</p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-14 pt-32 md:pt-40">
      <div className={cn("grid items-center gap-10", image && "lg:grid-cols-2")}>
        <div>
          <p className="glass-strong inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-primary md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">
              {description}
            </p>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden h-72 overflow-hidden rounded-3xl border border-white/60 shadow-2xl shadow-primary/10 md:h-80 lg:block">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes="(max-width: 1024px) 0px, 50vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="p-6 text-center md:p-8">
            <p className="font-display text-3xl font-semibold text-primary md:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <div key={f.title} className="glass glass-hover rounded-2xl p-6">
          <span className="bg-gradient-brand inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md">
            <f.icon className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-primary">
            {f.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            {f.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="glass glass-hover group block overflow-hidden rounded-2xl"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={`/images/${service.image}`}
          alt={service.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3">
          <span className="bg-gradient-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white">
            <service.icon className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-semibold text-primary">
            {service.title}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          {service.short}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function TestimonialCard({ quote, name, role }: Testimonial) {
  return (
    <figure className="glass glass-hover flex h-full flex-col rounded-2xl p-7">
      <Quote className="h-7 w-7 text-accent/70" aria-hidden="true" />
      <div
        className="mt-3 flex gap-1 text-accent"
        aria-label="Rated 5 out of 5 stars"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-foreground/80">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-white/60 pt-4">
        <p className="font-semibold text-primary">{name}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
      </figcaption>
    </figure>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass glass-hover flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative h-44 overflow-hidden">
        <Image
          src={`/images/${project.image}`}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
        <span className="glass-strong absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-primary">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-primary">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          {project.result}
        </p>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/60 pt-4">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                {s.label}
              </dt>
              <dd className="font-display text-lg font-semibold text-accent">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function FaqSection() {
  return (
    <Accordion defaultValue={[faqs[0].question]} className="w-full space-y-3">
      {faqs.map((f) => (
        <AccordionItem
          key={f.question}
          value={f.question}
          className="glass rounded-2xl px-5"
        >
          <AccordionTrigger className="py-4 text-left font-medium text-foreground">
            {f.question}
          </AccordionTrigger>
          <AccordionContent className="pb-4 leading-relaxed text-muted-foreground">
            {f.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function CtaBand({
  title = "Ready to protect what matters most?",
  description = "Book a free, confidential consultation and learn exactly what your family should do next — with a written plan and a fixed-fee quote before any work begins.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="glass-strong relative overflow-hidden rounded-3xl p-8 md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-amber-200/70 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-200/70 to-transparent blur-3xl"
        />
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Free consultation
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/75">
              {description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
                )}
              >
                Book a consultation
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
            <p className="mt-5 text-sm text-muted-foreground">
              {site.phone} &middot; {site.hours}
            </p>
          </div>
          <div className="relative hidden h-72 overflow-hidden rounded-2xl border border-white/60 shadow-xl md:block">
            <Image
              src="/images/cta.jpg"
              alt="Bright consultation room at WiseGuard Elder Law"
              fill
              sizes="(max-width: 768px) 0px, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
