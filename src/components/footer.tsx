import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Shield } from "lucide-react";
import { navLinks, services, site } from "@/lib/data";

const socials = [
  { icon: "fa-brands fa-facebook-f", label: "Facebook" },
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
  { icon: "fa-brands fa-x-twitter", label: "X (Twitter)" },
  { icon: "fa-brands fa-instagram", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-8 pt-24">
      <div className="glass mx-auto max-w-6xl rounded-3xl px-8 py-12 md:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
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
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
              Compassionate elder law consulting for families. Planning today
              for the care, dignity, and legacy your loved ones deserve.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="glass-strong flex h-11 w-11 items-center justify-center rounded-full text-primary transition hover:text-accent"
                >
                  <i className={s.icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-primary">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-foreground/70 transition hover:text-primary"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-primary">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-foreground/70 transition hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-primary">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground/70">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.phoneHref} className="transition hover:text-primary">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="transition hover:text-primary">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/60 pt-6 text-sm text-muted-foreground md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights
            reserved.
          </p>
          <p className="max-w-md text-center md:text-right">
            Attorney advertising. Prior results do not guarantee a similar
            outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
