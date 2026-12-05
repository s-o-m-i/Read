import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Five Pillars of Islam: Shahada, Salah, Zakat, Sawm & Hajj";
const description =
  "The five pillars of Islam — Shahada, Salah, Zakat, Sawm and Hajj — explained simply, with the hadith, the Quran verses, and what each pillar means.";
const canonical = "https://tasbihhub.com/guides/five-pillars-of-islam";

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
    question: "1. What are the five pillars of Islam?",
    answer: `Shahada (testimony of faith), Salah (five daily prayers), Zakat (obligatory almsgiving), Sawm (fasting in Ramadan) and Hajj (pilgrimage to Makkah). They come from the hadith "Islam is built on five" (Bukhari 8; Muslim 16).`,
  },
  {
    question: "2. What are the five pillars in order?",
    answer: `Shahada, Salah, Zakat, Sawm, Hajj. The hadith in Bukhari 8 lists Hajj before fasting, but Ibn 'Umar corrected the order to fasting before Hajj in Muslim 16.`,
  },
  {
    question: "3. What are the five pillars in Arabic?",
    answer: `Shahada (الشَّهَادَة), Salah (الصَّلَاة), Zakat (الزَّكَاة), Sawm (الصَّوْم), Hajj (الحَجّ). Together they are called *arkan al-Islam* (أَرْكَانُ الْإِسْلَام).`,
  },
  {
    question: `4. What does "arkan" mean?`,
    answer: `*Arkan* (أركان) is the plural of *rukn* — a pillar, support or cornerstone. The five pillars are the supports Islam stands on.`,
  },
  {
    question: "5. How many pillars are there in Islam?",
    answer: `Five — not four and not seven. Some people drop Hajj because it is conditional, and some mix the pillars with the six articles of faith. The answer is always five.`,
  },
  {
    question: "6. What is the difference between the five pillars and the six articles of faith?",
    answer: `The five pillars are acts of worship — what a Muslim does. The six articles of faith are beliefs — belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree. "Five pillars of faith" is a mix-up of the two.`,
  },
  {
    question: "7. What is the first pillar of Islam?",
    answer: `The Shahada — "I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah." It is the foundation of the other four.`,
  },
  {
    question: "8. What is the 5th pillar of Islam?",
    answer: `Hajj — the pilgrimage to Makkah in Dhu al-Hijjah, once in a lifetime, for those who are physically and financially able (Quran 3:97).`,
  },
  {
    question: "9. Do you have to do all five pillars?",
    answer: `Shahada and Salah are for every sane adult Muslim. Zakat is only for those whose wealth reaches the nisab. Sawm is for healthy adults, with exemptions. Hajj is only for those who are able.`,
  },
  {
    question: "10. What if you cannot afford Hajj?",
    answer: `Then Hajj is not obligatory for you. The Quran says it is a duty "by people who are able to undertake it" (3:97). You are not sinful for missing what you cannot do.`,
  },
  {
    question: "11. What if you cannot pay Zakat?",
    answer: `Zakat is only due when your savings reach the nisab and stay there for a full lunar year. If your wealth is below the nisab, no Zakat is due — and giving voluntary sadaqah is still rewarded.`,
  },
  {
    question: "12. Where are the five pillars in the Quran?",
    answer: `The Quran commands each practice but does not number them as a list of five — the list comes from the hadith (Bukhari 8; Muslim 16). The Quran's commands: Shahada 47:19 and 48:29; Salah 2:43 and 4:103; Zakat 9:60 and 9:103; Sawm 2:183; Hajj 3:97.`,
  },
  {
    question: "13. What is the purpose of the five pillars?",
    answer: `They are the foundations of a Muslim's life: belief, discipline, generosity, self-control and unity. The Prophet ﷺ compared Islam to a building on five pillars — the structure does not stand without them.`,
  },
  {
    question: "14. What happens if you miss a pillar?",
    answer: `The pillars are obligations, and missing one deliberately is a serious matter — but the door of repentance is always open, and the missed act can usually be made up (missed fasts, missed prayers, unpaid Zakat). Hajj can be done later in life when able. Ask a qualified scholar for your situation.`,
  },
  {
    question: "15. Can you become Muslim by saying the Shahada?",
    answer: `Yes — sincerely believing it in the heart and saying it with the tongue is how a person enters Islam. There is no ceremony and no intermediary: the Shahada itself is the entry.`,
  },
];

/** Plain-text version for the FAQPage schema: the draft's markdown markers removed, wording unchanged. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const toc = [
  { id: "the-hadith", label: `The hadith — "Islam is built on five"` },
  { id: "the-five-pillars-at-a-glance", label: "The five pillars at a glance" },
  { id: "shahada", label: "1. Shahada — the testimony of faith" },
  { id: "salah", label: "2. Salah — the five daily prayers" },
  { id: "zakat", label: "3. Zakat — giving a portion of wealth" },
  { id: "sawm", label: "4. Sawm — fasting in Ramadan" },
  { id: "hajj", label: "5. Hajj — the pilgrimage to Makkah" },
  { id: "why-five-pillars", label: "Why five pillars — and why they matter" },
  { id: "five-pillars-vs-six-articles", label: "Five pillars vs six articles of faith — the confusion" },
  { id: "the-pillars-in-your-life", label: "The pillars in your day, your year and your life" },
  { id: "learn-the-five-pillars-in-7-days", label: "Learn the five pillars in 7 days" },
  { id: "10-common-mistakes", label: "10 common mistakes about the five pillars" },
  { id: "authenticity-and-grading", label: "Authenticity & grading" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
  { id: "closing-note", label: "Closing note" },
] as const;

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
    acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
  })),
};

/** Inline renderer for the draft's text: **bold**, *italic*, [link](/href) and the ﷺ symbol. */
function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\([^)]+\)|ﷺ)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part === "ﷺ") {
          return (
            <span key={index} className="font-arabic" dir="rtl" lang="ar">
              {"ﷺ"}
            </span>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={index}><Rich text={part.slice(2, -2)} /></strong>;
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

function Ol({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ol>
  );
}

function ArabicBlock({ text }: { text: string }) {
  return (
    <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 not-italic">
      <div className="flex items-start justify-between gap-4">
        <p className="font-arabic ink min-w-0 flex-1 text-3xl leading-[2.15] sm:text-4xl" dir="rtl" lang="ar">
          {text}
        </p>
        <CopyButton text={text} />
      </div>
    </blockquote>
  );
}

function TransliterationBlock({ text }: { text: string }) {
  return (
    <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 not-italic">
      <div className="flex items-start justify-between gap-4">
        <p className="ink min-w-0 flex-1 text-lg italic leading-relaxed">{text}</p>
        <CopyButton text={text} />
      </div>
    </blockquote>
  );
}

function Translit({ text }: { text: string }) {
  return (
    <>
      <p>
        <strong>{"Transliteration:"}</strong>
      </p>
      <TransliterationBlock text={text} />
    </>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function ScrollTable({ label, minClass, children }: { label: string; minClass: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label={label}>
      <table className={`w-full border-collapse text-left text-sm ${minClass}`}>{children}</table>
    </div>
  );
}

function WordTable({ label, rows }: { label: string; rows: [string, string, string][] }) {
  return (
    <ScrollTable label={label} minClass="min-w-[40rem]">
      <thead>
        <tr>
          <th scope="col" className={th}>
            {"Arabic"}
          </th>
          <th scope="col" className={th}>
            {"Transliteration"}
          </th>
          <th scope="col" className={th}>
            {"Meaning"}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([arabic, transliteration, meaning], index) => (
          <tr key={index}>
            <td className={td}>
              <span className="font-arabic" dir="rtl" lang="ar">
                {arabic}
              </span>
            </td>
            <td className={td}>{transliteration}</td>
            <td className={td}>{meaning}</td>
          </tr>
        ))}
      </tbody>
    </ScrollTable>
  );
}

function TextTable({
  label,
  headers,
  rows,
  minClass = "min-w-[40rem]",
  arabicCols = [],
}: {
  label: string;
  headers: string[];
  rows: string[][];
  minClass?: string;
  arabicCols?: number[];
}) {
  return (
    <ScrollTable label={label} minClass={minClass}>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} scope="col" className={th}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index} className={td}>
                {arabicCols.includes(index) ? (
                  <span className="font-arabic" dir="rtl" lang="ar">
                    {cell}
                  </span>
                ) : (
                  <Rich text={cell} />
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </ScrollTable>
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

export default function FivePillarsOfIslamPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Guides", href: "/guides" }, { name: "Five Pillars of Islam" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/guides">← All Guides</TextLink>
      </p>
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Five Pillars of Islam: Shahada, Salah, Zakat, Sawm & Hajj"}</h1>
        <p className="leading-[1.7]">
          <em>{"Written and maintained by Muhammad Suleman."}</em>
        </p>
        <P
          t={`The five pillars of Islam — in Arabic, *arkan al-Islam* (أَرْكَانُ الْإِسْلَام), the "pillars" or "supports" of Islam — are the five acts every Muslim builds their faith on:`}
        />
        <Ol
          items={[
            `**Shahada** — the testimony of faith: there is no god but Allah, and Muhammad ﷺ is His Messenger.`,
            `**Salah** — the five daily prayers.`,
            `**Zakat** — giving a fixed portion of wealth to those in need, every year.`,
            `**Sawm** — fasting from dawn to sunset in Ramadan.`,
            `**Hajj** — the pilgrimage to Makkah, once in a lifetime, for those who are able.`,
          ]}
        />
        <P
          t={`The list comes from the Prophet ﷺ himself, who compared Islam to a building standing on five pillars. This page explains each pillar simply — what it is, where it comes from in the Quran and hadith, and what it looks like in a Muslim's life — and clears up the confusions: there are five pillars, not four and not seven, and the "five pillars of faith" is a mix-up with the six articles of faith.`}
        />
      </header>
      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="the-hadith" title={`The hadith — "Islam is built on five"`}>
        <P t={`'Abdullah ibn 'Umar reported that the Prophet ﷺ said:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ"} />
        <Translit text={"Buniyal-islamu 'ala khams: shahadati an la ilaha illallahu wa anna Muhammadan Rasulullah, wa iqamis-salah, wa ita'iz-zakah, wal-hajj, wa sawmi Ramadan"} />
        <P t={`**Translation:**`} />
        <P t={`"Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving zakat, Hajj, and fasting Ramadan."`} />
        <P t={`**Source:** Sahih al-Bukhari 8; Sahih Muslim 16.`} />
        <WordTable
          label={`"Islam is built on five" — word by word`}
          rows={[
            ["بُنِيَ", "buniya", "was built"],
            ["الإِسْلاَمُ", "al-islamu", "Islam"],
            ["عَلَى خَمْسٍ", "'ala khamsin", "upon five"],
            ["شَهَادَةِ", "shahadati", "the testimony of"],
            ["أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ", "an la ilaha illallah", "that there is no god but Allah"],
            ["وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ", "wa anna Muhammadan Rasulullah", "and that Muhammad is the Messenger of Allah"],
            ["وَإِقَامِ الصَّلاَةِ", "wa iqamis-salah", "and establishing the prayer"],
            ["وَإِيتَاءِ الزَّكَاةِ", "wa ita'iz-zakah", "and giving zakat"],
            ["وَالْحَجِّ", "wal-hajj", "and Hajj"],
            ["وَصَوْمِ رَمَضَانَ", "wa sawmi Ramadan", "and fasting Ramadan"],
          ]}
        />
        <P t={`The scholars explain the image: Islam is like a well-built structure, and the five pillars are the firm foundations that bear its weight. The structure cannot stand firmly without them, and everything else in Islam — good character, honesty, mercy, justice — is the completion of the building, not a replacement for its pillars.`} />
        <P t={`**One detail about the order.** The hadith as recorded in Bukhari 8 lists Hajj before fasting. But in Sahih Muslim 16, when a listener repeated the list with Hajj before fasting, Ibn 'Umar corrected him: the Prophet's ﷺ order was fasting Ramadan before Hajj. The order taught everywhere is the one in this guide: **Shahada, Salah, Zakat, Sawm, Hajj.**`} />
        <P t={`The same five appear in the famous Hadith of Gabriel, when Jibril asked the Prophet ﷺ "What is Islam?" and he answered: "Islam is that you testify that there is no god but Allah and that Muhammad is the Messenger of Allah, establish the prayer, give zakat, fast Ramadan, and make pilgrimage to the House if you are able to find a way to it." (Sahih Muslim 8; Sahih al-Bukhari 50.) That version adds the condition on Hajj — *if you are able* — which is why Hajj is the only pillar that is not required of everyone.`} />
        <P t={`The pillars fall into four kinds, as the scholars note: the Shahada is of the heart and the tongue; Salah and Sawm are physical; Zakat is financial; Hajj is both physical and financial. Together they cover belief, body, wealth, time and life.`} />
      </Section>

      <Section id="the-five-pillars-at-a-glance" title="The five pillars at a glance">
        <TextTable
          label="The five pillars at a glance"
          minClass="min-w-[64rem]"
          headers={["#", "Pillar", "Arabic", "Meaning", "What it is", "How often", "Who"]}
          arabicCols={[2]}
          rows={[
            ["1", "Shahada", "الشَّهَادَة", "Testimony", "Declaring there is no god but Allah and Muhammad ﷺ is His Messenger", "Once to enter Islam, lived every day", "Every Muslim"],
            ["2", "Salah", "الصَّلَاة", "Prayer", "Five prayers a day, facing the Qibla", "Five times daily", "Every sane adult Muslim"],
            ["3", "Zakat", "الزَّكَاة", "Purification, growth", "Giving 2.5% of qualifying wealth to the needy", "Once a year", "Muslims whose wealth reaches the nisab"],
            ["4", "Sawm", "الصَّوْم", "Fasting", "No food, drink or marital relations from dawn to sunset", "Every Ramadan", "Healthy adult Muslims"],
            ["5", "Hajj", "الحَجّ", "Pilgrimage", "The rites in and around Makkah", "Once in a lifetime", "Muslims who are physically and financially able"],
          ]}
        />
      </Section>

      <Section id="shahada" title="1. Shahada — the testimony of faith">
        <P t={`The first pillar is the foundation of the other four. A Muslim becomes a Muslim by believing it in the heart and saying it with the tongue:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ"} />
        <Translit text={"Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan Rasulullah"} />
        <P t={`**Translation:**`} />
        <P t={`"I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah."`} />
        <P t={`The short form, the Kalimah Tayyibah, is: *"La ilaha illallahu Muhammadur Rasulullah"* — "There is no god but Allah; Muhammad is the Messenger of Allah."`} />
        <P t={`The Shahada has two halves, and both matter:`} />
        <Ul
          items={[
            `**Negation — *la ilaha*:** "There is no god." A complete rejection of every false god, idol and partner. The Quran says: "So know that there is no god but Allah" (Quran 47:19), and "Allah witnesses that there is no deity except Him" (Quran 3:18).`,
            `**Affirmation — *illallah*:** "Except Allah." All worship, obedience and trust belong to the One Creator alone. And the second half — "Muhammad is the Messenger of Allah" (Quran 48:29) — means following his teaching and his example, not only believing in him.`,
          ]}
        />
        <P t={`Saying the words without belief is not the Shahada, and belief without saying them is incomplete: the pillar is the two together — the heart believes it, the tongue declares it, and the life follows it. That is why it is the first pillar and why it is repeated in every prayer, in the adhan, and at the start and end of a Muslim's life — whispered into a newborn's ear, and the words a dying person hopes to say last.`} />
      </Section>

      <Section id="salah" title="2. Salah — the five daily prayers">
        <P t={`Salah is the second pillar and the most frequent: five prayers every day, at set times, facing the Qibla. The Quran commands it again and again — "Establish the prayer and give zakah" (Quran 2:43) — and says: "Indeed, prayer has been decreed upon the believers a decree of specified times" (Quran 4:103). Before each prayer, the Muslim performs wudu, the ritual washing (Quran 5:6).`} />
        <TextTable
          label="The five daily prayers"
          headers={["Prayer", "Arabic", "Fard rak'ahs", "Time"]}
          arabicCols={[1]}
          rows={[
            ["Fajr", "الفجر", "2", "From true dawn until sunrise"],
            ["Dhuhr", "الظهر", "4", "After the sun passes its highest point"],
            ["Asr", "العصر", "4", "Afternoon, until before sunset"],
            ["Maghrib", "المغرب", "3", "Just after sunset"],
            ["Isha", "العشاء", "4", "Night, after dark"],
          ]}
        />
        <P t={`The five prayers come from the hadith: a Bedouin asked the Prophet ﷺ about Islam, and he said: "Five prayers in a day and night" (Sahih al-Bukhari 46; Sahih Muslim 11). Each prayer is recited in Arabic and consists of Quran — Surah al-Fatiha at minimum — with bowing and prostration. Personal duas can be made in one's own language at any time.`} />
        <P t={`Salah is the direct link between Allah and His servant, five times a day: it breaks the day into five pauses for remembrance, and it is the first deed a person will be asked about on the Day of Judgement. The dua made after the prayer is in the [Dua after Salah](/duas/dua-after-salah) guide, and the morning and evening adhkar that frame the day are in [Morning Adhkar](/adhkar/morning-adhkar) and [Evening Adhkar](/adhkar/evening-adhkar).`} />
      </Section>

      <Section id="zakat" title="3. Zakat — giving a portion of wealth">
        <P t={`Zakat is not charity in the loose sense — it is owed. The word means purification and growth: giving it purifies the wealth and the heart from greed. Allah says: "Take from their wealth a charity to purify them and make them grow in goodness" (Quran 9:103).`} />
        <P t={`**How much:** one fortieth — **2.5%** — of qualifying savings, paid once a year after the wealth has been held for a full lunar year (Sunan Abi Dawud 1572, sahih per al-Albani). **Who pays:** an adult Muslim whose savings reach the **nisab** — roughly 85 grams of gold or 595 grams of silver in value (Sunan Abi Dawud 1573, sahih per al-Albani; our [Zakat calculator](/zakat-calculator) uses 87.48 g of gold and 612.36 g of silver, the other weight standard — the exact figures vary slightly by the standard used, so check the calculator for your wealth). **Who receives it:** the eight categories Allah names in the Quran — "Zakat is only for the poor, the needy, those employed to collect it, those whose hearts are to be reconciled, for freeing captives, for those in debt, in the cause of Allah, and for the stranded traveller" (Quran 9:60).`} />
        <P t={`Zakat is different from sadaqah, voluntary charity: sadaqah is given whenever and however much a person wishes, to anyone; Zakat is a fixed duty, at a fixed rate, to fixed categories, once a year. Both are encouraged — but only Zakat is a pillar. Work out what you owe with the [Zakat calculator](/zakat-calculator).`} />
      </Section>

      <Section id="sawm" title="4. Sawm — fasting in Ramadan">
        <P t={`Sawm is fasting from true dawn to sunset during Ramadan, the ninth month of the Islamic calendar: no food, no drink, and no marital relations, with the intention of worship. Allah says: "O you who believe, fasting is prescribed for you as it was prescribed for those before you, that you may attain taqwa" (Quran 2:183). The fast is not only about hunger — it is training in self-control, gratitude, and nearness to Allah, and a reminder of the needy.`} />
        <P t={`The fast begins at true dawn and ends at sunset with iftar. The full guide to the month — the iftar dua, the suhoor niyyah, and the night of Laylatul Qadr — is in [Dua for Ramadan](/duas/dua-for-ramadan), [Dua for Iftar](/duas/dua-for-iftar), [Dua for Suhoor](/duas/dua-for-suhoor) and [Dua for Laylatul Qadr](/duas/dua-for-laylatul-qadr). The month ends with Eid al-Fitr.`} />
        <P t={`Fasting is for healthy adult Muslims. Those who cannot fast — the ill, travellers, pregnant and nursing women, the elderly who cannot bear it — are exempt, and missed fasts are usually made up later or, for those who cannot ever fast, compensated by feeding a poor person for each day. The details are for a qualified scholar; the principle is that Allah does not burden a soul beyond what it can bear.`} />
      </Section>

      <Section id="hajj" title="5. Hajj — the pilgrimage to Makkah">
        <P t={`Hajj is the pilgrimage to Makkah in the month of Dhu al-Hijjah, once in a lifetime, for every Muslim who is physically and financially able. Allah says: "And pilgrimage to the House is a duty owed to Allah by people who are able to undertake it" (Quran 3:97). The Prophet ﷺ said: "Whoever performs Hajj for Allah's pleasure and does not have sexual relations with his wife, and does not do evil or sins, then he will return [after Hajj] as a newborn baby [pure and free from sins]" (Sahih al-Bukhari 1521).`} />
        <P t={`The rites, in brief: entering ihram (the simple white garments), tawaf (circling the Ka'bah seven times), sa'i (walking seven times between Safa and Marwah, remembering Hajar's search for water), the day of Arafat (standing in prayer on the plain of Arafat — the heart of Hajj), the night at Muzdalifah, and the stoning at Mina. The pilgrimage closes with Eid al-Adha, the Festival of Sacrifice, remembering Ibrahim's willingness to sacrifice his son.`} />
        <P t={`Hajj is the only pillar that is conditional on ability — and it is once in a lifetime, not every year. During Hajj, kings and labourers wear the same simple garments and perform the same rites: no one is above anyone else before Allah.`} />
      </Section>

      <Section id="why-five-pillars" title="Why five pillars — and why they matter">
        <P t={`The five pillars are the foundations of Islamic practice, not an exhaustive list of everything Islam teaches. The same religion that commands worship also teaches sincerity, mercy, justice, honesty, responsibility and good character. The pillars are the structure; the character is what fills it.`} />
        <P t={`Each pillar trains something different:`} />
        <TextTable
          label="What each pillar trains"
          headers={["Pillar", "What it trains"]}
          rows={[
            ["Shahada", "Belief — who you worship and who you follow"],
            ["Salah", "Discipline — five pauses a day, every day, for life"],
            ["Zakat", "Generosity — wealth is a trust, and the poor have a share in it"],
            ["Sawm", "Self-control — mastery over hunger, thirst and desire"],
            ["Hajj", "Unity and sacrifice — one journey, one ummah, one Lord"],
          ]}
        />
        <P t={`Together they cover the whole of a Muslim's life: belief in the heart, prayer with the body, giving with the wealth, fasting with time, and pilgrimage with the whole self. A building with all five pillars stands; a building missing one is weak. That is the purpose the Quran and the hadith give them — not five disconnected rituals, but one life of submission to Allah.`} />
      </Section>

      <Section id="five-pillars-vs-six-articles" title="Five pillars vs six articles of faith — the confusion">
        <P t={`The most common mix-up in this topic is between the **five pillars of Islam** and the **six articles of faith**. They are different things:`} />
        <TextTable
          label="Five pillars of Islam vs six articles of faith"
          minClass="min-w-[48rem]"
          headers={["", "Five pillars of Islam (Arkan al-Islam)", "Six articles of faith (Arkan al-Iman)"]}
          rows={[
            ["What they are", "Acts of worship — what a Muslim *does*", "Beliefs — what a Muslim *believes*"],
            ["Number", "Five", "Six"],
            ["The list", "Shahada, Salah, Zakat, Sawm, Hajj", "Belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree (qadar)"],
            ["Source", "Bukhari 8; Muslim 16", "The Hadith of Gabriel (Muslim 8)"],
            ["Search term people use", `"5 pillars of islam", "5 pillars of faith"`, `"six articles of faith", "arkan al-iman"`],
          ]}
        />
        <P t={`So "five pillars of faith" (1,000/mo in search) is a mix-up: the pillars belong to **Islam** (practice), and **faith** (iman) has six articles, not five. And there are no "seven pillars" — the "7 pillars of Islam" searches come from the same confusion (some people count the six articles plus something else, or mix in the five daily prayers). The answer is always five.`} />
        <P t={`**Who must do the pillars?** Shahada and Salah are for every sane adult Muslim. Zakat is only for those whose wealth reaches the nisab. Sawm is for healthy adults, with exemptions for illness, travel, pregnancy, nursing and old age. Hajj is only for those physically and financially able — once in a lifetime. Children are trained in the pillars as they grow; the obligation itself begins at adulthood. The details of every exemption are for a qualified scholar, but the principle is fixed: Allah does not burden a soul beyond what it can bear.`} />
      </Section>

      <Section id="the-pillars-in-your-life" title="The pillars in your day, your year and your life">
        <TextTable
          label="The pillars in your day, your year and your life"
          headers={["When", "Pillar", "What it looks like"]}
          rows={[
            ["Every day", "Shahada", "Said in every prayer, in the adhan, in the tashahhud — the belief behind everything"],
            ["Every day", "Salah", "Fajr, Dhuhr, Asr, Maghrib, Isha — five pauses that break the day into worship"],
            ["Every year", "Zakat", "Calculated once a year on savings above the nisab — use the [Zakat calculator](/zakat-calculator)"],
            ["Every year", "Sawm", "Ramadan — one month of fasting, ending in Eid al-Fitr"],
            ["Once in a lifetime", "Hajj", "Dhu al-Hijjah in Makkah, if you are able — ending in Eid al-Adha"],
          ]}
        />
      </Section>

      <Section id="learn-the-five-pillars-in-7-days" title="Learn the five pillars in 7 days">
        <Ul
          items={[
            `**Day 1:** Memorise the five names in order — Shahada, Salah, Zakat, Sawm, Hajj — and their Arabic names.`,
            `**Day 2:** Learn the Shahada by heart, with its meaning: the two halves, negation and affirmation.`,
            `**Day 3:** Learn the five prayers by name and time — Fajr 2, Dhuhr 4, Asr 4, Maghrib 3, Isha 4.`,
            `**Day 4:** Learn what Zakat is — 2.5%, the nisab, the eight categories — and work out your own Zakat on the [calculator](/zakat-calculator).`,
            `**Day 5:** Learn the Ramadan fast — Quran 2:183, dawn to sunset, and the iftar and suhoor duas.`,
            `**Day 6:** Learn what Hajj is — the rites in brief, and that it is once in a lifetime if you are able.`,
            `**Day 7:** Learn the difference between the five pillars and the six articles of faith — then teach one person the five pillars in order.`,
          ]}
        />
      </Section>

      <Section id="10-common-mistakes" title="10 common mistakes about the five pillars">
        <Ol
          items={[
            `**"There are seven pillars."** There are five. The "seven" comes from mixing the pillars with the six articles of faith, or with the five daily prayers. The answer is always five.`,
            `**"There are four pillars."** Also wrong — five. Some people drop Hajj because it is conditional, but it is still a pillar: it is required of those who are able.`,
            `**"Five pillars of faith."** A mix-up. The pillars belong to **Islam** (practice); **faith** (iman) has six articles. Say "five pillars of Islam" and "six articles of faith".`,
            `**Swapping Sawm and Zakat.** Some teaching sites list "Sawm (charity)" and "Zakat (fasting)" — backwards. Sawm is fasting; Zakat is giving. The order is Shahada, Salah, **Zakat, Sawm**, Hajj.`,
            `**Hajj every year.** Hajj is once in a lifetime for those who are able. Going again is voluntary, not required.`,
            `**Zakat is just charity.** Zakat is a fixed duty — 2.5%, once a year, to fixed categories. Sadaqah is voluntary charity, whenever and however much you wish. Both are good; only one is a pillar.`,
            `**The Shahada is just words.** Saying it without belief is not the Shahada, and belief without saying it is incomplete. The pillar is the two together — heart, tongue and life.`,
            `**Friday prayer alone counts as Salah.** The Friday prayer replaces Dhuhr on Friday, but the five daily prayers are still obligatory every day. One prayer a week is not the pillar.`,
            `**Fasting is only about food.** The fast is from dawn to sunset, but its purpose is taqwa — God-consciousness (Quran 2:183). A fast of the stomach without a fast of the tongue and the eyes misses the point.`,
            `**The pillars are optional extras.** They are the foundations, not the decoration. The Prophet ﷺ compared Islam to a building on five pillars — a building without them does not stand.`,
          ]}
        />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & grading">
        <Ul
          items={[
            `**The five pillars hadith** — Sahih al-Bukhari 8; Sahih Muslim 16 (Ibn 'Umar). The order fasting-before-Hajj is corrected by Ibn 'Umar himself in Muslim 16.`,
            `**The Hadith of Gabriel** — Sahih Muslim 8; Sahih al-Bukhari 50 (Umar ibn al-Khattab). Adds "if you are able" for Hajj; also the source of the six articles of faith.`,
            `**Shahada in the Quran** — Quran 47:19 ("So know that there is no god but Allah"); Quran 48:29 ("Muhammad is the Messenger of Allah"); Quran 3:18.`,
            `**Salah commanded** — Quran 2:43 ("Establish the prayer and give zakah"); Quran 4:103 ("prayer has been decreed upon the believers a decree of specified times"); Quran 11:114; Quran 5:6 (wudu).`,
            `**Five prayers a day** — Sahih al-Bukhari 46; Sahih Muslim 11 (the Bedouin asking about Islam: "Five prayers in a day and night").`,
            `**Zakat rate** — 2.5%, one fortieth: Sunan Abi Dawud 1572, sahih per al-Albani. Nisab: Sunan Abi Dawud 1573, sahih per al-Albani. Eight categories: Quran 9:60. "Take from their wealth": Quran 9:103.`,
            `**Fasting prescribed** — Quran 2:183. Fasting in Ramadan is a pillar: IslamQA, citing Bukhari 8 and Muslim 16.`,
            `**Hajj obligatory if able** — Quran 3:97. Return like a newborn: Sahih al-Bukhari 1521; Sahih Muslim 1350 (Abu Hurayrah).`,
            `**"Over two million go to Makkah each year"** — a dated figure from the top-ranking competitor page; this guide gives no crowd number, because it changes every year.`,
            `**"Seven pillars" / "four pillars"** — no basis; there are five.`,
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

      <Section id="closing-note" title="Closing note">
        <P t={`The five pillars are simple to list and a lifetime to live: one testimony, five prayers a day, a portion of wealth every year, one month of fasting, and one journey if you are able. They are the foundations — and everything else in Islam, from good character to mercy to justice, is the building that stands on them. Learn them in order, teach them to your children in order, and let them shape the day, the year and the life. The tools and duas that go with them are here on TasbihHub: the [Zakat calculator](/zakat-calculator), [Dua for Ramadan](/duas/dua-for-ramadan), [Dua for Iftar](/duas/dua-for-iftar), [Dua for Suhoor](/duas/dua-for-suhoor), [Dua for Laylatul Qadr](/duas/dua-for-laylatul-qadr), [Dua after Salah](/duas/dua-after-salah), [Sayyidul Istighfar](/duas/sayyidul-istighfar), [Morning Adhkar](/adhkar/morning-adhkar), [all duas](/duas) and [all tools](/tools).`} />
      </Section>

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/guides">← All Guides</TextLink>
      </p>
    </PageShell>
  );
}
