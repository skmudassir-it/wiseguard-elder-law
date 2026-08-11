import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 pt-32 text-center">
      <FadeIn className="glass-strong w-full rounded-3xl p-10 md:p-14">
        <p className="text-gradient font-display text-7xl font-semibold md:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-primary">
          This page has retired its practice
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-foreground/70">
          The page you are looking for has moved, expired, or never existed.
          Let us get you back to firmer ground.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-gradient-brand border-0 shadow-lg shadow-primary/25",
            )}
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "glass border-white/70",
            )}
          >
            Contact us
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
