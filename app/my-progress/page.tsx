import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import MyProgress from "./MyProgress";

const title = "My Progress: Your Prayers, Dhikr & Quran in One Place";
const description =
  "Your TasbihHub progress in one place — prayer streak, dhikr count and Quran khatm, all private and saved on your device.";
const canonical = "https://tasbihhub.com/my-progress";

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
    question: "What is My Progress?",
    answer:
      "One page that shows your prayer streak, your dhikr count, your Quran khatm progress and your adhkar check-ins together, with links to each tool.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. Everything is saved in your browser on your device only. No account, no server, no sync — nothing leaves your device.",
  },
  {
    question: "Do I need an account?",
    answer: "No. The dashboard works without an account, and there is no sign-up.",
  },
  {
    question: "Why is my prayer streak 0?",
    answer:
      "The streak comes from the Prayer Tracker. If you have not marked any prayers there yet, start today — the streak counts from your first full day.",
  },
  {
    question: "Why is my dhikr count 0?",
    answer: "The count comes from the Tasbih Counter on the homepage. Count there and the number appears here.",
  },
  {
    question: "Why is my khatm progress empty?",
    answer: "The progress comes from the Quran Khatm Planner. Make a plan there and tick off the days you read.",
  },
  {
    question: "Can I use this on another device?",
    answer: "Not in v1: your data lives on the device where you used the tools. Sync across devices is a later feature.",
  },
  {
    question: "How do I reset everything?",
    answer:
      'The "Reset all my data" button clears the dashboard, the tracker, the counter and the planner. It cannot be undone.',
  },
  {
    question: "Do I need to set my city first?",
    answer: "Only for the prayer times and the Hijri date. The streak, dhikr and khatm work without a city.",
  },
  {
    question: "Can I hide a section?",
    answer: 'Not in v1. Sections you have not used yet show as "not started yet" with a link to the tool.',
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

function Section({ id, title: heading, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function MyProgressPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "My Progress" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"My Progress: Your Prayers, Dhikr & Quran in One Place"}</h1>
        <P t={`**Your prayers, dhikr and Quran in one place.** Open it each morning, see where you stand, tap through to the tool you need.`} />
      </header>

      <section id="the-dashboard" aria-label="My Progress dashboard" className="scroll-mt-24">
        <MyProgress />
      </section>

      <Section id="what-this-page-is" title="What this page is">
        <P t={`Your whole TasbihHub in one place — the prayers you tracked, the dhikr you counted, the Quran you read, the adhkar you finished. Open it each morning, see where you stand, tap through to the tool you need.`} />
      </Section>

      <Section id="why-it-works" title="Why it works">
        <P t={`"The most beloved of deeds to Allah are the most constant, even if they are few." (Sahih Muslim 783; Sahih al-Bukhari 6464.) Small daily progress beats big occasional effort.`} />
      </Section>

      <Section id="links" title="Links">
        <P
          t={`[Prayer Times](/prayer-times), [Prayer Tracker](/prayer-tracker), [Tasbih Counter](/), [Quran Khatm Planner](/quran-khatm-planner), [Ramadan 2027](/ramadan-2027), [Qibla Finder](/qibla-finder), [Zakat Calculator](/zakat-calculator), [Duas](/duas), [Adhkar](/adhkar).`}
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
