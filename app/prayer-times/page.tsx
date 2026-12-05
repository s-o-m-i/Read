import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import PrayerTimesTool from "./PrayerTimesTool";

const title = "Prayer Times: Fajr, Dhuhr, Asr, Maghrib & Isha Today";
const description =
  "Accurate prayer times for your city — Fajr, Dhuhr, Asr, Maghrib and Isha, with a countdown to the next prayer and a monthly timetable.";
const canonical = "https://tasbihhub.com/prayer-times";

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
    question: "1. Why do prayer times differ between websites?",
    answer: `Times are calculated from the sun's position, and methods use different angles for Fajr and Isha and different rules for Asr. Pick the method and Asr school your local mosque uses and the times will match.`,
  },
  {
    question: "2. What calculation method should I use?",
    answer: `Pakistan: University of Islamic Sciences, Karachi (method 1). US/Canada: ISNA (method 2). UK/Europe: Muslim World League (method 3) or Diyanet (13). Your mosque's timetable is the final word.`,
  },
  {
    question: "3. What is the difference between Standard and Hanafi Asr?",
    answer: `Standard (Shafi'i, Maliki, Hanbali) starts Asr when an object's shadow equals its length; Hanafi starts it when the shadow is twice the length — so Hanafi Asr is later (in Karachi on 5 Dec 2026: 15:23 Standard, 16:06 Hanafi).`,
  },
  {
    question: "4. What is Imsak?",
    answer: `Imsak is about 10 minutes before Fajr, printed as a precautionary time to stop eating before the fast. The fast itself starts at Fajr (true dawn), not at Imsak.`,
  },
  {
    question: "5. When does Fajr end?",
    answer: `At sunrise. After sunrise the Fajr prayer time has passed.`,
  },
  {
    question: "6. What time is Jummah (Friday prayer)?",
    answer: `Jummah is prayed at the Dhuhr time on Friday, at the mosque. This tool shows the Dhuhr time; your mosque sets the Jummah time.`,
  },
  {
    question: "7. What is the last third of the night?",
    answer: `The last third of the night is the best time for tahajjud (night prayer) and dua. The tool shows it in the small row under today's times.`,
  },
  {
    question: "8. Do prayer times change every day?",
    answer: `Yes, by a minute or two each day as the days lengthen or shorten. The monthly timetable shows the whole month.`,
  },
  {
    question: "9. Why is there no fixed prayer time?",
    answer: `Because the times follow the sun, and the sun's path changes through the year. Fajr is earliest in summer and latest in winter.`,
  },
  {
    question: "10. How accurate are these times?",
    answer: `They come from the Aladhan calculation API, the same data behind many prayer apps, and they match the published timetables to within a minute or two. For the final word, check your local mosque.`,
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

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function Section({ id, title: heading, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function PrayerTimesPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Prayer Times" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm print:hidden">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Prayer Times: Fajr, Dhuhr, Asr, Maghrib & Isha Today"}</h1>
        <P t={`**Accurate prayer times for your city** — Fajr, Dhuhr, Asr, Maghrib and Isha, with a countdown to the next prayer and a monthly timetable. Pick your calculation method and Asr school so the times match your mosque.`} />
      </header>

      <section id="the-tool" aria-label="Prayer times for your city" className="scroll-mt-24">
        <PrayerTimesTool />
      </section>

      <Section id="the-five-daily-prayers" title="The five daily prayers">
        <P t={`"Indeed, prayer has been decreed upon the believers a decree of specified times" (Quran 4:103). "Establish the prayer and give zakah" (Quran 2:43). Before each prayer, the Muslim performs wudu (Quran 5:6).`} />
        <div className="overflow-x-auto" tabIndex={0} aria-label="The five daily prayers">
          <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className={th}>{"Prayer"}</th>
                <th scope="col" className={th}>{"Arabic"}</th>
                <th scope="col" className={th}>{"Rak'ahs"}</th>
                <th scope="col" className={th}>{"Time"}</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Fajr", "الفجر", "2", "Dawn to sunrise"],
                ["Dhuhr", "الظهر", "4", "After the sun passes its highest point"],
                ["Asr", "العصر", "4", "Afternoon"],
                ["Maghrib", "المغرب", "3", "Just after sunset"],
                ["Isha", "العشاء", "4", "Night"],
              ].map((row) => (
                <tr key={row[0]}>
                  <td className={`${td} font-medium text-[var(--ink)]`}>{row[0]}</td>
                  <td className={td}>
                    <span className="font-arabic" dir="rtl" lang="ar">{row[1]}</span>
                  </td>
                  <td className={td}>{row[2]}</td>
                  <td className={td}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P t={`After the prayer, see [Dua after Salah](/duas/dua-after-salah). The morning and evening adhkar that frame the day are in [Morning Adhkar](/adhkar/morning-adhkar) and [Evening Adhkar](/adhkar/evening-adhkar).`} />
      </Section>

      <Section id="why-times-differ" title="Why times differ between sites">
        <P t={`Prayer times are calculated from the sun's position, and different methods use different angles for Fajr and Isha (e.g. Karachi method: 18°/18°; ISNA: 15°/15°) and different Asr rules (Standard vs Hanafi). That is why two sites can differ by a few minutes — and why the tool lets you pick the method and school your mosque uses. Times can differ by a few minutes from your local mosque's timetable — check your mosque for the final word.`} />
      </Section>

      <Section id="more-tools" title="More tools">
        <Ul
          items={[
            `[Qibla finder](/qibla-finder)`,
            `[Ramadan 2027](/ramadan-2027) — countdown + Suhoor/Iftar times`,
            `[Quran Khatm Planner](/quran-khatm-planner)`,
            `[Dua after Salah](/duas/dua-after-salah)`,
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
