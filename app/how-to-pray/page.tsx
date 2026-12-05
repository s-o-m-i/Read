import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { PrintPdfButton } from "./PrintPdfButton";
import SalahGuide from "./SalahGuide";

const title = "How to Pray in Islam: Step-by-Step Salah Guide";
const description =
  "Learn how to pray Salah step by step — wudu, the rak'ahs, what to say in Arabic with transliteration and meaning, for every prayer.";
const canonical = "https://tasbihhub.com/how-to-pray";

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
    question: "Do I need wudu before prayer?",
    answer: "Yes. Prayer is not valid without wudu (Quran 5:6). The tool walks you through wudu first, step by step.",
  },
  {
    question: "What if I don't know Arabic?",
    answer:
      "You can learn with the transliteration on this page while you memorise the Arabic. The Prophet ﷺ taught a man who could not memorise any Quran to say: \"SubhanAllah, wal-hamdulillah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah\" (Sunan Abi Dawud) — start there and keep learning.",
  },
  {
    question: "Can I read the transliteration during prayer?",
    answer:
      "While you are learning, keep a printed card or phone screen in front of you. The aim is to memorise the Arabic as soon as you can.",
  },
  {
    question: "What if I forget a step in the middle?",
    answer:
      "Keep going — a missed Sunnah does not break the prayer. If you are unsure about something, ask your local imam or teacher.",
  },
  {
    question: "How many rak'ahs is each prayer?",
    answer:
      "Fajr 2, Dhuhr 4, Asr 4, Maghrib 3, Isha 4 (obligatory). The Sunnah rak'ahs around them are in the table below the tool.",
  },
  {
    question: "What is the difference between Fard and Sunnah?",
    answer:
      "Fard is obligatory — the prayer is not complete without it. Sunnah is the extra prayer the Prophet ﷺ prayed regularly — highly rewarded, but not obligatory.",
  },
  {
    question: "Do women pray the same way?",
    answer:
      "Yes, the words and the steps are the same. The positions differ slightly in some schools — follow your teacher for the details.",
  },
  {
    question: "What if I miss a prayer?",
    answer:
      "Pray it as soon as you remember. The [Prayer Tracker](/prayer-tracker) helps you see the pattern and stop missing the same prayer.",
  },
  {
    question: "Do I have to pray in a mosque?",
    answer:
      "No, but praying in congregation is much more rewarded. Men are encouraged to pray the obligatory prayers in the mosque; women may pray at home or in the mosque.",
  },
  {
    question: "What is Witr?",
    answer:
      "The odd-numbered night prayer (usually 3 rak'ahs) prayed after Isha, with the Qunoot dua in the last rak'ah. It is wajib in the Hanafi school and a confirmed Sunnah in the other schools.",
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

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 text-left font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-2.5 align-top";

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

export default function HowToPrayPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "How to Pray" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"How to Pray in Islam: Step-by-Step Salah Guide"}</h1>
        <P
          t={`**Pick a prayer, walk through wudu, then each rak'ah step by step** — what to do, and what to say in Arabic with transliteration and meaning. No audio in this version: the transliteration carries the pronunciation.`}
        />
      </header>

      <section id="the-tool" aria-label="Interactive Salah guide" className="scroll-mt-24">
        <SalahGuide />
      </section>

      <Section id="before-you-pray" title="Before you pray">
        <Ul
          items={[
            `Wudu (the tool walks you through it first).`,
            `Clean clothes covering the awrah.`,
            `A clean place.`,
            `Facing the Qibla — use the [Qibla Finder](/qibla-finder).`,
            `The prayer time has entered — check [Prayer Times](/prayer-times).`,
          ]}
        />
      </Section>

      <Section id="sunnah-rakahs" title="Sunnah rak'ahs around the five prayers">
        <P t={`Fard is the obligatory prayer. Sunnah is the extra prayer the Prophet ﷺ prayed regularly. This table is the usual daily pattern.`} />
        <div className="overflow-x-auto rounded-2xl border border-[var(--line)]">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className={th}>
                  {"Prayer"}
                </th>
                <th scope="col" className={th}>
                  {"Sunnah before"}
                </th>
                <th scope="col" className={th}>
                  {"Fard"}
                </th>
                <th scope="col" className={th}>
                  {"After"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>{"Fajr"}</td>
                <td className={td}>{"2 Sunnah"}</td>
                <td className={td}>{"2 Fard"}</td>
                <td className={td}>{"—"}</td>
              </tr>
              <tr>
                <td className={td}>{"Dhuhr"}</td>
                <td className={td}>{"4 Sunnah"}</td>
                <td className={td}>{"4 Fard"}</td>
                <td className={td}>{"2 Sunnah"}</td>
              </tr>
              <tr>
                <td className={td}>{"Asr"}</td>
                <td className={td}>{"4 Sunnah (not emphasised)"}</td>
                <td className={td}>{"4 Fard"}</td>
                <td className={td}>{"—"}</td>
              </tr>
              <tr>
                <td className={td}>{"Maghrib"}</td>
                <td className={td}>{"—"}</td>
                <td className={td}>{"3 Fard"}</td>
                <td className={td}>{"2 Sunnah"}</td>
              </tr>
              <tr>
                <td className={td}>{"Isha"}</td>
                <td className={td}>{"—"}</td>
                <td className={td}>{"4 Fard"}</td>
                <td className={td}>{"2 Sunnah + 3 Witr"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="differences" title="Where scholars differ">
        <P t={`Scholars differ on some details — where to place the hands in standing, whether to say Ameen aloud, and whether to raise the hands before ruku. This guide follows the most common practice. Follow your local mosque and your teacher for the details.`} />
      </Section>

      <Section id="why-prayer-matters" title="Why prayer matters">
        <Ul
          items={[
            `"Pray as you have seen me praying." (Sahih al-Bukhari 631.)`,
            `"Indeed, prayer has been decreed upon the believers a decree of specified times." (Quran 4:103.)`,
            `"Prayer at its proper time" is the deed Allah loves most (Sahih al-Bukhari 527; Sahih Muslim 85).`,
            `"The most beloved of deeds to Allah are the most constant, even if they are few." (Sahih Muslim 783.)`,
          ]}
        />
      </Section>

      <Section id="if-you-make-a-mistake" title="What if I make a mistake?">
        <P t={`If you forget a step, keep going — a missed Sunnah does not break the prayer; if you are unsure, ask your local imam or teacher.`} />
      </Section>

      <Section id="more-for-salah" title="More for salah">
        <Ul
          items={[
            `[Prayer Times](/prayer-times) (when to pray)`,
            `[Prayer Tracker](/prayer-tracker) (track your prayers)`,
            `[Qibla Finder](/qibla-finder) (which way to face)`,
            `[Dua Qunoot](/duas/dua-qunoot) (the Witr dua)`,
            `[Dua after Salah](/duas/dua-after-salah) (what to say after prayer)`,
            `[Morning Adhkar](/adhkar/morning-adhkar)`,
            `[Evening Adhkar](/adhkar/evening-adhkar)`,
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

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
    </PageShell>
  );
}
