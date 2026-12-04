import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { TextLink } from "@/components/content/PageShell";
import { Container, SectionHeader } from "@/components/home/ui";
import FaqAccordion from "@/components/home/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { ROUTINES } from "@/lib/dhikr/routines";

const title = "Adhkar: Morning & Evening Adhkar | TasbihHub";
const description =
  "Morning and evening adhkar in Arabic, transliteration and translation — the complete Hisnul Muslim sets, plus adhkar after Salah and before sleep.";
const canonical = `${SITE_URL}/adhkar`;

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
    question: "What are adhkar?",
    answer:
      "Adhkar (أذكار) are the remembrances of Allah — short Quranic verses, duas and tasbih formulas that the Prophet Muhammad (peace be upon him) taught his companions to recite at set times of the day. The best-known sets are the morning adhkar (after Fajr), the evening adhkar (after Asr), and the adhkar after every prayer, collected most famously in Hisnul Muslim (Fortress of the Muslim).",
  },
  {
    question: "What is the difference between dua and dhikr?",
    answer:
      "A dua is asking Allah for something — for forgiveness, health, provision, protection. Dhikr is remembering Allah — glorifying Him, praising Him, and declaring His oneness. Adhkar are the fixed daily remembrances: set words, at set times, with set counts. A dua can be said in any words at any time; adhkar follow the wording and the times the Prophet (peace be upon him) taught.",
  },
  {
    question: "When do I read the morning adhkar?",
    answer:
      "After Fajr prayer until sunrise is the best time. If you miss that window, the majority of scholars say you may still read them after sunrise, up to Dhuhr. Read them as early as you can — right after Fajr, before you start the day.",
  },
  {
    question: "When do I read the evening adhkar?",
    answer:
      "After Asr prayer until sunset (Maghrib) is the best time. If you miss that window, read them after Maghrib — a late reading is better than none.",
  },
  {
    question: "Can I read the adhkar in English only?",
    answer:
      "The reward and the wording are tied to the Arabic as the Prophet (peace be upon him) taught it. If you cannot read Arabic yet, read the transliteration and the translation together, and learn the Arabic a little at a time. The translation alone is not the dhikr itself.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const guides = [
  {
    href: "/adhkar/morning-adhkar",
    title: "Morning Adhkar",
    description:
      "Morning adhkar after Fajr in Arabic, transliteration and English translation — the full Hisnul Muslim set with counts, sources, timings and benefits.",
  },
  {
    href: "/adhkar/evening-adhkar",
    title: "Evening Adhkar",
    description:
      "Evening adhkar after Asr in Arabic, transliteration and English translation — the full Hisnul Muslim set with counts, sources, timings and benefits.",
  },
];

const collections: [string, string, string][] = [
  ["/adhkar/morning-adhkar", "Morning adhkar", "After Fajr, with the morning wording."],
  ["/adhkar/evening-adhkar", "Evening adhkar", "After Asr and Maghrib, including the night refuge."],
  ["/dhikr-after-salah", "After salah", "Istighfar, then the post-prayer tasbih."],
  ["/dhikr-before-sleep", "Before sleep", "Ayat al-Kursi, the end of Al-Baqarah, and the sleep dua."],
  ["/dhikr-after-waking", "After waking", "The praise said as you wake."],
];

const comparison: [string, string, string][] = [
  ["Window", "Fajr to sunrise", "Asr to sunset"],
  ["Opening dua", "Asbahna wa asbahal-mulku lillah", "Amsayna wa amsal-mulku lillah"],
  ["Only in this set", "'ilman nafi'an (after Fajr)", "A'udhu bi kalimatillah x3"],
  ["Protection lasts", "Until evening", "Until morning"],
];

const cardClass =
  "group relative flex h-full flex-col rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 shadow-[0_1px_0_rgba(11,37,69,0.04)] transition-[transform,box-shadow,border-color] duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[var(--gold)] hover:border-[var(--gold-soft)] hover:shadow-[0_24px_50px_-28px_rgba(11,37,69,0.45)] motion-safe:hover:-translate-y-1";

function routineHref(id: string, href: string) {
  if (id === "morning-adhkar") return "/adhkar/morning-adhkar";
  if (id === "evening-adhkar") return "/adhkar/evening-adhkar";
  return href;
}

function Ar({ children }: { children: ReactNode }) {
  return (
    <span className="font-arabic" dir="rtl" lang="ar">
      {children}
    </span>
  );
}

const th = "bg-[var(--band)] px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]";
const td = "border-t border-[var(--line)] px-5 py-4 align-top whitespace-normal leading-relaxed";

export default function AdhkarPage() {
  return (
    <div>
      <JsonLd data={faqSchema} />

      <section aria-labelledby="adhkar-hero-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_20%,rgba(201,169,97,0.18),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(11,37,69,0.07),transparent_70%)]" />
        <div aria-hidden className="geo-pattern-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Container className="relative py-6 sm:py-8 lg:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Adhkar" }]} />
          <header className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
            <div className="lg:col-span-6">
              <h1 id="adhkar-hero-title" className="font-display text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[2.6rem] xl:text-[3.1rem]">
                Adhkar
              </h1>
              <p className="ink mt-5 text-[1.05rem] leading-8 sm:text-lg">
                The daily remembrances of Allah — morning adhkar after Fajr, evening adhkar after Asr, and the adhkar after every prayer — with Arabic, transliteration and English translation, from Hisnul Muslim.
              </p>
            </div>
            <section
              id="quick-answer"
              aria-labelledby="quick-answer-title"
              className="flex gap-4 rounded-[1.5rem] border border-[var(--line)] border-l-4 border-l-[var(--gold-soft)] bg-[var(--bg-elevated)] p-5 shadow-[0_24px_50px_-34px_rgba(11,37,69,0.45)] sm:p-6 lg:col-span-6"
            >
              <Info aria-hidden size={20} className="mt-1.5 shrink-0 text-[var(--gold)]" />
              <div>
                <h2 id="quick-answer-title" className="font-display text-2xl">Quick Answer</h2>
                <p className="mt-2 leading-[1.7]">
                  Adhkar (<Ar>أذكار</Ar>) are the remembrances of Allah — short Quranic verses, duas and tasbih formulas the Prophet Muhammad (peace be upon him) taught his companions to recite at set times of the day: after Fajr, after Asr, after every prayer, and before sleep. This hub brings them all together — the full morning and evening sets from Hisnul Muslim, with Arabic, transliteration and English translation, plus the adhkar after Salah.
                </p>
              </div>
            </section>
          </header>
        </Container>
      </section>

      <section id="featured-guides" aria-labelledby="featured-guides-title" className="scroll-mt-20 pb-12 sm:pb-16">
        <Container>
          <SectionHeader id="featured-guides-title" title="Featured Guides" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {guides.map((card, index) => (
              <li key={card.href}>
                <article className={cardClass}>
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--navy)] font-display text-sm text-[#e3c77f]">
                      {index + 1}
                    </span>
                    <ArrowUpRight aria-hidden size={18} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold)]" />
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug">
                    <Link href={card.href} className="text-[var(--ink)] focus-visible:outline-none after:absolute after:inset-0 after:rounded-[1.75rem]">
                      {card.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6">{card.description}</p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="what-are-adhkar" aria-labelledby="what-are-adhkar-title" className="scroll-mt-28 space-y-5 border-t border-[var(--line)] py-12 sm:py-16">
        <Container className="space-y-5">
          <SectionHeader id="what-are-adhkar-title" title="What Are Adhkar?" />
          <p className="max-w-3xl leading-[1.7]">
            Adhkar (<Ar>أذكار</Ar>, singular dhikr) literally means &apos;remembrances&apos;. They are the words Allah&apos;s Messenger (peace be upon him) taught his companions to say every day — after Fajr, after Asr, after each prayer, and before sleep. Allah commands it in the Quran: &apos;O you who believe, remember Allah with much remembrance, and glorify Him morning and evening&apos; (Quran 33:41-42).
          </p>
          <p className="max-w-3xl leading-[1.7]">
            A dua is asking — for forgiveness, for health, for provision, for protection. Dhikr is remembering — saying SubhanAllah, Alhamdulillah, La ilaha illallah, and the verses and duas the Prophet (peace be upon him) fixed to the times of day. The morning and evening adhkar are the two great daily sets; the adhkar after Salah are the third. This hub brings them together in one place, each with Arabic, transliteration and English translation, so you can read them, learn them, and count them with the <TextLink href="/">TasbihHub counter</TextLink>.
          </p>
        </Container>
      </section>

      <section id="morning-vs-evening" aria-labelledby="morning-vs-evening-title" className="scroll-mt-28 border-t border-[var(--line)] py-12 sm:py-16">
        <Container className="space-y-5">
          <SectionHeader id="morning-vs-evening-title" title="Morning vs Evening" />
          <p className="max-w-3xl leading-[1.7]">
            Morning and evening adhkar share most of the same items. Three things change: the opening words (asbahna in the morning, amsayna in the evening), one item each (&apos;ilman nafi&apos;an is morning-only; A&apos;udhu bi kalimatillah x3 is evening-only), and the window (Fajr to sunrise, Asr to sunset).
          </p>
          <div className="overflow-x-auto rounded-[1.5rem] border border-[var(--line)] bg-[var(--bg-elevated)]">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}></th>
                  <th scope="col" className={th}>
                    <TextLink href="/adhkar/morning-adhkar">Morning Adhkar</TextLink>
                  </th>
                  <th scope="col" className={th}>
                    <TextLink href="/adhkar/evening-adhkar">Evening Adhkar</TextLink>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell} className={td}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section id="collections" aria-labelledby="collections-title" className="scroll-mt-28 border-t border-[var(--line)] py-12 sm:py-16">
        <Container className="space-y-8">
          <SectionHeader id="collections-title" title="All Adhkar Collections" />
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {collections.map(([href, name, copy]) => (
              <li key={name}>
                <article className={cardClass}>
                  <div className="flex items-center justify-end">
                    <ArrowUpRight aria-hidden size={18} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold)]" />
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug">
                    <Link href={href} className="text-[var(--ink)] focus-visible:outline-none after:absolute after:inset-0 after:rounded-[1.75rem]">
                      {name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6">{copy}</p>
                </article>
              </li>
            ))}
          </ul>
          <div className="space-y-5">
            <h3 className="font-display text-2xl">Routines</h3>
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {ROUTINES.map((routine) => (
                <li key={routine.id}>
                  <article className={cardClass}>
                    <div className="flex items-center justify-end">
                      <ArrowUpRight aria-hidden size={18} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold)]" />
                    </div>
                    <h3 className="mt-5 font-display text-xl leading-snug">
                      <Link href={routineHref(routine.id, routine.href)} className="text-[var(--ink)] focus-visible:outline-none after:absolute after:inset-0 after:rounded-[1.75rem]">
                        {routine.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6">{routine.description}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 border-t border-[var(--line)] py-12 sm:py-16">
        <Container className="space-y-6">
          <SectionHeader id="faq-title" title="Frequently Asked Questions" />
          <FaqAccordion items={faqs} />
        </Container>
      </section>

      <Container className="space-y-3 pb-16">
        <p className="leading-[1.7]">
          <TextLink href="/duas">Browse all daily duas →</TextLink>
        </p>
        <p className="leading-[1.7]">
          Looking for duas? Browse the <TextLink href="/duas">Duas hub</TextLink>
        </p>
      </Container>
    </div>
  );
}
