import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { GUIDES } from "@/lib/content/guides";
import { SITE_URL } from "@/lib/i18n/locales";

const title = "Islamic Guides: Five Pillars, Dhikr, Ramadan & More";
const description =
  "Islamic guides explained simply — the Five Pillars of Islam, daily dhikr habits, Ramadan remembrance and Laylatul Qadr, with Quran verses and hadith.";
const canonical = "https://tasbihhub.com/guides";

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
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "What are the Islamic guides on this page?",
    answer:
      "Longer reading on the foundations of Islam and the daily habits of remembrance — the Five Pillars, daily dhikr, Ramadan and Laylatul Qadr — each explained simply with Quran verses and hadith numbers.",
  },
  {
    question: "Where should a beginner start?",
    answer:
      "Start with the Five Pillars of Islam — Shahada, Salah, Zakat, Sawm and Hajj. Then pick one daily habit, like the daily dhikr routine, and build from there.",
  },
  {
    question: "What are the Five Pillars of Islam?",
    answer:
      "Shahada (the testimony of faith), Salah (the five daily prayers), Zakat (giving 2.5% of savings), Sawm (fasting in Ramadan) and Hajj (the pilgrimage to Makkah once in a lifetime, if able). The full guide is on this page.",
  },
  {
    question: "How do I build a daily dhikr habit?",
    answer:
      "Pick one small time in your day, start with a few minutes of SubhanAllah, Alhamdulillah and Allahu Akbar, and keep it going every day — the guide on this page gives you a small, finishable plan.",
  },
  {
    question: "What is Laylatul Qadr?",
    answer:
      "The Night of Decree, better than a thousand months (Quran 97:3), in the last ten nights of Ramadan — the guide on this page explains the night, the dua, and what to do in it.",
  },
  {
    question: "Are these guides free?",
    answer: "Yes. Every guide on TasbihHub is free to read, with no account and no sign-up.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: canonical,
  isPartOf: { "@type": "WebSite", name: "Tasbih Hub", url: SITE_URL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const featured = [
  ["/guides/five-pillars-of-islam", "Five Pillars of Islam", "The five acts every Muslim builds their faith on — Shahada, Salah, Zakat, Sawm and Hajj."],
] as const;

const existing = [
  ["/dhikr-in-islam", "Dhikr in Islam", "Meaning, types, and a daily practice outline."],
  ["/ramadan-dhikr-guide", "Ramadan dhikr", "What to recite through the month."],
  ["/laylatul-qadr-dua-dhikr", "Laylatul Qadr", "Duas and dhikr for the last ten nights."],
  ["/morning-adhkar", "Morning adhkar", "A pillar page with a routine."],
  ["/dhikr-after-salah", "After salah", "The post-prayer count, with sources."],
];

export default function GuidesPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Guides" }]}>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />
      <h1 className="font-display text-4xl sm:text-5xl">{"Islamic Guides"}</h1>
      <p>
        {
          "Longer Islamic guides, explained simply — the foundations of the faith and the habits that keep it alive through a busy day. Every guide gives you the Quran verses and the hadith numbers, so you can check everything for yourself."
        }
      </p>
      <p>
        {"Start with the "}
        <TextLink href="/guides/five-pillars-of-islam">{"Five Pillars of Islam"}</TextLink>
        {" — Shahada, Salah, Zakat, Sawm and Hajj — then pick one habit to build: a "}
        <TextLink href="/guides/daily-dhikr-habit">{"daily dhikr routine"}</TextLink>
        {" that survives a crowded day. When Ramadan comes, the Ramadan and Laylatul Qadr guides walk you through the month night by night."}
      </p>
      <ul className="space-y-3">
        {featured.map(([href, cardTitle, copy]) => (
          <li key={href}>
            <Link href={href} className="block rounded-2xl border border-[var(--line)] p-4">
              <h2 className="text-xl font-semibold">{cardTitle}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{copy}</p>
            </Link>
          </li>
        ))}
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className="block rounded-2xl border border-[var(--line)] p-4">
              <h2 className="text-xl font-semibold">{guide.title}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{guide.description}</p>
            </Link>
          </li>
        ))}
        {existing.map(([href, cardTitle, copy]) => (
          <li key={href}>
            <Link href={href} className="block rounded-2xl border border-[var(--line)] p-4">
              <h2 className="text-xl font-semibold">{cardTitle}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{copy}</p>
            </Link>
          </li>
        ))}
      </ul>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-4">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
