import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Laylatul Qadr: Arabic, Transliteration & Meaning";
const description =
  "The dua for Laylatul Qadr in Arabic with transliteration and translation — Aisha's dua, when the night falls, its signs, and how to spend it.";
const canonical = "https://tasbihhub.com/duas/dua-for-laylatul-qadr";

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
    question: "1. What is the dua for Laylatul Qadr?",
    answer: `"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni" — "O Allah, You are Pardoning and You love to pardon, so pardon me" (Tirmidhi 3513; Ibn Majah 3850, sahih).`,
  },
  {
    question: `2. Should I say "karim" in the dua?`,
    answer: `The wording passed down is without it. *Karim* appears in some printed versions of at-Tirmidhi, but al-Albani explained it was probably added by a copyist and has no basis in the early sources (IslamQA 260806). Say it without *karim*.`,
  },
  {
    question: "3. When is Laylatul Qadr?",
    answer: `On one of the odd nights of the last ten nights of Ramadan — the 21st, 23rd, 25th, 27th or 29th (Bukhari 2017). Nobody knows for certain which one.`,
  },
  {
    question: "4. Is it always the 27th night?",
    answer: `No. The 27th has the strongest single evidence (Ubayy ibn Ka'b swore it, Muslim 762a), but in one year it was the 21st (Bukhari 2016), and other authentic reports point to the 23rd and 25th. Seek it in all the odd nights.`,
  },
  {
    question: "5. What are the signs of Laylatul Qadr?",
    answer: `The clearest is the sun rising the next morning white, without rays (Muslim 762a). Also the moon like half a plate (Muslim 1170) and a calm night, neither hot nor cold (Ibn Khuzaymah 2192). The signs appear afterwards — they cannot tell you which night to worship.`,
  },
  {
    question: "6. How many times should I recite the dua?",
    answer: `No hadith fixes a count. Repeat it as often as you like, with your heart present. Ignore pages that say "300–1,000 times" — that number has no source.`,
  },
  {
    question: "7. What should I do on Laylatul Qadr?",
    answer: `Pray taraweeh and tahajjud, recite Quran (especially Surah al-Qadr and Surah al-Ikhlas), say Aisha's dua and Sayyidul Istighfar, make your own dua, and give sadaqah. There is no fixed ritual.`,
  },
  {
    question: "8. What is Laylatul Qadr better than?",
    answer: `A thousand months — 83 years and 4 months of worship (Quran 97:3). One night of sincere worship is better than a lifetime.`,
  },
  {
    question: "9. What happens on Laylatul Qadr?",
    answer: `The Quran was sent down (97:1), the angels and Jibril descend (97:4), and every wise matter for the coming year is decreed (44:4). It is peace until dawn (97:5).`,
  },
  {
    question: "10. Can women worship on Laylatul Qadr during menstruation?",
    answer: `Yes — prayer and fasting are not done in that state, but dua, dhikr, istighfar, listening to Quran and giving sadaqah are all open. The night is not only for those who can pray.`,
  },
  {
    question: "11. What if I miss Laylatul Qadr?",
    answer: `Worship all ten nights and you cannot miss it. If you slept through one odd night, the next odd night may be the one — and the even nights of the last ten are still among the best nights of the year.`,
  },
  {
    question: "12. Is my dua guaranteed to be accepted on Laylatul Qadr?",
    answer: `No — dua is hoped for, not guaranteed. The hadith promises forgiveness for the one who stands with faith and hope for reward (Bukhari 2014). Ask with hope, and leave the answer to Allah.`,
  },
  {
    question: "13. Should I do i'tikaf?",
    answer: `If you can, yes — it is the surest way to catch the night (Bukhari 2025). If you cannot stay in the mosque, worship at home through the night; the reward is for the worship, not the location.`,
  },
  {
    question: "14. What is the difference between 'afw and maghfirah?",
    answer: `Maghfirah covers the sin; 'afw erases it completely, even from the record. That is why the dua of the night asks for 'afw — complete pardon.`,
  },
  {
    question: "15. When is Laylatul Qadr in 2027?",
    answer: `Expected: the odd nights begin on the evenings of Saturday 27 February (21st), Monday 1 March (23rd), Wednesday 3 March (25th), Friday 5 March (27th) and Sunday 7 March (29th) — if Ramadan begins on Monday 8 February 2027. The moon sighting decides, so the dates may shift by a day.`,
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
  { id: "the-dua-for-laylatul-qadr", label: "The dua for Laylatul Qadr" },
  { id: "surah-al-qadr", label: "Surah al-Qadr — the whole surah, word by word" },
  { id: "when-is-laylatul-qadr", label: "When is Laylatul Qadr?" },
  { id: "the-signs-of-laylatul-qadr", label: "The signs of Laylatul Qadr — what the authentic hadith say" },
  { id: "how-the-prophet-spent-the-last-ten-nights", label: "How the Prophet ﷺ spent the last ten nights" },
  { id: "how-to-spend-the-night", label: "How to spend the night" },
  { id: "the-reward", label: "The reward" },
  { id: "what-if-you-miss-it", label: "What if you miss it?" },
  { id: "at-a-glance", label: "At a glance" },
  { id: "your-last-ten-nights", label: "Your last ten nights — a plan" },
  { id: "10-common-mistakes-on-laylatul-qadr", label: "10 common mistakes on Laylatul Qadr" },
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

function TextTable({ label, headers, rows }: { label: string; headers: string[]; rows: string[][] }) {
  return (
    <ScrollTable label={label} minClass="min-w-[40rem]">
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
                <Rich text={cell} />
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

export default function DuaForLaylatulQadrPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Laylatul Qadr" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Laylatul Qadr: Arabic, Transliteration & Meaning"}</h1>
        <p className="leading-[1.7]">
          <em>{"Written and maintained by Muhammad Suleman."}</em>
        </p>
        <P
          t={`The dua for Laylatul Qadr is the one the Prophet ﷺ taught his wife 'A'ishah when she asked him: "If I find Laylatul Qadr, what should I say?" He said: **"Say: Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni — O Allah, You are Pardoning and You love to pardon, so pardon me."** (Jami' at-Tirmidhi 3513; Sunan Ibn Majah 3850, sahih.) That is the whole dua — four words of Arabic, and the single most recommended supplication for the night.`}
        />
        <P
          t={`Laylatul Qadr is the Night of Decree, the night the Quran was sent down, and Allah calls it **better than a thousand months** (Quran 97:3) — more than 83 years of worship in a single night. It falls on **one of the odd nights of the last ten nights of Ramadan** (Sahih al-Bukhari 2017), and nobody knows for certain which one. The Prophet ﷺ was shown the night and then made to forget it, so that we would seek it in all ten. This page goes deep: the dua word by word, the full Surah al-Qadr word by word, when the night falls and why the 27th is not certain, its authentic signs, how the Prophet ﷺ spent the last ten nights, and the mistakes — including some on popular pages — to avoid.`}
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

      <Section id="the-dua-for-laylatul-qadr" title="The dua for Laylatul Qadr">
        <P t={`'A'ishah asked: "O Messenger of Allah, what do you think I should say in my supplication, if I come upon Laylatul Qadr?" He said: "Say:"`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي"} />
        <Translit text={"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni"} />
        <P t={`**Translation:**`} />
        <P t={`"O Allah, You are Pardoning and You love to pardon, so pardon me."`} />
        <P t={`**Source:** Jami' at-Tirmidhi 3513 (at-Tirmidhi called it hasan sahih); Sunan Ibn Majah 3850 (sahih per Darussalam; authenticated by al-Albani in Silsilat al-Ahadith as-Sahihah 3337). Also in Musnad Ahmad 26215 and al-Hakim 1/530.`} />
        <P t={`The dua has three short parts, and each one matters:`} />
        <WordTable
          label="The dua for Laylatul Qadr — word by word"
          rows={[
            ["اللَّهُمَّ", "Allahumma", "O Allah"],
            ["إِنَّكَ", "innaka", "indeed You"],
            ["عَفُوٌّ", "'afuwwun", "are Pardoning"],
            ["تُحِبُّ", "tuhibbu", "You love"],
            ["الْعَفْوَ", "al-'afwa", "pardoning"],
            ["فَاعْفُ", "fa'fu", "so pardon"],
            ["عَنِّي", "'anni", "me"],
          ]}
        />
        <P t={`**Al-'Afuw (the Pardoner) is not the same as al-Ghafur (the Forgiver).** The scholars explain the difference: maghfirah covers the sin, while 'afw erases it completely — the sin is wiped out, even from the record, as if it never happened. That is why this is the dua of the night: on the night when a thousand months of worship can be earned, the Prophet ﷺ did not teach 'A'ishah to ask for wealth, health or a long life. He taught her to ask for the sin to be erased. Ask for it first, and ask for the rest after.`} />
        <P t={`**Singular and plural.** The hadith says *'anni* — "pardon **me**". If you are leading a group and want to include everyone, you may say *'anna* — "pardon **us**" — the plural form of the same request. The meaning does not change; the wording in the hadith is the singular.`} />
        <h3 className="font-display text-2xl">{`A note on the word "karim" — the extra word in many versions`}</h3>
        <p>
          {"Many books, posters and websites print the dua with one extra word: "}
          <em>
            {'"Allahumma innaka \'afuwwun '}
            <strong>{"karim"}</strong>
            {", tuhibbul-'afwa fa'fu 'anni\""}
          </em>
          {' — "O Allah, You are Pardoning, '}
          <strong>{"Generous"}</strong>
          {", and You love to pardon, so pardon me.\" The word "}
          <em>{"karim"}</em>
          {" appears in the printed text of at-Tirmidhi 3513 on Sunnah.com, and it is in many popular versions."}
        </p>
        <P t={`**It is almost certainly not part of the hadith.** IslamQA (answer 260806) explains: al-Albani graded the Tirmidhi narration in *Sahih at-Tirmidhi*, but later wrote in *as-Silsilah as-Sahihah* that the word *karim* was probably added by a copyist or typist and has no basis in the early sources. An-Nasa'i narrated the same hadith through the same chain without it, and the editions of at-Tirmidhi checked by Bashshar 'Awwad and Shu'ayb al-Arna'ut do not have it. Ibn Majah 3850 — the other main source — does not have it either. Allah is al-Karim, so the word is not wrong in meaning; but the wording passed down from the Prophet ﷺ is without it. This page teaches the dua as Ibn Majah 3850 has it: **'afuwwun, tuhibbul-'afwa, fa'fu 'anni.**`} />
      </Section>

      <Section id="surah-al-qadr" title="Surah al-Qadr — the whole surah, word by word">
        <P t={`Allah devoted an entire surah to this night — Surah al-Qadr, chapter 97. Read it on the night, and know what you are reading:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ﴿٢﴾ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ ﴿٣﴾ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ ﴿٤﴾ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ ﴿٥﴾"} />
        <Translit text={"Inna anzalnahu fi laylatil-qadr. Wa ma adraka ma laylatul-qadr. Laylatul-qadr khayrun min alfi shahr. Tanazzalul-mala'ikatu war-ruhu fiha bi-idhni rabbihim min kulli amr. Salamun hiya hatta matla'il-fajr."} />
        <P t={`**Translation:**`} />
        <P t={`"Indeed, We sent it [the Quran] down during the Night of Decree. And what can make you know what is the Night of Decree? The Night of Decree is better than a thousand months. The angels and the Spirit descend therein by permission of their Lord for every matter. Peace it is until the emergence of dawn." (Quran 97:1-5)`} />
        <WordTable
          label="Surah al-Qadr — word by word"
          rows={[
            ["إِنَّا", "inna", "Indeed, We"],
            ["أَنْزَلْنَاهُ", "anzalnahu", "sent it down"],
            ["فِي", "fi", "in / during"],
            ["لَيْلَةِ الْقَدْرِ", "laylatil-qadr", "the Night of Decree"],
            ["وَمَا أَدْرَاكَ", "wa ma adraka", "and what will make you know"],
            ["خَيْرٌ", "khayrun", "better"],
            ["مِنْ أَلْفِ شَهْرٍ", "min alfi shahrin", "than a thousand months"],
            ["تَنَزَّلُ", "tanazzalu", "descend"],
            ["الْمَلَائِكَةُ", "al-mala'ikatu", "the angels"],
            ["وَالرُّوحُ", "war-ruhu", "and the Spirit (Jibril)"],
            ["بِإِذْنِ رَبِّهِمْ", "bi-idhni rabbihim", "by permission of their Lord"],
            ["مِنْ كُلِّ أَمْرٍ", "min kulli amrin", "for every matter"],
            ["سَلَامٌ", "salamun", "Peace"],
            ["هِيَ", "hiya", "it is"],
            ["حَتَّىٰ مَطْلَعِ الْفَجْرِ", "hatta matla'il-fajr", "until the emergence of dawn"],
          ]}
        />
        <P t={`Three things in the surah deserve attention. First, **"better than a thousand months"** — not equal to a thousand months, but *better* than them. A thousand months is 83 years and 4 months; the reward of one night of sincere worship exceeds a lifetime. Second, **the angels descend** — the Quran itself says the angels and Jibril come down on this night, with every matter. Third, **"peace it is until dawn"** — the whole night is peace, from Maghrib to Fajr.`} />
        <P t={`The night is also named in Surah ad-Dukhan (44:3-4): "Indeed, We sent it down during a blessed night. Indeed, We were to warn [mankind]. Therein every wise matter is decreed." The decrees for the coming year — who lives, who dies, who is given provision — are fixed on this night. That is why the dua of the night is a dua for pardon: the decree is being written, and the best thing to ask for is that your sins are erased from it.`} />
      </Section>

      <Section id="when-is-laylatul-qadr" title="When is Laylatul Qadr?">
        <P t={`The Prophet ﷺ told us where to look, and he did not give us a date:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ"} />
        <Translit text={"Taharrau laylatal-qadri fil-witri minal-'ashril-awakhiri min Ramadan"} />
        <P t={`**Translation:**`} />
        <P t={`"Search for the Night of Qadr in the odd nights of the last ten days of Ramadan."`} />
        <P t={`**Source:** Sahih al-Bukhari 2017; Sahih Muslim 1169.`} />
        <P t={`So the night falls on **one of the odd nights: the 21st, 23rd, 25th, 27th or 29th** of Ramadan. Here is what the evidence says about each one, honestly:`} />
        <P t={`**The 27th — the strongest single evidence.** Ubayy ibn Ka'b, a Companion, swore an oath that it was the 27th. Zirr ibn Hubaysh asked him how he knew, and he said: "It is the night on which the Messenger of Allah ﷺ commanded us to stand in prayer. It is the night whose morning is the twenty-seventh, and its sign is that the sun rises on that morning white, without rays." (Sahih Muslim 762a.) IslamQA (answer 3452) calls the 27th "the most correct opinion". Many scholars hold it is the 27th every year.`} />
        <P t={`**The 21st — in one year, it was the 21st.** Abu Sa'id al-Khudri reported that the Prophet ﷺ was shown the night in a dream and saw himself prostrating in mud and water. He told the Companions to return to i'tikaf for the last ten nights. That night it rained, the mosque roof leaked, and Abu Sa'id saw the Prophet ﷺ prostrating in mud and water with traces of mud on his forehead (Sahih al-Bukhari 2016; other narrations of the same event, Sahih al-Bukhari 2018, place it on the 21st). That year, the night was the 21st.`} />
        <P t={`**The 23rd.** 'Abdullah ibn Unays reported that the Prophet ﷺ told him it was the 23rd night (Sahih Muslim). The narration is authentic, and it is why some scholars favour the 23rd.`} />
        <P t={`**The 25th.** Ibn 'Abbas reported that the Prophet ﷺ said: "Seek it in the last ten nights of Ramadan. In the ninth it still remains, in the seventh it still remains, in the fifth it still remains" (Sahih al-Bukhari) — the ninth, seventh and fifth nights counting back from the end, which land on the 21st, 23rd and 25th.`} />
        <P t={`**The honest answer: the night moves, or at least we cannot be certain it does not.** Ibn Hajar and other scholars held that Laylatul Qadr moves from year to year among the odd nights — which is why the Prophet ﷺ was shown it and then made to forget it (Bukhari 2016). The 27th has the strongest single piece of evidence, and it is the night most Muslims focus on. But the Prophet ﷺ taught us to seek it in *all* the odd nights, and the safest course — the one he himself taught — is to worship all ten nights and not limit your effort to the 27th. 'Abdullah ibn Mas'ud's advice was simpler still: whoever stands in prayer the whole year will catch it. Stand the last ten, and you cannot miss it.`} />
        <P t={`**Why is it hidden?** So that we worship all ten nights with equal devotion instead of sleeping through nine and waking for one. The hiding is the mercy: it turns the last ten days into a spiritual marathon, and the one who runs all ten nights is guaranteed to have run the Night of Decree.`} />
        <h3 className="font-display text-2xl">{"When is Laylatul Qadr in 2027? (expected dates)"}</h3>
        <P t={`Ramadan 2027 in Pakistan is expected to begin on **Monday 8 February 2027** (the moon sighting decides — some calendars list Tuesday 9 February). If the fast begins on 8 February, the odd nights fall on these evenings:`} />
        <TextTable
          label="When is Laylatul Qadr in 2027 — expected dates"
          headers={["Night", "Begins (evening of)", "Day"]}
          rows={[
            ["21st", "Saturday 27 February", "Sunday 28 February"],
            ["23rd", "Monday 1 March", "Tuesday 2 March"],
            ["25th", "Wednesday 3 March", "Thursday 4 March"],
            ["27th", "Friday 5 March", "Saturday 6 March"],
            ["29th", "Sunday 7 March", "Monday 8 March"],
          ]}
        />
        <P t={`These are **expected** dates. The final dates rest with Pakistan's Central Ruet-e-Hilal Committee and the moon sighting on the evening before the first fast. If Ramadan begins a day later, every night shifts a day later too.`} />
      </Section>

      <Section id="the-signs-of-laylatul-qadr" title="The signs of Laylatul Qadr — what the authentic hadith say">
        <P t={`Lists of signs spread from phone to phone every Ramadan: a calm night, a quiet sky, animals that fall silent, a feeling in the heart. Most of those lists have no sound basis. Here are the signs the authentic hadith actually describe — and what they do and do not prove.`} />
        <P t={`**1. The sun rises the next morning white, without rays.** This is the clearest sign, and the one Ubayy ibn Ka'b swore by (Sahih Muslim 762a, quoted above). The scholars explain that the light looks softer because of the great number of angels ascending at dawn. In practice, the sun looks like a pale disc for a short time after sunrise.`} />
        <P t={`**2. The sun rises like a basin, with no rays until it climbs.** Ubayy was asked how he knew, and he gave the Prophet's ﷺ sign in more detail: "On the morning after that night, the sun rises like a basin (*tast*), with no rays until it rises high." (Sunan Abi Dawud 1378, hasan sahih per al-Albani.)`} />
        <P t={`**3. The moon looks like half a plate.** Abu Hurayrah said that while they were talking about Laylatul Qadr with the Prophet ﷺ, he said: "Which of you remembers when the moon rose and it was like half a plate?" (Sahih Muslim 1170.) A moon shaped like half a plate is a thin, waning moon — the kind seen near the end of a lunar month. The scholars took it as a hint that the night falls in the last part of Ramadan.`} />
        <P t={`**4. A calm night, neither hot nor cold.** Ibn 'Abbas reported that the Prophet ﷺ described Laylatul Qadr as a gentle, pleasant night: "A calm, pleasant night, neither hot nor cold. On its morning the sun rises red and faint." (Sahih Ibn Khuzaymah 2192; Ibn Khuzaymah noted a reservation about the chain, but other narrations support it, and al-Albani graded it sahih.) Another narration (Musnad Ahmad 22765, from 'Ubadah ibn as-Samit) describes the night as clear and calm, with no star shot at, and the sun rising without rays like the full moon — the scholars differ on its chain, so it is supporting evidence, not the basis.`} />
        <P t={`**5. Rain — in one particular year only.** In the year of the mud-and-water dream (Bukhari 2016), it rained on the night and the Prophet ﷺ prostrated in mud and water. That rain confirmed the dream in that year. It does **not** mean rain on a Ramadan night is always Laylatul Qadr.`} />
        <P t={`**What the signs do not do:** they appear the *next morning* (the sun) or they are too vague to identify a night while you are in it (a calm night, a thin moon). You cannot know for certain, on the night itself, that it is Laylatul Qadr — and that is the point. The signs are for reflection afterwards, not for choosing which nights to worship. The Prophet ﷺ taught the search, not the sign: seek it in the odd nights, and worship all ten.`} />
        <P t={`**What is not a sign:** dogs not barking, animals falling silent, a special feeling in the heart, or a dream that tells you the date. None of these have a sound basis. A dream may encourage you, but it does not identify the night.`} />
      </Section>

      <Section id="how-the-prophet-spent-the-last-ten-nights" title="How the Prophet ﷺ spent the last ten nights">
        <P t={`'A'ishah reported: "When the last ten days of Ramadan began, the Prophet ﷺ would tighten his waist-wrapper, keep his night alive, and wake his family." (Sahih al-Bukhari 2024; Sahih Muslim 1174.) "Tightening his waist-wrapper" means he abstained from marital relations and prepared himself to exert himself in worship beyond what was usual for him — and he stayed awake through the night and woke his family for prayer.`} />
        <P t={`**I'tikaf.** 'Abdullah ibn 'Umar said: "The Messenger of Allah ﷺ used to observe i'tikaf in the last ten days of Ramadan." (Sahih al-Bukhari 2025; Sahih Muslim 1171.) 'A'ishah added that he observed i'tikaf in the last ten days until Allah took him, and his wives observed i'tikaf after him (Sahih al-Bukhari 2026; Sahih Muslim 1172). I'tikaf is staying in the mosque with the sole intention of worship — prayer, Quran, dua and dhikr — leaving only for what is necessary. It is the surest way to catch the night, because the one in i'tikaf is in worship on whichever night it falls. In the year he passed away, he observed i'tikaf for twenty days (Sahih al-Bukhari 2044).`} />
        <P t={`**The first twenty nights were different.** 'A'ishah said he would pray and also sleep during the nights of the first twenty days of Ramadan. But when the last ten nights came, he would be more diligent and tighten his waist-wrapper. The last ten nights are the sprint; the first twenty are the warm-up.`} />
      </Section>

      <Section id="how-to-spend-the-night" title="How to spend the night">
        <P t={`There is no fixed ritual for Laylatul Qadr — no set number of rak'ahs, no fixed count of any dua. The Prophet ﷺ taught one dua for the night (above) and the pattern of the last ten nights (prayer, Quran, dua, dhikr). Here is how to fill the night, from Maghrib to Fajr:`} />
        <TextTable
          label="How to spend the night"
          headers={["Time", "What to do"]}
          rows={[
            ["Maghrib–Isha", "Break the fast, pray Maghrib and Isha in congregation"],
            ["After Isha", "Taraweeh — in congregation if you can"],
            ["Night (11 PM–2 AM)", "Quran recitation, Aisha's dua, Sayyidul Istighfar, your own dua"],
            ["Last third (2–4 AM)", "Tahajjud — two rak'ahs at a time, with long recitation; then dua until Fajr"],
            ["Before Fajr", "Suhoor, then the two Sunnah rak'ahs and the Fajr prayer"],
          ]}
        />
        <P t={`**The duas to make.** Start with Aisha's dua — *"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni"* — and repeat it through the night. There is **no fixed count**: no hadith says 100 times, 300 times or 1,000 times. Repeat it as often as you like, with your heart present. Then Sayyidul Istighfar, the master dua for forgiveness (Sahih al-Bukhari 6306) — the full guide is at [Sayyidul Istighfar](/duas/sayyidul-istighfar). Then your own dua, in your own words, for your parents, your family, your rizq, your hereafter — and for the ummah. The last third of the night is when dua is answered (Sahih al-Bukhari 1145), and this is the last third of the last ten nights.`} />
        <P t={`**The Quran to recite.** Surah al-Qadr itself, first of all — recite it and know what you are reading. Surah al-Ikhlas: the Prophet ﷺ said it equals one-third of the Quran (Sahih al-Bukhari 5015; Sahih Muslim 811) — so three recitations carry the reward of the whole Quran. Ayat al-Kursi (Quran 2:255) — see [Ayat al-Kursi](/duas/ayat-al-kursi). The last two verses of Surah al-Baqarah (2:285-286): the Prophet ﷺ said whoever recites them at night, they suffice him (Sahih al-Bukhari 4008). And whatever else of the Quran you can read — the night is the night the Quran was sent down.`} />
        <P t={`**Charity on the odd nights.** Give sadaqah on each of the odd nights, even a small amount. If one of them is Laylatul Qadr, the charity of that night is better than a thousand months of charity. There is no fixed amount — give what you can, every odd night, so that whichever night it is, you gave on it.`} />
        <P t={`**The night prayer.** "Whoever stands in prayer on Laylatul Qadr with faith and hoping for reward will have his past sins forgiven." (Sahih al-Bukhari 2014.) *Standing* means spending the night in prayer and worship, with the two conditions in the hadith: faith, and seeking the reward from Allah alone. Pray taraweeh, then tahajjud — two rak'ahs at a time, as long as you can. If you cannot stand long, sit and recite. If you cannot recite long, make dua. The night is long; use all of it.`} />
      </Section>

      <Section id="the-reward" title="The reward">
        <P t={`**Past sins forgiven.** Abu Hurayrah reported that the Prophet ﷺ said: "Whoever fasts Ramadan out of faith and hoping for reward will have his past sins forgiven. And whoever stands in prayer on the Night of Qadr out of faith and hoping for reward will have his past sins forgiven." (Sahih al-Bukhari 2014.) The scholars note that "past sins" here means minor sins — major sins need tawbah, and the night is the best time for that too.`} />
        <P t={`**Better than a thousand months.** One night of worship is better than 83 years and 4 months of worship elsewhere (Quran 97:3). Every rak'ah, every verse, every dua, every rupee of charity in that night carries that weight.`} />
        <P t={`**The decrees.** "Therein every wise matter is decreed" (Quran 44:4). The year's provision, life and death are fixed on this night. The best thing to ask for while the decree is being written is pardon — which is exactly the dua the Prophet ﷺ taught.`} />
      </Section>

      <Section id="what-if-you-miss-it" title="What if you miss it?">
        <P t={`You cannot miss it if you worship all ten nights. That is the whole wisdom of the hiding: the one who stands the last ten nights has stood on Laylatul Qadr, whether he knows which night it was or not. 'Abdullah ibn Mas'ud's advice was that whoever stands in prayer the entire year will catch it — and the last ten nights are the concentrated form of that advice.`} />
        <P t={`If you slept through one odd night, do not give up: the next odd night may be the one, and the even nights of the last ten are still among the best nights of the year. The Prophet ﷺ sought it in the odd nights, but he worshipped all ten. Do the same, and the night will find you.`} />
      </Section>

      <Section id="at-a-glance" title="At a glance">
        <TextTable
          label="Laylatul Qadr at a glance"
          headers={["What", "The ruling", "Source", "Grade"]}
          rows={[
            ["The dua for the night", `"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni"`, "Tirmidhi 3513; Ibn Majah 3850", "Sahih"],
            [`"Karim" in the dua`, "Not in the early sources — probably added by a copyist", "IslamQA 260806", "—"],
            ["When", "One of the odd nights of the last ten", "Bukhari 2017", "Sahih"],
            ["27th", "Strongest single evidence (Ubayy's oath)", "Muslim 762a", "Sahih"],
            ["21st in one year", "The mud-and-water dream", "Bukhari 2016", "Sahih"],
            ["Sun without rays", "The clearest sign, next morning", "Muslim 762a; Abu Dawud 1378", "Sahih / Hasan sahih"],
            ["Moon like half a plate", "A hint it is late in the month", "Muslim 1170", "Sahih"],
            ["Calm night, neither hot nor cold", "Reported, supported by other narrations", "Ibn Khuzaymah 2192", "Sahih per al-Albani"],
            ["Rain", "A sign in one year only", "Bukhari 2016", "Sahih"],
            ["Standing it", "Past sins forgiven", "Bukhari 2014", "Sahih"],
            ["Better than 1,000 months", "83 years and 4 months", "Quran 97:3", "—"],
            ["The decrees", "Every wise matter decreed", "Quran 44:4", "—"],
            ["I'tikaf", "The surest way to catch it", "Bukhari 2025", "Sahih"],
            ["Last ten nights", "Tighten the waist-wrapper, wake the family", "Bukhari 2024", "Sahih"],
          ]}
        />
      </Section>

      <Section id="your-last-ten-nights" title="Your last ten nights — a plan">
        <TextTable
          label="Your last ten nights — a plan"
          headers={["Night", "What to do"]}
          rows={[
            ["**21st night (Sat 27 Feb 2027, expected)**", "The first odd night. Pray taraweeh, recite Surah al-Qadr, and say Aisha's dua through the night. Give sadaqah."],
            ["**22nd night**", "An even night — still one of the last ten. The Prophet ﷺ worshipped all ten, not only the odd ones. Keep going."],
            ["**23rd night (Mon 1 Mar 2027, expected)**", "The night 'Abdullah ibn Unays was told about. Same pattern: prayer, Quran, the dua, sadaqah."],
            ["**24th night**", "Rest if you must, but do not sleep the whole night. Even two rak'ahs of tahajjud count."],
            ["**25th night (Wed 3 Mar 2027, expected)**", "The fifth night counting back from the end. Same pattern again."],
            ["**26th night**", "The night before the 27th. Do not save yourself for tomorrow — the night may be tonight."],
            ["**27th night (Fri 5 Mar 2027, expected)**", "The night with the strongest evidence. Give it everything: taraweeh, tahajjud, Quran, Aisha's dua, Sayyidul Istighfar, your own dua until Fajr."],
            ["**28th night**", "The night after the 27th. Many people stop after the 27th — that is the mistake. The night may be the 29th."],
            ["**29th night (Sun 7 Mar 2027, expected)**", "The last odd night. Finish the way you started: prayer, Quran, the dua, sadaqah."],
            ["**30th night (if Ramadan has 30 days)**", "The last night of the month. End Ramadan the way the Prophet ﷺ ended it — in worship."],
          ]}
        />
      </Section>

      <Section id="10-common-mistakes-on-laylatul-qadr" title="10 common mistakes on Laylatul Qadr">
        <Ol
          items={[
            `**Worshipping only the 27th.** The 27th has the strongest evidence, but in one year the night was the 21st (Bukhari 2016), and the Prophet ﷺ taught us to seek it in all the odd nights (Bukhari 2017). The one who worships only the 27th may miss it entirely.`,
            `**Printing the dua with "karim" as the established wording.** "Allahumma innaka 'afuwwun karim" appears in many versions, but the word has no basis in the early sources and was probably added by a copyist (IslamQA 260806). Teach the dua as Ibn Majah 3850 has it, without *karim*.`,
            `**Citing the wrong hadith number.** One popular page cites "Jami' Tirmizi 3524" for this dua — 3524 is a different dua entirely (the "Ya Hayyu ya Qayyum" dua). The correct numbers are Tirmidhi 3513 and Ibn Majah 3850.`,
            `**Fixed counts with no source.** Some pages tell you to recite Aisha's dua "300–1,000+ times", Surah al-Qadr "100+ times", or the tasbih "200+ times". No hadith fixes any count for this night. Repeat the dua as often as you like, with your heart present — the count is not the worship.`,
            `**"Guaranteed acceptance".** Dua on this night is hoped for, not guaranteed. Allah answers as He wills, when He wills. The hadith promises forgiveness for the one who stands with faith and hope for reward (Bukhari 2014) — that is the promise; do not add to it.`,
            `**Treating the signs as a way to pick the night.** The clearest sign — the sun without rays — appears the *next morning* (Muslim 762a). You cannot use it to choose which night to worship. The signs are for reflection afterwards, not for selection.`,
            `**"Jibril descends and greets every worshipper" as a hadith.** Some pages cite "Tirmidhi 3360" for this. The Quran itself says the angels and the Spirit descend (97:4) — that is the source to quote. Do not lean on a narration you have not verified.`,
            `**Quoting Surah ad-Dukhan wrong.** One popular guide quotes Surah al-Qadr's verses as if they were Surah ad-Dukhan 44:3-4. The correct text is: "Indeed, We sent it down during a blessed night... Therein every wise matter is decreed" (44:3-4).`,
            `**Presenting other duas as "Laylatul Qadr duas".** Some pages list the morning dua ("Allahumma inni as'aluka 'ilman nafi'an" — Ibn Majah 925) and the 'afiyah dua ("Allahumma inni as'aluka al-'afwa wal-'afiyah" — Abu Dawud 5074) as duas for this night, with no source. Both are real, authentic duas — but they are not Laylatul Qadr duas. The dua of the night is the one the Prophet ﷺ taught 'A'ishah for it.`,
            `**Asking only for dunya.** The Prophet ﷺ taught 'A'ishah to ask for pardon, not for wealth or health. Ask for pardon first — then ask for the rest. And do not treat the night as a lottery ticket: one night of worship does not cancel a year of neglect, but it can erase a lifetime of sins for the one who stands in it with faith.`,
          ]}
        />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & grading">
        <Ul
          items={[
            `**The dua** — Jami' at-Tirmidhi 3513 (at-Tirmidhi: hasan sahih); Sunan Ibn Majah 3850 (sahih per Darussalam; authenticated by al-Albani in Silsilat al-Ahadith as-Sahihah 3337 and Sahih at-Targhib 3391). Also Musnad Ahmad 26215; al-Hakim 1/530. The word *karim* is not in the early sources (IslamQA 260806).`,
            `**Odd nights** — Sahih al-Bukhari 2017; Sahih Muslim 1169 (Aisha).`,
            `**Standing it, past sins forgiven** — Sahih al-Bukhari 2014 (Abu Hurayrah).`,
            `**27th, Ubayy's oath, sun without rays** — Sahih Muslim 762a (Zirr ibn Hubaysh from Ubayy ibn Ka'b).`,
            `**Sun like a basin** — Sunan Abi Dawud 1378, hasan sahih per al-Albani.`,
            `**Moon like half a plate** — Sahih Muslim 1170 (Abu Hurayrah).`,
            `**21st, mud and water** — Sahih al-Bukhari 2016; Sahih al-Bukhari 2018 (Abu Sa'id al-Khudri).`,
            `**23rd** — Sahih Muslim ('Abdullah ibn Unays).`,
            `**25th (ninth, seventh, fifth counting back)** — Sahih al-Bukhari (Ibn 'Abbas).`,
            `**Calm night, neither hot nor cold** — Sahih Ibn Khuzaymah 2192; al-Albani graded it sahih (Ibn Khuzaymah noted a reservation about the chain; other narrations support it).`,
            `**Calm night, no shooting stars** — Musnad Ahmad 22765 ('Ubadah ibn as-Samit); scholars differ on its chain — supporting evidence only.`,
            `**Last ten nights, tighten the waist-wrapper** — Sahih al-Bukhari 2024; Sahih Muslim 1174 (Aisha).`,
            `**I'tikaf in the last ten** — Sahih al-Bukhari 2025; Sahih Muslim 1171 (Ibn 'Umar). Until he died, wives after him — Sahih al-Bukhari 2026; Sahih Muslim 1172 (Aisha). Twenty days in the final year — Sahih al-Bukhari 2044 (Abu Hurayrah).`,
            `**Last third of the night** — Sahih al-Bukhari 1145; Sahih Muslim 758.`,
            `**Sayyidul Istighfar** — Sahih al-Bukhari 6306.`,
            `**Surah al-Ikhlas equals a third of the Quran** — Sahih al-Bukhari 5015; Sahih Muslim 811 (Abu Sa'id al-Khudri).`,
            `**Last two verses of al-Baqarah suffice** — Sahih al-Bukhari 4008.`,
            `**"Guaranteed acceptance"** — not a hadith claim; dua is hoped for, not guaranteed.`,
            `**"300–1,000 times" / "100 times Surah al-Qadr"** — no source; no hadith fixes a count for this night.`,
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
        <P t={`Laylatul Qadr is the night the Quran came down, the night the angels descend, and the night the year's decrees are written. The Prophet ﷺ gave us one dua for it — four words asking for pardon — and one instruction: seek it in the odd nights of the last ten. Do not spend the night hunting for signs, counting repetitions, or waiting for the 27th. Stand the last ten nights, say the dua with your heart present, and let the night find you. The full Ramadan picture is in the [Dua for Ramadan](/duas/dua-for-ramadan) guide, and the duas to pair with it are [Sayyidul Istighfar](/duas/sayyidul-istighfar), [Dua for Sleeping](/duas/dua-for-sleeping), [Dua for Anxiety](/duas/dua-for-anxiety), [Morning Adhkar](/adhkar/morning-adhkar), [Evening Adhkar](/adhkar/evening-adhkar), and [all duas](/duas).`} />
      </Section>

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
