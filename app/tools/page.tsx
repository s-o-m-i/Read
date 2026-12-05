import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { Container, SectionHeader } from "@/components/home/ui";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";

const title = "Islamic Tools: Tasbih Counter, Zakat Calculator & More";
const description = "Free Islamic tools — the online tasbih counter, a zakat calculator with live gold and silver prices, and more tools for daily worship.";
const canonical = "https://tasbihhub.com/tools";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "Tasbih Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: canonical,
  isPartOf: { "@type": "WebSite", name: "Tasbih Hub", url: SITE_URL },
};

const tools: { href?: string; title: string; description: string; cta?: string }[] = [
  {
    href: "/",
    title: "Tasbih Counter",
    description: "Count your daily dhikr online — SubhanAllah, Alhamdulillah, Allahu Akbar, Istighfar and Salawat, with targets and streaks.",
    cta: "Open the counter",
  },
  {
    href: "/zakat-calculator",
    title: "Zakat Calculator",
    description: "Work out your zakat in 2 minutes — cash, gold, silver and savings, with live prices and the nisab explained.",
    cta: "Calculate your zakat",
  },
  {
    href: "/qibla-finder",
    title: "Qibla Finder",
    description: "Find the Qibla direction from your location.",
    cta: "Find your Qibla",
  },
  {
    href: "/ramadan-2027",
    title: "Ramadan 2027",
    description: "Countdown to Ramadan 2027 with Suhoor and Iftar times for your city.",
    cta: "See the countdown",
  },
  {
    href: "/quran-khatm-planner",
    title: "Quran Khatm Planner",
    description: "Plan your khatm with a day-by-day schedule, and tick each day off as you read.",
    cta: "Plan your khatm",
  },
  {
    href: "/prayer-times",
    title: "Prayer Times",
    description: "Accurate prayer times for your city, with a countdown to the next prayer.",
    cta: "See today's times",
  },
  {
    href: "/prayer-tracker",
    title: "Prayer Tracker",
    description: "Track your five daily prayers and build a streak.",
    cta: "Open the tracker",
  },
  {
    href: "/my-progress",
    title: "My Progress",
    description: "Your prayers, dhikr and Quran in one place.",
    cta: "See your progress",
  },
  {
    href: "/hijri-date-converter",
    title: "Hijri Date Converter",
    description: "Convert between Gregorian and Hijri dates.",
    cta: "Convert a date",
  },
  {
    href: "/how-to-pray",
    title: "How to Pray",
    description: "Learn how to pray Salah step by step.",
    cta: "Open the guide",
  },
];

const cardClass =
  "group relative flex h-full flex-col rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 shadow-[0_1px_0_rgba(11,37,69,0.04)] transition-[transform,box-shadow,border-color] duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[var(--gold)] hover:border-[var(--gold-soft)] hover:shadow-[0_24px_50px_-28px_rgba(11,37,69,0.45)] motion-safe:hover:-translate-y-1";

export default function ToolsPage() {
  return (
    <div id="top">
      <JsonLd data={pageSchema} />

      <section aria-labelledby="tools-hero-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_20%,rgba(201,169,97,0.18),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(11,37,69,0.07),transparent_70%)]" />
        <div aria-hidden className="geo-pattern-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Container className="relative py-6 sm:py-8 lg:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools" }]} />
          <header className="mt-5 space-y-4">
            <h1 id="tools-hero-title" className="font-display text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[2.6rem] xl:text-[3.1rem]">
              {"Islamic Tools"}
            </h1>
            <p className="max-w-3xl leading-[1.7]">
              {"Free tools for daily worship — count your dhikr, work out your zakat, and find the Qibla. No account, no downloads."}
            </p>
          </header>
        </Container>
      </section>

      <section id="explore-tools" aria-labelledby="explore-tools-title" className="scroll-mt-20 pb-12 sm:pb-16">
        <Container>
          <SectionHeader id="explore-tools-title" title="Explore the Tools" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {tools.map((tool, index) => (
              <li key={tool.title}>
                <article className={cardClass}>
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--navy)] font-display text-sm text-[#e3c77f]">
                      {index + 1}
                    </span>
                    {tool.href ? (
                      <ArrowUpRight aria-hidden size={18} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold)]" />
                    ) : (
                      <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug text-[var(--ink)]">{tool.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6">{tool.description}</p>
                  {tool.href ? (
                    <p className="mt-5">
                      <Link
                        href={tool.href}
                        className="text-sm font-semibold text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4 focus-visible:outline-none after:absolute after:inset-0 after:rounded-[1.75rem]"
                      >
                        {tool.cta}
                      </Link>
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
