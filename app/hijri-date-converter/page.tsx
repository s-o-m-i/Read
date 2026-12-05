import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import HijriConverter from "./HijriConverter";

const title = "Hijri Date Converter: Gregorian to Hijri & Back";
const description =
  "Convert any date between Gregorian and Hijri — see today's Islamic date, and the full 2027 Islamic calendar with Ramadan, Eid and Hajj dates.";
const canonical = "https://tasbihhub.com/hijri-date-converter";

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
    question: "What is today's Hijri date?",
    answer:
      "The hero line at the top of this page shows it (from the Aladhan API). Today it is 25 Jumada al-Akhirah 1448 (Saturday, 5 December 2026).",
  },
  {
    question: "How do I convert a Gregorian date to Hijri?",
    answer: "Pick the Gregorian date in the converter — the Hijri date appears at once, with the weekday and the month length.",
  },
  {
    question: "How do I convert a Hijri date to Gregorian?",
    answer: "Enter the Hijri day, month and year — the Gregorian date appears at once.",
  },
  {
    question: "Why does the Hijri date differ by a day between sites?",
    answer:
      "The Hijri month begins with the moon sighting, and the moon is not seen everywhere on the same night. Calculated calendars (Umm al-Qura) and local sighting can differ by a day.",
  },
  {
    question: "What calendar does this converter use?",
    answer:
      "Umm al-Qura, the calculated calendar of Saudi Arabia (also built into modern browsers). Local moon sighting can move a date by a day.",
  },
  {
    question: "When does the Hijri day start?",
    answer:
      "After Maghrib (sunset) the next Hijri date has begun — which is why the first Tarawih prayer is on the evening before 1 Ramadan.",
  },
  {
    question: "How many days are in a Hijri year?",
    answer: "354 or 355 days (12 lunar months of 29 or 30 days). 1448 AH is 355 days (16 June 2026 – 5 June 2027).",
  },
  {
    question: "Why does Ramadan move each year?",
    answer:
      "The Hijri year is about 11 days shorter than the Gregorian year, so Ramadan comes about 11 days earlier each Gregorian year.",
  },
  {
    question: "What are the sacred months?",
    answer: "Dhul-Qa'dah, Dhul-Hijjah, Muharram and Rajab (Quran 9:36).",
  },
  {
    question: "Is the Hijri date the same everywhere in the world?",
    answer:
      "No. Countries that follow local moon sighting can start a month a day apart from countries that follow the calculated Umm al-Qura calendar. For Pakistan, the Central Ruet-e-Hilal Committee announces the final dates.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: canonical,
  author: { "@type": "Organization", name: "Tasbih Hub", url: SITE_URL },
  publisher: { "@type": "Organization", name: "Tasbih Hub", url: SITE_URL },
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

function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return (
            <TextLink key={index} href={link[2]}>
              {link[1]}
            </TextLink>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function P({ t }: { t: string }) {
  return (
    <p>
      <Rich text={t} />
    </p>
  );
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title: heading, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function HijriDateConverterPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Hijri Date Converter" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Hijri Date Converter: Gregorian to Hijri & Back"}</h1>
        <P t={`**Convert any date between Gregorian and Hijri** — see today's Islamic date, and the 2027 calendar with Ramadan, Eid and Hajj dates. One calendar, named honestly: Umm al-Qura.`} />
      </header>

      <section id="the-tool" aria-label="Hijri date converter" className="scroll-mt-24">
        <HijriConverter />
      </section>

      <Section id="what-is-the-hijri-calendar" title="What is the Hijri calendar">
        <P
          t={`The Hijri calendar is a lunar calendar of 12 months and 354 or 355 days, counting from the Prophet's ﷺ migration (Hijra) to Madinah. "Indeed, the number of months with Allah is twelve months in the Book of Allah, from the day He created the heavens and the earth; of these, four are sacred." (Quran 9:36.) The four sacred months: Dhul-Qa'dah, Dhul-Hijjah, Muharram and Rajab.`}
        />
      </Section>

      <Section id="why-dates-differ" title="Why the Hijri date can differ by a day">
        <P t={`The Hijri month begins with the sighting of the new moon, and the moon is not seen everywhere on the same night. Calculated calendars (Umm al-Qura) and local sighting can differ by a day — that is normal, not an error.`} />
      </Section>

      <Section id="when-the-hijri-day-starts" title="When the Hijri day starts">
        <P t={`After Maghrib (sunset) the next Hijri date has begun — which is why the first Tarawih prayer is on the evening before 1 Ramadan.`} />
      </Section>

      <Section id="why-ramadan-moves" title="Why Ramadan moves each year">
        <P t={`The Hijri year is about 11 days shorter than the Gregorian year, so Ramadan comes about 11 days earlier each Gregorian year.`} />
      </Section>

      <Section id="links" title="Links">
        <Ul
          items={[
            `[Ramadan 2027](/ramadan-2027) (countdown + Suhoor/Iftar times)`,
            `[Prayer Times](/prayer-times)`,
            `[My Progress](/my-progress)`,
            `[Prayer Tracker](/prayer-tracker)`,
            `[all duas](/duas)`,
            `[all tools](/tools)`,
          ]}
        />
      </Section>

      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-4">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <P t={item.answer} />
          </div>
        ))}
      </section>

      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
    </PageShell>
  );
}
