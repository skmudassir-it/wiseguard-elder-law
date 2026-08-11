import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Toaster } from "sonner";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { site } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "WiseGuard Elder Law — Elder Law Consulting",
    template: "%s | WiseGuard Elder Law",
  },
  description:
    "Compassionate elder law consulting: estate planning for seniors, Medicaid planning, guardianship, wills & trusts, long-term care, elder fraud protection, and veterans benefits planning.",
  keywords: [
    "elder law",
    "estate planning for seniors",
    "medicaid planning",
    "guardianship",
    "wills and trusts",
    "long-term care planning",
    "elder fraud protection",
    "veterans benefits planning",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "WiseGuard Elder Law — Elder Law Consulting",
    description:
      "Compassionate elder law consulting: estate planning, Medicaid planning, guardianship, wills & trusts, long-term care, elder fraud protection, and veterans benefits.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "WiseGuard Elder Law — compassionate elder law consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WiseGuard Elder Law — Elder Law Consulting",
    description:
      "Compassionate elder law consulting for families. Estate planning, Medicaid, guardianship, and more.",
    images: ["/images/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="blob animate-blob left-[-10%] top-[-12%] h-[42rem] w-[42rem] bg-gradient-to-br from-sky-200/80 via-blue-100/60 to-transparent" />
          <div
            className="blob animate-blob right-[-15%] top-[18%] h-[36rem] w-[36rem] bg-gradient-to-bl from-amber-200/70 via-amber-100/40 to-transparent"
            style={{ animationDelay: "-5s" }}
          />
          <div
            className="blob animate-blob bottom-[-18%] left-[12%] h-[40rem] w-[40rem] bg-gradient-to-tr from-blue-200/60 via-sky-100/40 to-transparent"
            style={{ animationDelay: "-9s" }}
          />
        </div>
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
