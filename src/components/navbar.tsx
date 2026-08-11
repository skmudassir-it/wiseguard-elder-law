"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Shield, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, site } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 24,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        const next = window.scrollY > 24;
        return next === prev ? prev : next;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-300",
          scrolled ? "glass-strong shadow-lg shadow-primary/5" : "glass",
        )}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full"
          aria-label={`${site.name} home`}
        >
          <span className="bg-gradient-brand flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md">
            <Shield className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-primary">
              WiseGuard
            </span>
            <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-accent">
              Elder Law
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition hover:bg-white/70 hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "sm" }),
              "bg-gradient-brand hidden border-0 shadow-md shadow-primary/20 sm:inline-flex",
            )}
          >
            Free Consultation
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="glass-strong inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
              aria-label="Open menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </SheetTrigger>
            <SheetContent
              side="right"
              className="glass-strong w-80 border-l border-white/60 p-6"
            >
              <SheetHeader className="mb-4">
                <SheetTitle className="font-display text-xl text-primary">
                  WiseGuard Elder Law
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-foreground/85 transition hover:bg-white/70 hover:text-primary"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ className: "mt-6 w-full" }),
                  "bg-gradient-brand border-0",
                )}
              >
                Free Consultation
              </Link>
              <div className="mt-6 space-y-1 text-sm text-muted-foreground">
                <p>{site.phone}</p>
                <p>{site.email}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
