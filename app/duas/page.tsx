import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check as CheckIcon, Info } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { TextLink } from "@/components/content/PageShell";
import { ButtonLink, Container, Eyebrow, SectionHeader, textLink } from "@/components/home/ui";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { DuaCard } from "./DuaCard";
import { FaqAccordion } from "./FaqAccordion";
import { MobileContents, SideContents, type NavItem } from "./HubNav";

const title = "Daily Duas in Arabic, Transliteration & English | TasbihHub";
const description =
  "Daily Islamic duas in Arabic with simple transliteration and English translation — eating, travel, protection, success, study, health, home and mosque.";
const h1 = "Duas — Daily Islamic Duas in Arabic, Transliteration and English Translation";
const canonical = `${SITE_URL}/duas`;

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

const nav: NavItem[] = [
  { id: "what-is-dua", label: "What Is Dua in Islam?" },
  { id: "difference", label: "Dua vs Dhikr vs Salah — What's the Difference?" },
  { id: "how-to", label: "How to Make Dua" },
  { id: "which-dua", label: "Which Dua, When? — The Quick Table" },
  { id: "eating", label: "Duas for Eating — Before and After" },
  { id: "musa", label: "Dua of Musa for Speech, Exams and Difficult Conversations" },
  { id: "travel", label: "Duas for Travel and Journey" },
  { id: "protection", label: "Duas for Protection and Nazar (Evil Eye)" },
  { id: "success", label: "Duas for Success, Studying and Exams" },
  { id: "hajat", label: "Dua Hajat — Dua for a Need" },
  { id: "azan", label: "Dua After Azan" },
  { id: "mosque", label: "Duas for the Mosque — Entering and Leaving" },
  { id: "home", label: "Duas for Home — Entering and Leaving" },
  { id: "health", label: "Duas for Pain, Health and Shifa" },
  { id: "forgiveness", label: "Duas for Forgiveness, Marriage, the Deceased and Ramadan" },
  { id: "plan", label: "Your 7-Day Daily Duas Plan (with the TasbihHub Counter)" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "sources", label: "Sources and a Note on Accuracy" },
];

const pills = [
  ["Eating", "eating"],
  ["Musa's Dua", "musa"],
  ["Travel", "travel"],
  ["Protection", "protection"],
  ["Success & Study", "success"],
  ["Hajat", "hajat"],
  ["Mosque", "mosque"],
  ["Home", "home"],
  ["Health", "health"],
  ["Forgiveness", "forgiveness"],
] as const;

const whichRows: [string, string, string, string][] = [
  ["Before eating", "Bismillah", "Eating", "eating"],
  ["After eating", "Alhamdu lillahil-ladhi at'amana…", "Eating", "eating"],
  ["Before a speech, exam or hard conversation", "Rabbi ishrah li sadri… (Musa's dua)", "Musa's Dua", "musa"],
  ["Leaving home / starting a journey", "Bismillahi tawakkaltu 'alallah…", "Travel", "travel"],
  ["Boarding a car, bus or plane", "Subhanal-ladhi sakhkhara lana…", "Travel", "travel"],
  ["Feeling afraid, or for protection", "Bismillahil-ladhi la yadurru…", "Protection", "protection"],
  ["Worried about evil eye / nazar", "A'udhu bi kalimatillah…", "Protection", "protection"],
  ["Before an exam, or when studying", "Rabbi zidni 'ilma", "Success & Study", "success"],
  ["When something feels hard", "Allahumma la sahla…", "Success & Study", "success"],
  ["You have a specific need", "Dua Hajat", "Dua Hajat", "hajat"],
  ["After hearing the Azan", "Allahumma Rabba hadhihid-da'watit-tammah…", "After Azan", "azan"],
  ["Entering the mosque", "Allahummaftah li abwaba rahmatik", "Mosque", "mosque"],
  ["Leaving the mosque", "Allahumma inni as'aluka min fadlik", "Mosque", "mosque"],
  ["Entering your home", "Bismillahi walajna…", "Home", "home"],
  ["Leaving your home", "Bismillahi tawakkaltu 'alallah…", "Home", "home"],
  ["In pain, or for someone who is ill", "Bismillah (3x), then A'udhu billahi… (7x)", "Pain & Shifa", "health"],
  ["Seeking forgiveness", "Astaghfirullah / Rabbana zalamna…", "Forgiveness", "forgiveness"],
];

const plan = [
  ["Day 1", "Bismillah + Dua After Eating", "At every meal"],
  ["Day 2", "Dua for Leaving Home", "When you leave the house"],
  ["Day 3", "Dua for Protection (Bismillahil-ladhi…)", "Morning and evening, 3 times each"],
  ["Day 4", "Rabbi zidni 'ilma + Allahumma la sahla…", "Before studying / before an exam"],
  ["Day 5", "Entering & Leaving the Mosque", "At the mosque"],
  ["Day 6", "Dua for Pain / Shifa", "When you or someone you love is unwell"],
  ["Day 7", "Dua of Musa (Rabbi ishrah li sadri…)", "Before a speech, interview or hard conversation, then review Days 1–6"],
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is dua in Islam?",
    answer:
      'Dua is supplication — calling on Allah and asking Him for help, forgiveness, protection, or anything you need. It is an act of worship in itself. The Prophet Muhammad (ﷺ) said, "Dua is worship" (Sunan at-Tirmidhi 3372). You can make dua in Arabic or in your own language, at any time.',
  },
  {
    question: "What is the meaning of dua in Islam?",
    answer:
      'The word "dua" comes from the Arabic root da\'a, meaning to call or to invite. In Islam it means calling on Allah. It is different from Salah (the five fixed daily prayers) and from Dhikr (remembering Allah with phrases like SubhanAllah). Dua is asking; Dhikr is remembering; Salah is the fixed prayer.',
  },
  {
    question: "Is dua the same as Salah?",
    answer:
      "No. Salah is the five daily prayers at fixed times, in a fixed form, in Arabic. Dua is free supplication — you can make it any time, in any place, in any language, in your own words or in the taught words from the Quran and Sunnah. You make dua inside Salah too, especially in Sujood, but dua is not limited to Salah.",
  },
  {
    question: "Can I make dua in English?",
    answer:
      "Yes. You can make dua in any language. The Arabic duas on this page are the ones taught by the Prophet (ﷺ), so learning them is best, but Allah understands every language, and your own words in English are also dua.",
  },
  {
    question: "When is dua accepted?",
    answer:
      "Allah answers dua, but not always in the way we expect — He may give you what you asked for, keep a harm away from you instead, or store the reward for the Hereafter. Times highlighted in Hadith include the last third of the night, between Adhan and Iqamah, in Sujood, on Friday, while fasting, and while travelling.",
  },
  {
    question: "What is the Dua of Musa for speech?",
    answer:
      'It is Quran 20:25–28: "Rabbi ishrah li sadri, wa yassir li amri, wa hlul \'uqdatan min lisani, yafqahu qawli" — "My Lord, expand my chest, ease my task, untie the knot from my tongue, so they may understand my speech." Musa (as) said it when Allah sent him to Pharaoh. Muslims say it before exams, interviews, speeches and difficult conversations.',
  },
  {
    question: "What is Dua Hajat?",
    answer:
      'Dua Hajat is the dua for a specific need. It begins "La ilaha illallahul Halimul Karim…" and is reported in Sunan at-Tirmidhi. Many people pray two rak\'ahs of voluntary prayer and then make this dua. Scholars differ on the details of Salat al-Hajah, so if you are unsure, ask your local imam.',
  },
  {
    question: "Is there a dua for success in exams?",
    answer:
      'Yes — three work together: Rabbi zidni \'ilma ("My Lord, increase me in knowledge", Quran 20:114) when studying, Allahumma la sahla… ("O Allah, there is nothing easy except what You make easy") when it feels hard, and Musa\'s dua above for clear speech. Study as well — dua does not replace preparation.',
  },
  {
    question: "What should I say for the evil eye (nazar)?",
    answer:
      "Say A'udhu bi kalimatillah it-tammati min sharri ma khalaq for yourself, and for a child say U'idhuka bi kalimatillah it-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah (Sahih al-Bukhari). Protection in Islam is through these words, not through amulets or charms.",
  },
  {
    question: "Is there an audio dua download on TasbihHub?",
    answer:
      "Not yet. This page gives you the Arabic text, a simple transliteration, and an English translation so you can read and practise each dua. An audio version is planned for the future — we will not link to a download that does not exist.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": ["WebPage", "CollectionPage"],
  name: h1,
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

const pillarCards = [
  {
    href: "/duas/dua-qunoot",
    kicker: "Featured pillar on this site:",
    title: "Dua Qunoot — Arabic, Transliteration and English Translation (Witr & Hanafi)",
    description: "— our full guide, with both wordings, line-by-line translation, and the step-by-step Witr method.",
  },
  {
    href: "/duas/sayyidul-istighfar",
    title: "Sayyidul Istighfar",
    description:
      "The master dua for forgiveness — full Arabic text, transliteration, English translation, word-by-word meaning, benefits and when to recite it. (Sahih al-Bukhari 6306)",
  },
  {
    href: "/duas/istikhara-dua",
    title: "Istikhara Dua",
    description:
      "How to pray Salat al-Istikhara step by step — Arabic, transliteration, English translation, when to pray it, and whether you need a dream. (Sahih al-Bukhari 1166)",
  },
  {
    href: "/duas/dua-after-salah",
    title: "Dua After Salah",
    description:
      "What to say after Salah — the complete Sunnah adhkar after every fard prayer: Arabic, transliteration, translation, Ayat al-Kursi, Tasbih Fatima and the Fajr duas.",
  },
  {
    href: "/duas/ayat-al-kursi",
    title: "Ayat al-Kursi",
    description:
      "Quran 2:255 in Arabic, transliteration and English translation — the greatest verse, its meaning, benefits, and when to read it.",
  },
  {
    href: "/duas/dua-for-sleeping",
    title: "Dua for Sleeping",
    description:
      "Dua for sleeping in Arabic, transliteration and English translation — the Prophet's bedtime duas, Ayat al-Kursi, the three Quls and the waking dua.",
  },
  {
    href: "/duas/dua-for-travelling",
    title: "Dua for Travelling",
    description:
      "The Prophet's travel dua in Arabic, transliteration and translation — plus duas for leaving home, plane, car and returning home.",
  },
  {
    href: "/duas/dua-for-parents",
    title: "Dua for Parents",
    description:
      "Rabbir hamhuma in Arabic, transliteration and translation — plus duas for deceased parents, health, and visiting the grave.",
  },
  {
    href: "/duas/dua-for-ramadan",
    title: "Dua for Ramadan",
    description:
      "Iftar, suhoor, Laylatul Qadr, taraweeh, ashra and forgiveness — every dua of Ramadan in Arabic, transliteration and translation.",
  },
  {
    href: "/duas/dua-for-anxiety",
    title: "Dua for Anxiety",
    description:
      "Duas for worry, stress, fear and depression — the Prophet's dua for anxiety, the dua of Yunus, the distress dua and the bedtime routine, with Arabic, transliteration and translation.",
  },
  {
    href: "/duas/dua-for-success",
    title: "Dua for Success",
    description:
      "Duas for exams, studying, memory, results, interviews, jobs and business — with Arabic, transliteration and translation, and every source checked.",
  },
  {
    href: "/duas/dua-for-rizq",
    title: "Dua for Rizq",
    description:
      "Duas for rizq, wealth, provision and debt relief — with Arabic, transliteration and translation, and every source checked.",
  },
  {
    href: "/duas/dua-for-shifa",
    title: "Dua for Shifa",
    description:
      "Duas for shifa, healing, pain, recovery and good health — with Arabic, transliteration and translation, and every source checked.",
  },
  {
    href: "/duas/dua-for-marriage",
    title: "Dua for Marriage",
    description:
      "Duas for marriage and a righteous spouse — with Arabic, transliteration and translation, and every source checked.",
  },
  {
    href: "/duas/dua-for-protection",
    title: "Dua for Protection",
    description:
      "Duas for protection from evil eye, shaytan and harm — with Arabic, transliteration and translation, and every source checked.",
  },
  {
    href: "/duas/dua-for-eating",
    title: "Dua for Eating",
    description:
      "Duas before and after eating — Bismillah, the after-meal dua, and duas for the host and for milk, with every source checked.",
  },
  {
    href: "/duas/dua-hajat",
    title: "Dua for Hajat",
    description:
      "Dua for Hajat (Salat al-Hajah) — the prayer of need, how to pray it, and the duas to make, with every source checked.",
  },
  {
    href: "/duas/dua-for-iftar",
    title: "Dua for Iftar",
    description:
      "The authentic dua for breaking fast is short: \"Dhahaba az-zama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha'a Allah\" — \"The thirst has gone, the veins are moistened, and the reward is established, if Allah wills.\"",
  },
  {
    href: "/duas/dua-for-suhoor",
    title: "Dua for Suhoor",
    description:
      "There is no fixed dua for suhoor in the Sunnah. What the fast needs is the niyyah — the intention — made in the heart before Fajr.",
  },
  {
    href: "/duas/dua-for-laylatul-qadr",
    title: "Dua for Laylatul Qadr",
    description:
      "The dua the Prophet ﷺ taught 'A'ishah: \"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" — the single most recommended supplication for the night.",
  },
];

function ToTop() {
  return (
    <p>
      <a href="#top" className={`${textLink} text-sm`}>
        Back to top
      </a>
    </p>
  );
}

function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 space-y-5 border-t border-[var(--line)] pt-12 sm:pt-16">
      <Eyebrow>{number}</Eyebrow>
      <h2 id={`${id}-title`} className="font-display text-3xl leading-[1.12] sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

const tableWrap = "overflow-x-auto rounded-[1.5rem] border border-[var(--line)] bg-[var(--bg-elevated)]";
const th = "bg-[var(--band)] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]";
const td = "border-t border-[var(--line)] px-5 py-4 align-top whitespace-normal leading-relaxed";
const quote = "ink rounded-[1.5rem] border border-[var(--line)] border-l-4 border-l-[var(--gold-soft)] bg-[var(--bg-elevated)] p-5 leading-[1.7] sm:p-6";

export default function DuasPage() {
  return (
    <div id="top">
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />

      <section aria-labelledby="duas-hero-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_20%,rgba(201,169,97,0.18),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(11,37,69,0.07),transparent_70%)]" />
        <div aria-hidden className="geo-pattern-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Container className="relative py-6 sm:py-8 lg:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Duas" }]} />
          <header className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
            <h1 id="duas-hero-title" className="font-display text-[2.15rem] leading-[1.08] sm:text-5xl lg:col-span-6 lg:text-[2.6rem] xl:text-[3.1rem]">
              {h1}
            </h1>
            <section
              id="quick-answer"
              aria-labelledby="quick-answer-title"
              className="flex gap-4 rounded-[1.5rem] border border-[var(--line)] border-l-4 border-l-[var(--gold-soft)] bg-[var(--bg-elevated)] p-5 shadow-[0_24px_50px_-34px_rgba(11,37,69,0.45)] sm:p-6 lg:col-span-6"
            >
              <Info aria-hidden size={20} className="mt-1.5 shrink-0 text-[var(--gold)]" />
              <div>
                <h2 id="quick-answer-title" className="font-display text-2xl">Quick Answer</h2>
                <p className="mt-2 leading-[1.7]">
                  <strong className="ink">{`Dua is a direct supplication to Allah — asking Him, in your own words or in the words taught in the Quran and Sunnah, for help, forgiveness, protection, or anything you need.`}</strong>
                  {` It is an act of worship in itself. The Prophet Muhammad (ﷺ) said, "Dua is worship" (Sunan at-Tirmidhi 3372). You can make dua in Arabic or in your own language, at any time, in any place — and the duas on this page are the ones Muslims use every day: before and after eating, when leaving home, when travelling, in the mosque, for study and exams, for health, and for protection.`}
                </p>
              </div>
            </section>
          </header>
        </Container>
      </section>

      <section id="explore-duas" aria-labelledby="explore-duas-title" className="scroll-mt-20 pb-12 sm:pb-16">
        <Container>
          <SectionHeader id="explore-duas-title" title="Explore the Duas" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {pillarCards.map((card, index) => (
              <li key={card.href}>
                <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 shadow-[0_1px_0_rgba(11,37,69,0.04)] transition-[transform,box-shadow,border-color] duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[var(--gold)] hover:border-[var(--gold-soft)] hover:shadow-[0_24px_50px_-28px_rgba(11,37,69,0.45)] motion-safe:hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--navy)] font-display text-sm text-[#e3c77f]">
                      {index + 1}
                    </span>
                    <ArrowUpRight aria-hidden size={18} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold)]" />
                  </div>
                  {card.kicker ? (
                    <p className="mt-5">
                      <strong className="eyebrow">{card.kicker}</strong>
                    </p>
                  ) : null}
                  <h3 className={`${card.kicker ? "mt-2" : "mt-5"} font-display text-xl leading-snug`}>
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

      <section aria-label="Find your dua and key takeaways" className="border-y border-[var(--line)] bg-[var(--bg-elevated)] py-12 sm:py-16">
        <Container className="space-y-10">
          <nav aria-label="Find your dua">
            <ul className="flex flex-wrap gap-2">
              {pills.map(([label, id]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--gold-soft)]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="ink font-semibold">Key takeaways</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                "Dua means calling on Allah. It is different from Salah (the five daily prayers) and from Dhikr (remembering Allah) — see the table below.",
                "Every dua on this page gives you three things: the Arabic text, a simple Roman transliteration you can read without Arabic, and a plain English translation.",
                "Start with one dua a day. The 7-day plan at the end of this page shows you which one to learn first.",
                "All duas here are from the Quran or from authentic Hadith collections, with the source named under each one. Where scholars differ, we say so.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm leading-6">
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--navy)] text-[#e3c77f]">
                    <CheckIcon size={17} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-16">
        <div className="min-w-0 space-y-12">
          <section id="contents" aria-labelledby="contents-title" className="scroll-mt-28 rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <h2 id="contents-title" className="font-display text-3xl leading-[1.12]">Contents</h2>
            <ol className="mt-5 list-decimal gap-x-10 space-y-2 pl-5 leading-[1.7] marker:font-display marker:text-[var(--gold)] md:columns-2">
              {nav.map((item) => (
                <li key={item.id} className="break-inside-avoid">
                  <a href={`#${item.id}`} className={textLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
          <MobileContents items={nav} />

          <Section id="what-is-dua" number="01" title="What Is Dua in Islam?">
            <p className="leading-[1.7]">{`Dua (also written du'a, duaa) is the Arabic word for supplication — turning to Allah and asking Him. Allah says in the Quran:`}</p>
            <blockquote className={quote}>
              {`"And when My servants ask you about Me, indeed I am near. I respond to the call of the caller when he calls upon Me." — Quran 2:186`}
            </blockquote>
            <p className="leading-[1.7]">And:</p>
            <blockquote className={quote}>
              {`"And your Lord says: Call upon Me, I will answer you." — Quran 40:60`}
            </blockquote>
            <p className="leading-[1.7]">{`That is the whole idea of this page. Dua is not a ritual you need a scholar for, and it is not only for big problems. The Prophet (ﷺ) taught short duas for the smallest moments of the day — eating, entering your home, boarding a bus — so that remembering Allah becomes part of ordinary life, not something separate from it.`}</p>
            <p className="leading-[1.7]">{`You do not need to be in a mosque to make dua. You do not need to know Arabic to make dua — you can ask Allah in your own language, in your own words. The Arabic duas on this page are the ones the Prophet (ﷺ) himself taught, so learning them is the best place to start, but your own words in English, Urdu, or any language are also dua.`}</p>
          </Section>

          <Section id="difference" number="02" title="Dua vs Dhikr vs Salah — What's the Difference?">
            <p className="leading-[1.7]">People mix these three up. They are related, but they are not the same thing.</p>
            <div className={tableWrap} tabIndex={0} aria-label="Dua vs Dhikr vs Salah">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className={th} />
                    <th className={th}>Dua</th>
                    <th className={th}>Dhikr</th>
                    <th className={th}>Salah</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["What it is", "Asking Allah for something", "Remembering Allah — SubhanAllah, Alhamdulillah, Allahu Akbar", "The five daily prayers, at fixed times, in a fixed form"],
                    ["When", "Any time, any place", "Any time, any place", "Five fixed times a day"],
                    ["Language", "Arabic or your own language", "Usually the Arabic phrases as taught", "Arabic, in the form taught by the Prophet (ﷺ)"],
                    ["Example", "\"O Allah, grant me success in my exam\"", "SubhanAllah, Alhamdulillah, Allahu Akbar", "Fajr, Dhuhr, Asr, Maghrib, Isha"],
                  ].map((row, index) => (
                    <tr key={row[0]} className={index % 2 ? "bg-[var(--band)]/60" : undefined}>
                      {row.map((cell, column) => (
                        <td key={column} className={column === 0 ? `${td} ink font-medium` : td}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-[1.7]">
              {`In short: `}
              <strong>Salah is the fixed prayer, Dhikr is remembering Allah, and Dua is asking Allah.</strong>
              {` This page is about Dua. For Dhikr after Salah, see our `}
              <TextLink href="/dhikr-after-salah">Dhikr After Salah</TextLink>
              {` guide, and for morning and evening remembrance, see `}
              <TextLink href="/morning-adhkar">Morning Adhkar</TextLink>
              {` and `}
              <TextLink href="/evening-adhkar">Evening Adhkar</TextLink>
              .
            </p>
          </Section>

          <Section id="how-to" number="03" title="How to Make Dua">
            <p className="leading-[1.7]">There is no single &quot;correct&quot; way to make dua, but the Sunnah teaches a simple pattern that helps:</p>
            <ol className="list-decimal space-y-2 pl-5 leading-[1.7]">
              <li>
                <strong>Begin with praise of Allah and sending blessings on the Prophet (ﷺ).</strong>
                {` For example: Alhamdulillah, then Allahumma salli 'ala Muhammad.`}
              </li>
              <li>
                <strong>Ask clearly, for good things, with a sincere heart.</strong>
                {` Ask for yourself, your family, and others. There is no limit on what you can ask for, as long as it is good.`}
              </li>
              <li>
                <strong>Be hopeful and patient.</strong>
                {` Allah answers in three ways, as the Hadith explains: He gives you what you asked for, or He keeps a harm away from you instead, or He stores the reward for you in the Hereafter (Musnad Ahmad).`}
              </li>
              <li><strong>End with Ameen.</strong></li>
            </ol>
            <p className="leading-[1.7]">
              <strong>Times when dua is especially accepted</strong>
              {`, according to Hadith: the last third of the night, between the Adhan and the Iqamah, in Sujood (prostration) during Salah, on Friday, while fasting, and when travelling. You can still make dua at any other time — these are the times the Prophet (ﷺ) highlighted, not the only times.`}
            </p>
            <p className="leading-[1.7]">
              <strong>A note on manners:</strong>
              {` face the Qiblah if you can, raise your hands, and do not rush. And do not make dua `}
              <em>against</em>
              {` someone unjustly, or for something sinful — dua is for good.`}
            </p>
          </Section>

          <Section id="which-dua" number="04" title="Which Dua, When? — The Quick Table">
            <p className="leading-[1.7]">If you came here for one dua, find it here first.</p>
            <div className={tableWrap} tabIndex={0} aria-label="Which Dua, When?">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className={th}>Moment</th>
                    <th className={th}>Dua</th>
                    <th className={th}>Jump to</th>
                  </tr>
                </thead>
                <tbody>
                  {whichRows.map(([moment, dua, jump, id], index) => (
                    <tr key={moment} className={`relative ${index % 2 ? "bg-[var(--band)]/60" : ""}`}>
                      <td className={td}>{moment}</td>
                      <td className={td}>{dua}</td>
                      <td className={td}>
                        <a href={`#${id}`} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4 after:absolute after:inset-0">
                          {jump}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="eating" number="05" title="Duas for Eating — Before and After">
            <h3 className="font-display text-2xl">Dua Before Eating</h3>
            <p className="leading-[1.7]">{`This is the highest-volume eating dua in the research (2,400/mo for "dua before eating"). It is also the shortest dua on this page — one word is enough to start.`}</p>
            <DuaCard
              label="Before you start eating or drinking anything."
              arabic="بِسْمِ اللَّهِ"
              transliteration="Bismillah"
              translation={'"In the name of Allah."'}
            >
              <p>
                <strong>If you forget:</strong>
                {` If you remember in the middle of the meal, say: `}
                <em>Bismillahi awwalahu wa akhirahu</em>
                {` — "In the name of Allah, at the beginning of it and at the end of it." (Sunan Abi Dawud)`}
              </p>
            </DuaCard>
            <p className="leading-[1.7]">The longer form, also taught, is:</p>
            <DuaCard
              label="Before eating — longer form"
              arabic="بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ"
              transliteration="Bismillahi wa 'ala barakatillah"
              translation={'"In the name of Allah, and upon the blessing of Allah."'}
            />
            <h3 className="font-display text-2xl">Dua After Eating</h3>
            <p className="leading-[1.7]">{`This is the single highest-volume keyword in the research (3,600/mo for "dua after eating") — more people search for the dua after eating than for any other dua on this page. There are two authentic wordings. Learn the short one first.`}</p>
            <DuaCard
              label="Short version — learn this one first"
              arabic="الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ"
              transliteration="Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimin"
              translation={'"All praise is for Allah, who fed us and gave us drink, and made us Muslims."'}
              source="Sunan Abi Dawud and Jami at-Tirmidhi."
            />
            <DuaCard
              label="Longer version"
              arabic="الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ"
              transliteration="Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah"
              translation={'"All praise is for Allah, who fed me this and provided it for me, without any power or strength from me."'}
              source="Sunan Abi Dawud and Jami at-Tirmidhi."
            >
              <p>The Hadith mentions that whoever says this after eating, his past sins are forgiven.</p>
            </DuaCard>
            <p className="leading-[1.7]">{`Why two versions? Both are reported from the Prophet (ﷺ) for the same moment. You can use either one. The short version is easier to memorise; the long version is the one most people mean when they search for "dua after eating".`}</p>
            <ToTop />
          </Section>

          <Section id="musa" number="06" title="Dua of Musa for Speech, Exams and Difficult Conversations">
            <p className="leading-[1.7]">{`This is the second-highest keyword in the research (2,900/mo for "dua of Musa as for speech") — and it is also the most misunderstood. Most list pages give it as one line. It deserves more, because it is a Quranic dua with a story behind it.`}</p>
            <p className="leading-[1.7]">{`When Allah sent Prophet Musa (as) to Pharaoh, Musa did not ask for victory first. He asked for three things: a calm heart, an easy task, and clear speech. That is why Muslims say this dua before an exam, an interview, a speech, or any conversation they are afraid of.`}</p>
            <DuaCard
              featured
              label="Before an exam, a speech, or a hard conversation"
              arabic="قَالَ رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي"
              transliteration="Rabbi ishrah li sadri, wa yassir li amri, wa hlul 'uqdatan min lisani, yafqahu qawli"
              translation={'"My Lord, expand for me my chest, and ease for me my task, and untie the knot from my tongue, so that they may understand my speech."'}
              source="Quran, Surah Ta-Ha 20:25–28."
            />
            <p className="font-medium">Line by line:</p>
            <ul className="list-disc space-y-2 pl-5 leading-[1.7]">
              <li><strong>Rabbi ishrah li sadri</strong>{` — "My Lord, expand my chest." He asks for room in his heart first, before anything else. A tight chest cannot speak clearly.`}</li>
              <li><strong>Wa yassir li amri</strong>{` — "And make my task easy for me." Not "remove the task" — make it easy.`}</li>
              <li><strong>Wa hlul &apos;uqdatan min lisani</strong>{` — "And untie the knot from my tongue." Musa (as) had a difficulty with his speech, and he names it honestly.`}</li>
              <li><strong>Yafqahu qawli</strong>{` — "So that they may understand my speech." The goal is not to sound impressive. The goal is to be understood.`}</li>
            </ul>
            <p className="leading-[1.7]">
              <strong>The answer:</strong>
              {` A few verses later, Allah says to Musa (as): "You have been given your request, O Musa." (Quran 20:36)`}
            </p>
            <p className="leading-[1.7]">
              <strong>When to use it:</strong>
              {` Before an exam, a job interview, a presentation, a difficult phone call, or any moment when your chest feels tight and your words will not come. Say it once, slowly, and then go in. It is also the dua to pair with the studying duas in the next sections — Musa's dua for the heart and tongue, and `}
              <em>Rabbi zidni &apos;ilma</em>
              {` for knowledge.`}
            </p>
            <ToTop />
          </Section>

          <Section id="travel" number="07" title="Duas for Travel and Journey">
            <p className="leading-[1.7]">{`"dua for travel" (2,400), "travelling dua" (2,400), "dua for traveling" (1,300), "dua for journey" (880) and "dua for journey in english" (140) are all the same intent — one dua, five search phrases. This section covers it once, properly.`}</p>
            <h3 className="font-display text-2xl">Dua When Boarding a Vehicle</h3>
            <DuaCard
              label="When you sit in a car, bus, train or plane — before the journey starts."
              arabic="سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ"
              transliteration="Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun"
              translation={'"Glory to Him who has subjected this to us, and we could never have done it ourselves. And indeed, to our Lord we will return."'}
              source="Quran, Surah Az-Zukhruf 43:13–14."
            >
              <p>{`The second half, "to our Lord we will return", is a reminder that every journey ends, and the greatest journey is the return to Allah.`}</p>
            </DuaCard>
            <h3 className="font-display text-2xl">Dua When Leaving Home (also the start of a journey)</h3>
            <DuaCard
              label="When leaving home"
              arabic="بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"
              transliteration="Bismillahi tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah"
              translation={'"In the name of Allah, I place my trust in Allah. There is no power and no strength except with Allah."'}
              source="Sunan Abi Dawud and Jami at-Tirmidhi."
            >
              <p>{`The Hadith says that when a person says this on leaving home, it is said to him: "You are guided, defended and protected" — and Shaytan keeps away from him.`}</p>
            </DuaCard>
            <p className="leading-[1.7]">
              <strong>Travelling is one of the times dua is accepted</strong>
              {`, according to Hadith — so a traveller's dua for himself, his family, and others carries extra weight. Use the journey, don't just endure it.`}
            </p>
            <ToTop />
          </Section>

          <Section id="protection" number="08" title="Duas for Protection and Nazar (Evil Eye)">
            <h3 className="font-display text-2xl">Dua for Protection — Morning and Evening</h3>
            <DuaCard
              label="Three times in the morning and three times in the evening."
              arabic="بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"
              transliteration="Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa huwas-Sami'ul 'Alim"
              translation={'"In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing."'}
              source="Sunan Abi Dawud and Jami at-Tirmidhi."
            />
            <h3 className="font-display text-2xl">Dua for Protection from What Allah Created</h3>
            <DuaCard
              label="Protection from what Allah created"
              arabic="أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"
              transliteration="A'udhu bi kalimatillah it-tammati min sharri ma khalaq"
              translation={'"I seek refuge in the perfect words of Allah from the evil of what He has created."'}
              source="Sahih Muslim."
            />
            <h3 className="font-display text-2xl">Dua for Nazar (Evil Eye) — For Yourself and Your Children</h3>
            <p className="leading-[1.7]">{`"Nazar" means the evil eye — harm that comes through envy or an admiring look. The dua for it is a dua of refuge, taught by the Prophet (ﷺ), who used to seek refuge for his grandsons Hasan and Husain (ra) with these words.`}</p>
            <p className="font-medium">For a child (singular):</p>
            <DuaCard
              label="For a child"
              arabic="أُعِيذُكَ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ"
              transliteration="U'idhuka bi kalimatillah it-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah"
              translation={'"I seek refuge for you in the perfect words of Allah, from every devil and poisonous creature, and from every evil eye."'}
              source="Sahih al-Bukhari."
            >
              <p>
                {`For two children, say `}
                <em>U&apos;idhukuma</em>
                {` instead of `}
                <em>U&apos;idhuka</em>
                .
              </p>
            </DuaCard>
            <p className="leading-[1.7]">
              <strong>For yourself,</strong>
              {` use the `}
              <em>A&apos;udhu bi kalimatillah</em>
              {` dua above. Protection in Islam is not about amulets or charms — it is about these words, said with belief, morning and evening. That is the difference between a Masnoon dua and a superstition, and it is worth stating clearly: if someone sells you a "protection" object, that is not what the Prophet (ﷺ) taught.`}
            </p>
            <ToTop />
          </Section>

          <Section id="success" number="09" title="Duas for Success, Studying and Exams">
            <p className="leading-[1.7]">{`"dua for success" (1,900), "dua for exam success" (880), "dua for success in examination" (880) and "dua for studying" (1,000) are one cluster: people who want Allah's help with learning and with the test in front of them. Give them three duas, each for a different moment.`}</p>
            <h3 className="font-display text-2xl">1. Dua for Success in This World and the Next</h3>
            <DuaCard
              label="Good in this world and the next"
              arabic="رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"
              transliteration="Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar"
              translation={'"Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."'}
              source="Quran, Surah Al-Baqarah 2:201."
            >
              <p>This is the most comprehensive dua for success — it asks for good in both worlds, not just in the exam hall.</p>
            </DuaCard>
            <h3 className="font-display text-2xl">2. Dua for Knowledge — When Studying</h3>
            <DuaCard
              label="When studying"
              arabic="رَبِّ زِدْنِي عِلْمًا"
              transliteration="Rabbi zidni 'ilma"
              translation={'"My Lord, increase me in knowledge."'}
              source="Quran, Surah Ta-Ha 20:114."
            >
              <p>Two words. Say it before you open your books.</p>
            </DuaCard>
            <h3 className="font-display text-2xl">3. Dua When Something Feels Hard — Before the Exam</h3>
            <DuaCard
              label="Before the exam"
              arabic="اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا"
              transliteration="Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla"
              translation={'"O Allah, there is nothing easy except what You make easy, and You make the difficult easy if You wish."'}
              source="Reported in Sahih Ibn Hibban."
            >
              <p>{`Use it when the paper looks hard, or the topic will not stick. Pair it with Musa's dua above — one for knowledge, one for clear speech, one for ease.`}</p>
            </DuaCard>
            <p className="leading-[1.7]">
              <strong>A practical note:</strong>
              {` Dua does not replace studying. The Prophet (ﷺ) taught us to tie our camel first, then trust in Allah. Study, revise, sleep well — and make dua alongside it, not instead of it.`}
            </p>
            <ToTop />
          </Section>

          <Section id="hajat" number="10" title="Dua Hajat — Dua for a Need">
            <p className="leading-[1.7]">{`"Dua Hajat" (1,900/mo) means the dua for a need — when you have one specific thing you need from Allah, and you want a dua for that moment.`}</p>
            <DuaCard
              label="First part — learn this first"
              arabic="لَا إِلَهَ إِلَّا اللَّهُ الْحَلِيمُ الْكَرِيمُ سُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ الْعَظِيمِ"
              transliteration="La ilaha illallahul Halimul Karim, Subhanallahi Rabbil 'Arshil 'Azim"
              translation={'"There is no god but Allah, the Forbearing, the Generous. Glory be to Allah, Lord of the Mighty Throne."'}
              source="Sunan at-Tirmidhi and Sunan Ibn Majah."
            >
              <p>
                <strong>Full text:</strong>
                {` The complete Dua Hajat continues: "Alhamdu lillahi Rabbil 'alamin, as'aluka mujibati rahmatik, wa 'aza'ima maghfiratik, wal-ghanimata min kulli birr, was-salamata min kulli ithm, la tada' li dhanban illa ghafartah, wa la hamman illa farrajtah, wa la hajatan hiya laka ridan illa qadaytaha, ya Arhamar-Rahimin." — "I ask You for the things that bring Your mercy, and for the things that bring Your forgiveness, and for a share of every good, and safety from every sin. Leave no sin of mine unforgiven, no worry unrelieved, and no need that pleases You unfulfilled, O Most Merciful of the merciful."`}
              </p>
            </DuaCard>
            <p className="leading-[1.7]">
              <strong>How people use it:</strong>
              {` Many people pray two rak'ahs (Salat al-Hajah, the Prayer of Need) and then recite this dua. Scholars differ on the details of Salat al-Hajah — some consider the Hadith about it weak, others permit it as a general voluntary prayer followed by dua. If you are unsure, pray two rak'ahs of voluntary prayer and make your dua in your own words afterwards. The dua itself, and asking Allah for your need, is not in dispute.`}
            </p>
          </Section>

          <Section id="azan" number="11" title="Dua After Azan">
            <DuaCard
              label="Right after the Adhan finishes, before the Iqamah."
              arabic="اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ"
              transliteration="Allahumma Rabba hadhihid-da'watit-tammah, was-salatil-qaimah, ati Muhammadan al-wasilata wal-fadilah, wab'ath-hu maqaman mahmudan alladhi wa'adtah"
              translation={'"O Allah, Lord of this perfect call and the established prayer, grant Muhammad the Wasilah (a high rank in Paradise) and excellence, and raise him to the praised station that You promised him."'}
              source="Sahih al-Bukhari 614."
            >
              <p>{`The time between Adhan and Iqamah is one of the times dua is not rejected, according to Hadith — so after this dua, make your own dua too.`}</p>
            </DuaCard>
          </Section>

          <Section id="mosque" number="12" title="Duas for the Mosque — Entering and Leaving">
            <p className="leading-[1.7]">{`These four search phrases — "dua before entering the mosque" (1,600), "dua while entering mosque" (1,600), "dua enter mosque" (1,600) and "dua for entering the masjid" (1,300) — are one dua, searched four ways. The same is true for leaving the mosque. Give both, once each.`}</p>
            <h3 className="font-display text-2xl">Entering the Mosque</h3>
            <DuaCard
              label="As you step into the mosque, with your right foot first."
              arabic="اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"
              transliteration="Allahummaftah li abwaba rahmatik"
              translation={'"O Allah, open for me the doors of Your mercy."'}
              source="Sahih Muslim."
            >
              <p>{`The full form begins: "Bismillah, was-salatu was-salamu 'ala Rasulillah, Allahummaftah li abwaba rahmatik" — "In the name of Allah, and blessings and peace be upon the Messenger of Allah, O Allah, open for me the doors of Your mercy."`}</p>
            </DuaCard>
            <h3 className="font-display text-2xl">Leaving the Mosque</h3>
            <DuaCard
              label="Step out with your left foot first."
              arabic="اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ"
              transliteration="Allahumma inni as'aluka min fadlik"
              translation={'"O Allah, I ask You of Your bounty."'}
              source="Sahih Muslim."
            />
            <p className="leading-[1.7]">
              {`Notice the pair: you enter asking for Allah's `}
              <em>mercy</em>
              {`, and you leave asking for His `}
              <em>bounty</em>
              {` — mercy inside the mosque, provision outside it, in the world you return to.`}
            </p>
          </Section>

          <Section id="home" number="13" title="Duas for Home — Entering and Leaving">
            <h3 className="font-display text-2xl">Entering Your Home</h3>
            <DuaCard
              label="As you enter"
              arabic="بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا"
              transliteration="Bismillahi walajna, wa bismillahi kharajna, wa 'ala Allahi rabbina tawakkalna"
              translation={'"In the name of Allah we enter, and in the name of Allah we leave, and upon Allah, our Lord, we place our trust."'}
              source="Sunan Abi Dawud."
            >
              <p>{`The longer form begins: "Allahumma inni as'aluka khayral-mawlaji wa khayral-makhraji…" — "O Allah, I ask You for the good of entering and the good of leaving."`}</p>
              <p>{`As you enter, and greet the people inside with Salam — even if the house is empty, say Salam, as the angels are present.`}</p>
            </DuaCard>
            <h3 className="font-display text-2xl">Leaving Your Home</h3>
            <DuaCard
              label="When leaving your home"
              arabic="بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"
              transliteration="Bismillahi tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah"
              translation={'"In the name of Allah, I place my trust in Allah. There is no power and no strength except with Allah."'}
              source="Sunan Abi Dawud and Jami at-Tirmidhi."
            >
              <p>
                {`This is the same dua as the travel dua above — because leaving home `}
                <em>is</em>
                {` the start of every journey, short or long.`}
              </p>
            </DuaCard>
          </Section>

          <Section id="health" number="14" title="Duas for Pain, Health and Shifa">
            <p className="leading-[1.7]">{`"dua for the pain" (1,300), "dua for health" (880) and "dua for shifa" (880) are one cluster. Shifa means healing — and the dua for it is practical: it tells you exactly what to do with your hand.`}</p>
            <h3 className="font-display text-2xl">Dua for Pain — Place Your Hand Where It Hurts</h3>
            <DuaCard
              label="Place your hand where it hurts"
              arabic="بِسْمِ اللَّهِ (3 times) أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (7 times)"
              transliteration="Bismillah (3 times), A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir (7 times)"
              translation={'"In the name of Allah" (3 times). "I seek refuge with Allah and with His Power from the evil of what I feel and what I fear." (7 times)'}
              source="Sahih Muslim 2202."
            >
              <p>Place your hand on the place where you feel pain, say Bismillah three times, then say the second part seven times.</p>
            </DuaCard>
            <h3 className="font-display text-2xl">Dua for Shifa (Healing) — For Yourself or Someone Who Is Ill</h3>
            <DuaCard
              label="For yourself or someone who is ill"
              arabic="اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِ أَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا"
              transliteration="Allahumma Rabban-nas, adhhib il-ba's, ishfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama"
              translation={'"O Allah, Lord of the people, remove the hardship. Heal — You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind."'}
              source="Sahih al-Bukhari and Sahih Muslim."
            >
              <p>{`This is the dua the Prophet (ﷺ) would recite over a sick person. You can recite it for yourself, for a parent, or for anyone who is ill — and you should also seek medical treatment. Dua and medicine are not opposites; the Prophet (ﷺ) taught both.`}</p>
            </DuaCard>
            <ToTop />
          </Section>

          <Section id="forgiveness" number="15" title="Duas for Forgiveness, Marriage, the Deceased and Ramadan">
            <p className="leading-[1.7]">{`These four clusters have lower volume in the sheet (170 each for forgiveness, marriage and the deceased; 720 for Ramadan fasting), so they are given here as short, correct duas — each one will get a full pillar page later. Do not mistake short for unimportant.`}</p>
            <h3 className="font-display text-2xl">Dua for Forgiveness</h3>
            <DuaCard
              label="Seeking forgiveness"
              arabic="رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ"
              transliteration="Rabbana zalamna anfusana, wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin"
              translation={'"Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy on us, we will surely be among the losers."'}
              source="Quran, Surah Al-A'raf 7:23."
            >
              <p>
                {`— the dua of Adam (as) after he slipped. The shortest daily form is simply: `}
                <em>Astaghfirullah</em>
                {` — "I seek forgiveness from Allah." Say it 100 times a day, as the Prophet (ﷺ) did (Sahih al-Bukhari).`}
              </p>
            </DuaCard>
            <h3 className="font-display text-2xl">Dua for Marriage</h3>
            <DuaCard
              label="A good spouse and righteous children"
              arabic="رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا"
              transliteration="Rabbana hablana min azwajina wa dhurriyatina qurrata a'yunin, waj'alna lil-muttaqina imama"
              translation={'"Our Lord, grant us from our spouses and our offspring comfort for our eyes, and make us leaders for the righteous."'}
              source="Quran, Surah Al-Furqan 25:74."
            >
              <p>{`This is the dua for a good spouse and righteous children — not a dua for forcing a specific person to marry you. Make dua for goodness, and trust Allah's choice.`}</p>
            </DuaCard>
            <h3 className="font-display text-2xl">Dua for the Deceased</h3>
            <DuaCard
              label="For someone who has passed away"
              arabic="اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ"
              transliteration="Allahummaghfir lahu warhamhu, wa 'afihi wa'fu 'anhu"
              translation={'"O Allah, forgive him, have mercy on him, grant him well-being, and pardon him."'}
              source="Sahih Muslim."
            >
              <p>
                {`For a woman, say `}
                <em>laha</em>
                {` instead of `}
                <em>lahu</em>
                {`. This is the dua of the Janazah prayer, and you can also say it alone for anyone who has passed away.`}
              </p>
            </DuaCard>
            <h3 className="font-display text-2xl">Duas for Ramadan Fasting</h3>
            <p className="leading-[1.7]">{`The sheet shows low volume for "duas for ramadan fasting" (720) and "ramadan duas daily" (90) — but Ramadan is seasonal, and the volume spikes in the weeks before it. The dua at Iftar (breaking the fast) is:`}</p>
            <DuaCard
              label="At Iftar"
              arabic="ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ"
              transliteration="Dhahabaz-zama'u wabtallatil-'uruqu, wa thabatal-ajru in sha Allah"
              translation={'"The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills."'}
              source="Sunan Abi Dawud."
            />
            <p className="leading-[1.7]">
              {`For the full Ramadan adhkar and duas, see our `}
              <TextLink href="/ramadan-dhikr-guide">Ramadan Dhikr Guide</TextLink>
              .
            </p>
            <ToTop />
          </Section>

          <Section id="plan" number="16" title="Your 7-Day Daily Duas Plan (with the TasbihHub Counter)">
            <p className="leading-[1.7]">
              {`This is the part no competitor page has. Most dua pages are lists you read once and forget. A plan is something you `}
              <em>do</em>
              .
            </p>
            <p className="leading-[1.7]">
              {`Learn one dua a day, for seven days. Each evening, repeat the day's dua 3 times — and use the `}
              <TextLink href="/">TasbihHub counter</TextLink>
              {` to count, so you actually do it instead of just reading it.`}
            </p>
            <div className={`hidden md:block ${tableWrap}`} tabIndex={0} aria-label="7-day daily duas plan">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className={th}>Day</th>
                    <th className={th}>Learn this dua</th>
                    <th className={th}>When to say it</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.map((row, index) => (
                    <tr key={row[0]} className={index % 2 ? "bg-[var(--band)]/60" : undefined}>
                      {row.map((cell) => (
                        <td key={cell} className={td}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ol className="space-y-3 md:hidden">
              {plan.map((row) => (
                <li key={row[0]} className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-5">
                  <p className="font-display text-lg text-[var(--gold)]">{row[0]}</p>
                  <p className="mt-2 leading-[1.7]"><span className="ink">Learn this dua: </span>{row[1]}</p>
                  <p className="leading-[1.7]"><span className="ink">When to say it: </span>{row[2]}</p>
                </li>
              ))}
            </ol>
            <p className="leading-[1.7]">
              <strong>How to practise with the counter:</strong>
              {` Open the TasbihHub counter, set your target to 3, and repeat the day's dua 3 times. The next day, add the new dua and repeat yesterday's once. By Day 7 you will have 7 duas you can say without looking — and that is the point of this page. A dua you can say from memory is worth more than a list of 100 you have only read.`}
            </p>
            <div>
              <ButtonLink href="/" icon={<ArrowRight size={16} />}>
                Practise today&apos;s dua — open the counter
              </ButtonLink>
            </div>
            <ToTop />
          </Section>

          <Section id="faq" number="17" title="Frequently Asked Questions">
            <FaqAccordion
              items={[
                { question: faqs[0].question, answer: <p>{faqs[0].answer}</p> },
                {
                  question: faqs[1].question,
                  answer: (
                    <p>
                      {`The word "dua" comes from the Arabic root `}
                      <em>da&apos;a</em>
                      {`, meaning to call or to invite. In Islam it means calling on Allah. It is different from Salah (the five fixed daily prayers) and from Dhikr (remembering Allah with phrases like SubhanAllah). Dua is asking; Dhikr is remembering; Salah is the fixed prayer.`}
                    </p>
                  ),
                },
                {
                  question: faqs[2].question,
                  answer: (
                    <p>
                      {`No. Salah is the five daily prayers at fixed times, in a fixed form, in Arabic. Dua is free supplication — you can make it any time, in any place, in any language, in your own words or in the taught words from the Quran and Sunnah. You make dua `}
                      <em>inside</em>
                      {` Salah too, especially in Sujood, but dua is not limited to Salah.`}
                    </p>
                  ),
                },
                { question: faqs[3].question, answer: <p>{faqs[3].answer}</p> },
                { question: faqs[4].question, answer: <p>{faqs[4].answer}</p> },
                { question: faqs[5].question, answer: <p>{faqs[5].answer}</p> },
                { question: faqs[6].question, answer: <p>{faqs[6].answer}</p> },
                {
                  question: faqs[7].question,
                  answer: (
                    <p>
                      {`Yes — three work together: `}
                      <em>Rabbi zidni &apos;ilma</em>
                      {` ("My Lord, increase me in knowledge", Quran 20:114) when studying, `}
                      <em>Allahumma la sahla…</em>
                      {` ("O Allah, there is nothing easy except what You make easy") when it feels hard, and Musa's dua above for clear speech. Study as well — dua does not replace preparation.`}
                    </p>
                  ),
                },
                {
                  question: faqs[8].question,
                  answer: (
                    <p>
                      {`Say `}
                      <em>A&apos;udhu bi kalimatillah it-tammati min sharri ma khalaq</em>
                      {` for yourself, and for a child say `}
                      <em>U&apos;idhuka bi kalimatillah it-tammah, min kulli shaytanin wa hammah, wa min kulli &apos;aynin lammah</em>
                      {` (Sahih al-Bukhari). Protection in Islam is through these words, not through amulets or charms.`}
                    </p>
                  ),
                },
                { question: faqs[9].question, answer: <p>{faqs[9].answer}</p> },
              ]}
            />
          </Section>

          <Section id="sources" number="18" title="Sources and a Note on Accuracy">
            <div className="space-y-4 rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <p className="leading-[1.7]">
              <strong>Sources used for this page:</strong>
              {` The Holy Quran (Surah Al-Baqarah 2:186, 2:201; Surah Al-A'raf 7:23; Surah Ta-Ha 20:25–28, 20:114; Surah Al-Furqan 25:74; Surah Az-Zukhruf 43:13–14; Surah Ghafir 40:60); Sahih al-Bukhari (614, 2202 and others); Sahih Muslim (2202 and others); Sunan Abi Dawud; Jami at-Tirmidhi (3372 and others); Sunan Ibn Majah; Sahih Ibn Hibban; and `}
              <em>Hisn al-Muslim</em>
              {` (Fortress of the Muslim) by Sa'id ibn Ali ibn Wahf al-Qahtani, the standard collection of Masnoon duas.`}
            </p>
            <p className="leading-[1.7]">
              <strong>About TasbihHub:</strong>
              {` TasbihHub is written and maintained by Muhammad Suleman. It began as a free online Tasbih counter for daily Dhikr, and this Duas hub is part of expanding it into a complete guide to daily duas and adhkar for Muslims in Pakistan and in the West.`}
            </p>
            <p className="leading-[1.7]">
              <strong>A note, not a fatwa:</strong>
              {` This page shares duas from the Quran and authentic Hadith with their sources, so you can check them yourself. Where scholars differ — for example, on Salat al-Hajah, or on the exact wording of a dua that has more than one reported version — we have said so rather than presenting one view as the only view. For your own situation, especially for matters of worship and family, please consult your local imam or a qualified scholar.`}
            </p>
            </div>
            <ToTop />
          </Section>
        </div>
        <SideContents items={nav} />
      </div>
      </Container>
      <Container className="pb-16">
        <p className="leading-[1.7]">
          Looking for adhkar? Browse the <TextLink href="/adhkar">Adhkar hub</TextLink>
        </p>
        <p className="mt-4 leading-[1.7]">
          Want to write for TasbihHub? Read our <TextLink href="/write-for-us">Write for Us</TextLink> page.
        </p>
      </Container>
    </div>
  );
}
