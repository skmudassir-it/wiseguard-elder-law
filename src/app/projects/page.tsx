import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand, PageHero } from "@/components/blocks";
import { FadeIn } from "@/components/motion";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real outcomes from WiseGuard Elder Law: estate transitions, Medicaid approvals, and fraud recoveries — with the numbers to prove it.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client case studies"
        title="Real families. Real outcomes."
        description="Names changed, results real. Each matter below shows how planning — and sometimes emergency action — changed a family's future."
        image="/images/project-1.jpg"
        imageAlt="Senior couple signing documents with their attorney"
      >
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
          )}
        >
          Start your story
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl space-y-8 px-4 pb-20">
        {projects.map((p, i) => (
          <FadeIn key={p.slug} delay={i * 0.08}>
            <article className="glass glass-hover grid overflow-hidden rounded-3xl lg:grid-cols-5">
              <div className="relative h-64 lg:col-span-2 lg:h-auto">
                <Image
                  src={`/images/${p.image}`}
                  alt={p.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 lg:col-span-3 lg:p-10">
                <span className="glass-strong inline-block rounded-full px-3 py-1 text-xs font-semibold text-primary">
                  {p.category}
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-primary">
                  {p.title}
                </h2>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold uppercase tracking-wide text-accent">
                      The challenge
                    </dt>
                    <dd className="mt-1 text-foreground/75">{p.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-wide text-accent">
                      Our approach
                    </dt>
                    <dd className="mt-1 text-foreground/75">{p.approach}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-wide text-accent">
                      The result
                    </dt>
                    <dd className="mt-1 text-foreground/75">{p.result}</dd>
                  </div>
                </dl>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/60 pt-5">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-2xl font-semibold text-accent">
                        {s.value}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </section>

      <div className="pb-4">
        <CtaBand
          title="Your family's story could be next"
          description="Every case study above started with a single phone call. Make yours today — free and confidential."
        />
      </div>
    </>
  );
}
