import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";
import Ramadan2027Tool from "./Ramadan2027Tool";

const title = "Ramadan 2027: Countdown, Dates, Suhoor & Iftar Times";
const description =
  "Ramadan 2027 starts Monday, 8 February (expected) — countdown to the first fast, start and end dates, and Suhoor and Iftar times for your city.";
const canonical = "https://tasbihhub.com/ramadan-2027";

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
    question: "1. When does Ramadan 2027 start?",
    answer: `Monday, 8 February 2027 (expected). Tuesday, 9 February is possible if the moon is not sighted. The final date is decided by the moon sighting.`,
  },
  {
    question: "2. When does Ramadan 2027 end?",
    answer: `The last fast is expected Tuesday, 9 March 2027, and Eid al-Fitr is expected Wednesday, 10 March 2027.`,
  },
  {
    question: "3. How long is Ramadan 2027?",
    answer: `29 or 30 days. The month is 29 or 30 days depending on the moon sighting — nobody knows which until the moon is sighted.`,
  },
  {
    question: "4. When is Laylatul Qadr 2027?",
    answer: `On one of the odd nights of the last ten nights: expected evenings of 27 February, 1, 3, 5 and 7 March. The 27th night is considered the most likely.`,
  },
  {
    question: "5. What time is Suhoor / Iftar?",
    answer: `It depends on your city. Use the tool above: pick your city and it shows today's Suhoor end and Iftar time. Suhoor ends at Fajr (true dawn); Iftar is at Maghrib (sunset).`,
  },
  {
    question: "6. What is Imsak?",
    answer: `Imsak is printed 10–15 minutes before Fajr as a safety margin. It is NOT the start of the fast — the fast starts at Fajr (true dawn).`,
  },
  {
    question: `7. Why are the dates "expected"?`,
    answer: `Ramadan begins with the sighting of the new moon. The dates here are the astronomical expectation; the official announcement may move them by a day, and dates can differ between countries.`,
  },
  {
    question: "8. When is Eid al-Fitr 2027?",
    answer: `Wednesday, 10 March 2027 (expected).`,
  },
  {
    question: "9. Do Suhoor and Iftar times change every day?",
    answer: `Yes, by a minute or two each day as the days lengthen or shorten. The timetable above shows the whole month.`,
  },
  {
    question: "10. How do I use the timetable?",
    answer: `Pick your city (or let the tool detect your location), choose your calculation method if your mosque uses a different one, and the table shows every day of Ramadan for your city.`,
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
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

/** Inline renderer: **bold** and [link](/href). */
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
          return <TextLink key={index} href={link[2]}>{link[1]}</TextLink>;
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

export default function Ramadan2027Page() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Ramadan 2027" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Ramadan 2027: Countdown, Dates, Suhoor & Iftar Times"}</h1>
        <P t={`**Ramadan 2027 is expected to start on Monday, 8 February 2027.** See the live countdown, then pick your city for today's Suhoor and Iftar times and the full 30-day timetable.`} />
      </header>

      <section id="the-tool" aria-label="Ramadan 2027 countdown and Suhoor and Iftar times" className="scroll-mt-24">
        <Ramadan2027Tool />
      </section>

      <Section id="ramadan-2027-dates" title="Ramadan 2027 dates in plain words">
        <Ul
          items={[
            `**First fast:** Monday, 8 February 2027 (expected). If the moon is not sighted, it moves to Tuesday, 9 February — the moon sighting decides.`,
            `**Last fast:** about Tuesday, 9 March 2027 (expected) — again subject to the moon sighting.`,
            `**Eid al-Fitr:** Wednesday, 10 March 2027 (expected) — subject to the moon sighting.`,
            `**Length:** 29 or 30 days. Nobody knows which until the moon is sighted.`,
          ]}
        />
        <P t={`These are the expected dates, not final ones. The final dates rest with the moon sighting — in Pakistan the Central Ruet-e-Hilal Committee announces it — and they can differ by a day between countries.`} />
      </Section>

      <Section id="laylatul-qadr-2027" title="Laylatul Qadr 2027: the odd nights">
        <P t={`Laylatul Qadr is sought in the odd nights of the last ten nights of Ramadan. If Ramadan starts on Monday, 8 February (expected), the odd nights fall on these evenings:`} />
        <Ul
          items={[
            `**21st night:** Saturday, 27 February (evening) — expected`,
            `**23rd night:** Monday, 1 March (evening) — expected`,
            `**25th night:** Wednesday, 3 March (evening) — expected`,
            `**27th night:** Friday, 5 March (evening) — expected`,
            `**29th night:** Sunday, 7 March (evening) — expected`,
          ]}
        />
        <P t={`The 27th night is considered the most likely (IslamQA 3452). If Ramadan starts a day later, every night shifts by a day. For what to say on these nights, see the [Dua for Laylatul Qadr](/duas/dua-for-laylatul-qadr).`} />
      </Section>

      <Section id="how-the-fast-works" title="How the fast works">
        <Ul
          items={[
            `**Suhoor:** eat the pre-dawn meal before Fajr — it ends at Fajr (true dawn), not at Imsak.`,
            `**The fast:** from Fajr until Maghrib — no food, drink or intimacy.`,
            `**Iftar:** break the fast at Maghrib, at sunset. See the [Dua for Iftar](/duas/dua-for-iftar) and the [Dua for Suhoor](/duas/dua-for-suhoor).`,
          ]}
        />
      </Section>

      <Section id="more-for-ramadan" title="More for Ramadan">
        <Ul
          items={[
            `[Dua for Ramadan](/duas/dua-for-ramadan)`,
            `[Dua for Iftar](/duas/dua-for-iftar)`,
            `[Dua for Suhoor](/duas/dua-for-suhoor)`,
            `[Dua for Laylatul Qadr](/duas/dua-for-laylatul-qadr)`,
            `[Zakat calculator](/zakat-calculator) — Zakat is often paid in Ramadan`,
            `[Qibla finder](/qibla-finder)`,
            `[All duas](/duas) and [all tools](/tools)`,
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

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
    </PageShell>
  );
}
