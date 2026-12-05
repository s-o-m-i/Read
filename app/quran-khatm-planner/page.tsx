import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import KhatmPlanner from "./KhatmPlanner";

const title = "Quran Khatm Planner: Finish the Quran in 30 Days";
const description =
  "Plan your Quran khatm: pick your days, get a day-by-day schedule with juz, pages and the prayer split — and tick each day off as you read.";
const canonical = "https://tasbihhub.com/quran-khatm-planner";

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
    question: "1. How many days does it take to finish the Quran?",
    answer: `At one juz a day, 30 days. At 21 pages a day, 29 days. At 2 juz a day, 15 days. Pick your pace in the planner above.`,
  },
  {
    question: "2. How many pages do I need to read a day to finish in Ramadan?",
    answer: `20 pages a day for a 30-day month (one juz), or 21 pages a day to be safe if the month is 29 days. 20 pages is 4 pages after each of the five prayers.`,
  },
  {
    question: "3. What if Ramadan is 29 days?",
    answer: `Use the 29-day safe plan: 21 pages a day finishes on day 29 whether the month is 29 or 30 days. A plain 1-juz-a-day plan leaves one juz unread in a 29-day month.`,
  },
  {
    question: "4. What is a juz?",
    answer: `One of the 30 roughly equal parts the Quran is divided into for reading — about 20 pages each in the 604-page Madinah mushaf. In South Asia a juz is called a para (or sipara).`,
  },
  {
    question: "5. How many pages is one juz?",
    answer: `About 20 pages. Juz 1 is 21 pages (1–21) and Juz 30 is 23 pages (582–604); the rest are 20 or 21. The exact page ranges are in the table above.`,
  },
  {
    question: "6. What if I miss a day?",
    answer: `Spread the missed pages: add a few pages to each of the next days' sittings. The planner shows "X pages left, Y days left — Z pages a day to catch up" so you can see the new pace at a glance.`,
  },
  {
    question: "7. Can I finish the Quran in 15 days?",
    answer: `Yes: 2 juz a day, about 40 pages — 8 pages after each prayer. The planner has a 15-day preset.`,
  },
  {
    question: "8. Do I have to start at Al-Fatiha?",
    answer: `For a khatm, yes — a completion means reading from Al-Fatiha (1:1) to An-Nas (114:6). The planner always starts at the beginning.`,
  },
  {
    question: "9. Is there a dua for completing the Quran?",
    answer: `No specific dua for the completion is authentically reported from the Prophet ﷺ. Make any dua of your own when you finish.`,
  },
  {
    question: "10. Is finishing the Quran in Ramadan required?",
    answer: `No — it is recommended, not required. What the month asks is more Quran than usual. Read what you can, steadily.`,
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

/** Inline renderer: **bold**, *italic* and [link](/href). */
function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={index}>{part.slice(1, -1)}</em>;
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
    <section id={id} className="scroll-mt-24 space-y-4 print:hidden">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function QuranKhatmPlannerPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Quran Khatm Planner" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm print:hidden">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Quran Khatm Planner: Finish the Quran in 30 Days"}</h1>
        <P t={`**Pick your start date and how many days you want — get a day-by-day Quran schedule, then tick each day off as you read.** Your plan is saved in your browser, with no account.`} />
      </header>

      <section id="the-planner" aria-label="Quran khatm planner" className="scroll-mt-24">
        <KhatmPlanner />
      </section>

      <Section id="what-is-a-khatm" title="What is a khatm?">
        <P t={`A khatm is a complete reading of the Quran, from Al-Fatiha to An-Nas. The Quran is divided into 30 juz (parts) of roughly equal length — about 20 pages each in the 604-page Madinah mushaf — so one juz a day finishes it in a month. The juz divisions were added by scholars and scribes as reading aids; they are not from the revelation itself, and a juz often starts in the middle of a surah.`} />
        <Ul
          items={[
            `**30** juz`,
            `**604** pages (Madinah mushaf)`,
            `**114** surahs`,
            `**6,236** ayat`,
          ]}
        />
      </Section>

      <Section id="the-29-day-problem" title="If Ramadan is 29 days">
        <P t={`A 30-day plan at one juz a day fails if Ramadan turns out to be 29 days — you end one juz short. The safe plan is **21 pages a day**: it finishes on day 29 whether the month is 29 or 30 days (day 29 is 16 pages; day 30 is spare). Use the "Ramadan 2027 — 29-day safe plan" button above.`} />
        <P t={`The Quran was sent down in Ramadan — "The month of Ramadan is the one in which the Quran was sent down as guidance for people" (Quran 2:185). Finishing the Quran in the month is recommended, not required. Ramadan dates are expected, not final: the moon sighting decides — see [Ramadan 2027](/ramadan-2027) for the countdown and Suhoor and Iftar times.`} />
      </Section>

      <Section id="the-prayer-split" title="The prayer-split method">
        <P t={`20 pages a day is 4 pages after each of the five prayers — the pattern most readers use, because each prayer reminds you to read and a missed sitting is only a few pages to make up. The planner shows each day's pages split across Fajr, Dhuhr, Asr, Maghrib and Isha.`} />
      </Section>

      <Section id="the-reward" title="The reward of reading the Quran">
        <Ul
          items={[
            `"Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions." (Sahih Muslim 804, Abu Umamah al-Bahili.)`,
            `"Fasting and the Quran will intercede for a person on the Day of Resurrection." (Ahmad 6589, sahih per al-Albani in Sahih al-Jami' 7329.)`,
          ]}
        />
      </Section>

      <Section id="no-specific-dua-for-completion" title="No specific dua for completing the Quran">
        <P t={`There is no specific dua for the completion (khatm) authentically reported from the Prophet ﷺ — say any dua of your own, or the duas you already know.`} />
      </Section>

      <Section id="more-for-ramadan" title="More for Ramadan">
        <Ul
          items={[
            `[Ramadan 2027](/ramadan-2027) — countdown and Suhoor and Iftar times`,
            `[Dua for Ramadan](/duas/dua-for-ramadan)`,
            `[What to read in Ramadan](/blog/what-to-read-in-ramadan) — the reading-plans guide`,
            `[Dua for Iftar](/duas/dua-for-iftar)`,
            `[Dua for Suhoor](/duas/dua-for-suhoor)`,
            `[Dua for Laylatul Qadr](/duas/dua-for-laylatul-qadr)`,
            `[All duas](/duas) and [all tools](/tools)`,
          ]}
        />
      </Section>

      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4 print:hidden">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-4">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <P t={item.answer} />
          </div>
        ))}
      </section>

      <p className="text-sm print:hidden">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
    </PageShell>
  );
}
