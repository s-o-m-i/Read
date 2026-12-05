import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import PrayerTracker from "./PrayerTracker";

const title = "Prayer Tracker: Track Your 5 Daily Prayers & Streak";
const description =
  "Track your five daily prayers, build a streak, and see your week at a glance — free, private, saved on your device.";
const canonical = "https://tasbihhub.com/prayer-tracker";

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
    question: "1. Is tracking your prayers allowed in Islam?",
    answer: `Yes. The tracker is a reminder and a record for yourself — it does not change the prayer or add anything to it. The intention is to pray on time and not miss any.`,
  },
  {
    question: "2. Does it count if I pray late?",
    answer: `Yes, a late prayer still counts as prayed (it is a make-up), but praying on time is better — the Prophet ﷺ said "prayer at its proper time" is the deed Allah loves most (Bukhari 527). The tracker labels late prayers "made up later" so you can see the pattern.`,
  },
  {
    question: "3. What if I miss a prayer?",
    answer: `Mark it missed and pray it as soon as you remember. One missed day does not end your habit — start again the next day.`,
  },
  {
    question: "4. What is a streak?",
    answer: `Consecutive days on which you prayed all five prayers. A day with fewer than five breaks the streak. Your best streak is the longest run you have ever had.`,
  },
  {
    question: "5. Is my data private?",
    answer: `Yes. Everything is saved in your browser on your device only. There is no account, no server and no sync — nothing leaves your device.`,
  },
  {
    question: "6. Can I use the tracker on another device?",
    answer: `Not in v1: your data lives on the device where you marked it. Sync across devices is a later feature.`,
  },
  {
    question: "7. What about Jumu'ah on Friday?",
    answer: `On Fridays the Dhuhr card becomes "Dhuhr / Jumu'ah" — Jumu'ah at the mosque replaces Dhuhr. Marking it counts as Dhuhr.`,
  },
  {
    question: "8. What if I miss Fajr?",
    answer: `Pray it as soon as you wake up, then mark it "made up later". Fajr is the hardest prayer for most people — the tracker shows you exactly how often it happens.`,
  },
  {
    question: "9. How do I build the habit?",
    answer: `Start with one prayer, add the next when the first sticks, tap the card right after you pray, and never miss twice.`,
  },
  {
    question: "10. Does the tracker send reminders?",
    answer: `Not in v1. It is a manual check-in — you open it and tap. Reminders are a later feature.`,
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

export default function PrayerTrackerPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Prayer Tracker" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Prayer Tracker: Track Your 5 Daily Prayers & Streak"}</h1>
        <P t={`**Tap each prayer as you pray it, build a streak, and see your week at a glance.** Your record stays on this device — no account.`} />
      </header>

      <section id="the-tracker" aria-label="Daily prayer tracker" className="scroll-mt-24">
        <PrayerTracker />
      </section>

      <Section id="why-track-your-prayers" title="Why track your prayers">
        <Ul
          items={[
            `"The first of a servant's deeds he will be brought to account for on the Day of Resurrection is his prayer. If it is sound, he has succeeded and prospered. If it is corrupt, he has failed and lost." (Jami' at-Tirmidhi 413; Sunan an-Nasa'i 465; sahih per al-Albani.)`,
            `"That is the example of the five prayers, by which Allah wipes away sins." (Sahih al-Bukhari 528; Sahih Muslim 667 — the river hadith.)`,
            `"The five prayers, and from one Jumu'ah to the next, are an expiation for what comes between them, as long as major sins are not committed." (Sahih Muslim 233.)`,
            `"Prayer at its proper time" is the deed Allah loves most (Sahih al-Bukhari 527; Sahih Muslim 85).`,
            `"The most beloved of deeds to Allah are the most constant, even if they are few." (Sahih Muslim 783; Sahih al-Bukhari 6464.)`,
          ]}
        />
      </Section>

      <Section id="how-to-build-the-habit" title="How to build the habit">
        <Ul
          items={[
            `Start with one prayer and add the next when the first sticks.`,
            `Tie the check-in to the prayer itself (tap the card right after you pray).`,
            `Never miss twice — one missed day is an accident, two is the start of a new habit.`,
            `A broken streak is not a failure, start again the next day.`,
          ]}
        />
      </Section>

      <Section id="more-for-salah" title="More for salah">
        <Ul
          items={[
            `[Prayer Times](/prayer-times) — today's times for your city`,
            `[Qibla finder](/qibla-finder)`,
            `[Dua after Salah](/duas/dua-after-salah)`,
            `[Morning Adhkar](/adhkar/morning-adhkar)`,
            `[Evening Adhkar](/adhkar/evening-adhkar)`,
            `[Ramadan 2027](/ramadan-2027)`,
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

      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
    </PageShell>
  );
}
