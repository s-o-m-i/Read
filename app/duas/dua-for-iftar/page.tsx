import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Breaking Fast: Iftar Dua, Arabic & Meaning";
const description =
  "The authentic dua for breaking fast (iftar) in Arabic with transliteration and translation — plus when to say it, the weak dua to avoid, and the host dua.";
const canonical = "https://tasbihhub.com/duas/dua-for-iftar";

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
    question: "1. What is the dua for breaking fast?",
    answer: `"Dhahaba az-zama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha'a Allah" — "The thirst has gone, the veins are moistened, and the reward is established, if Allah wills." Sunan Abi Dawud 2357, hasan per al-Albani.`,
  },
  {
    question: "2. When do I say the iftar dua — before or after eating?",
    answer: `After the first sip of water or the first date. The words are past tense — the thirst *has* gone — so the dua describes relief that has just happened (IslamQA 293455).`,
  },
  {
    question: `3. Is "Allahumma laka sumtu" authentic?`,
    answer: `No. It is Sunan Abi Dawud 2358, a mursal narration through Mu'adh ibn Zuhrah, graded da'if by al-Albani. It is the most widely repeated iftar dua in the Muslim world, and the most widely mislabelled.`,
  },
  {
    question: `4. Can I still say "Allahumma laka sumtu"?`,
    answer: `Yes, as your own personal dua — its meaning is true and beautiful. What you must not do is teach it as the Prophet's ﷺ established wording. Learn 2357 first; it is the one with a sound chain.`,
  },
  {
    question: "5. What did 'Abdullah ibn 'Amr say at iftar?",
    answer: `"Allahumma inni as'aluka bi-rahmatikal-lati wasi'at kulla shay'in an taghfira li" — "O Allah, I ask You by Your mercy, which encompasses all things, to forgive me" (Ibn Majah 1753). These are a Companion's words, not the Prophet's ﷺ, and the scholars differ on the chain: hasan per some, da'if per al-Albani.`,
  },
  {
    question: "6. What should I break my fast with first?",
    answer: `Fresh dates, then dry dates, then a few sips of water — all before praying Maghrib (Abu Dawud 2356; Tirmidhi 696, hasan).`,
  },
  {
    question: "7. Should I break my fast as soon as the sun sets?",
    answer: `Yes. "The people will remain on the right path as long as they hasten the breaking of the fast" (Bukhari 1957; Muslim 1098). Do not delay once Maghrib has begun.`,
  },
  {
    question: "8. Is my dua answered at iftar?",
    answer: `The narrations say the fasting person's dua at iftar is not turned back (Tirmidhi 3598; Ibn Majah 1753), but their grades are disputed — hasan per some graders, da'if per al-Albani. So: hoped to be answered, not guaranteed. Make your own dua in the last minutes before Maghrib.`,
  },
  {
    question: "9. What dua do I say if I break my fast at someone's house?",
    answer: `"Aftara 'indakumus-saimun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah" — "May the fasting break their fast with you, may the righteous eat your food, and may the angels send blessings upon you" (Abu Dawud 3854, sahih).`,
  },
  {
    question: "10. What is the reward of giving iftar to a fasting person?",
    answer: `The same reward as theirs, without reducing theirs at all (Tirmidhi 807; Ibn Majah 1746, both sahih). Even a date or a glass of water counts.`,
  },
  {
    question: "11. What do I say after eating at iftar?",
    answer: `The after-eating dua: "Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah" (Tirmidhi 3458, hasan). Full details are in the [Dua for Eating](/duas/dua-for-eating) guide.`,
  },
  {
    question: "12. What if someone offers me food while I'm fasting?",
    answer: `Say "I am fasting" (Muslim 1150). You do not break your fast for an invitation.`,
  },
  {
    question: "13. Is there a dua for suhoor?",
    answer: `There is no specific suhoor dua in the Sunnah. The words "Wa bisawmi ghadin nawaytu" appear in no hadith book — intention is in the heart before Fajr. The full suhoor section is in the [Dua for Ramadan](/duas/dua-for-ramadan) guide.`,
  },
  {
    question: "14. Do I have to say a dua for my fast to count?",
    answer: `No. The iftar dua is a Sunnah, not a condition. Your fast is valid whether or not you say it — but the Sunnah is worth learning, and the moment is worth using for your own dua.`,
  },
  {
    question: "15. Can I break my fast with something other than dates?",
    answer: `Yes. Dates are the Sunnah, water is the fallback, and anything lawful breaks the fast. The Prophet ﷺ himself broke his fast with water when there were no dates (Tirmidhi 696).`,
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
  { id: "the-dua-for-breaking-fast", label: "The dua for breaking fast" },
  { id: "when-to-say-it", label: "When to say it — after the first sip, not before" },
  { id: "the-popular-but-weak-dua", label: `The popular but weak dua — "Allahumma laka sumtu"` },
  { id: "abdullah-ibn-amrs-words-at-iftar", label: "'Abdullah ibn 'Amr's words at iftar" },
  { id: "breaking-the-fast-the-sunnah-way", label: "Breaking the fast the Sunnah way" },
  { id: "the-moment-your-dua-is-answered", label: "The moment your dua is answered" },
  { id: "iftar-at-someones-home", label: "Iftar at someone's home — the host dua" },
  { id: "after-eating-at-iftar", label: "After eating at iftar" },
  { id: "when-to-make-dua-at-iftar", label: "When to make dua at iftar" },
  { id: "at-a-glance", label: "At a glance" },
  { id: "your-first-7-days-of-ramadan", label: "Your first 7 days of Ramadan — an iftar plan" },
  { id: "10-common-mistakes-at-iftar", label: "10 common mistakes at iftar" },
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

export default function DuaForIftarPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Iftar" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Breaking Fast: Iftar Dua, Arabic & Meaning"}</h1>
        <p className="leading-[1.7]">
          <em>{"Written and maintained by Muhammad Suleman."}</em>
        </p>
        <P
          t={`The authentic dua for breaking fast is short: **"Dhahaba az-zama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha'a Allah"** — "The thirst has gone, the veins are moistened, and the reward is established, if Allah wills." It is reported in Sunan Abi Dawud 2357, from 'Abdullah ibn 'Umar, and graded hasan by al-Albani. Say it right after your first sip of water or your first date — the words are in the past tense, describing relief that has just happened.`}
        />
        <P
          t={`The dua most people grew up saying at iftar — "Allahumma laka sumtu wa 'ala rizqika aftartu" — is **not** the Prophet's ﷺ established wording. It is reported in Abu Dawud 2358 as a mursal narration, and al-Albani graded it da'if (weak). Its meaning is fine, and you may say the words as your own dua, but do not teach it as the Prophet's ﷺ dua. This page gives you the authentic one, the timing, the weak one honestly labelled, and the duas around iftar — for your host, after eating, and the moment your own dua is answered.`}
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

      <Section id="the-dua-for-breaking-fast" title="The dua for breaking fast">
        <P t={`The Prophet ﷺ said this when he broke his fast, as reported by 'Abdullah ibn 'Umar:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ"} />
        <Translit text={"Dhahaba az-zama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha'a Allah"} />
        <P t={`**Translation:**`} />
        <P t={`"The thirst has gone, the veins are moistened, and the reward is established, if Allah wills."`} />
        <P t={`**Source:** Sunan Abi Dawud 2357. Narrated by Marwan ibn Salim al-Muqaffa', from Ibn 'Umar. Graded hasan by al-Albani; ad-Daraqutni said its chain is sahih (Ibn Hajar, al-Talkhis al-Habir 2/202).`} />
        <h3 className="font-display text-2xl">{"Word by word"}</h3>
        <WordTable
          label="The dua for breaking fast — word by word"
          rows={[
            ["ذَهَبَ", "dhahaba", "has gone / has disappeared"],
            ["الظَّمَأُ", "az-zama'u", "the thirst"],
            ["وَ", "wa", "and"],
            ["ابْتَلَّتِ", "ibtallati", "have become moist"],
            ["الْعُرُوقُ", "al-'urooqu", "the veins"],
            ["وَ", "wa", "and"],
            ["ثَبَتَ", "thabata", "is established / is confirmed"],
            ["الْأَجْرُ", "al-ajru", "the reward"],
            ["إِنْ شَاءَ", "in sha'a", "if [Allah] wills"],
            ["اللَّهُ", "Allahu", "Allah"],
          ]}
        />
        <P t={`Three parts, three realities: the thirst is gone, the body is rehydrated, and the reward of the fast remains — with "if Allah wills" at the end, because no reward is guaranteed by our own doing. Learn it in three pieces: "Dhahaba az-zama'u" (thirst), "wabtallatil-'urooqu" (veins), "wa thabatal-ajru in sha'a Allah" (reward).`} />
      </Section>

      <Section id="when-to-say-it" title="When to say it — after the first sip, not before">
        <P t={`The wording is in the past tense: "the thirst *has* gone". That is why the scholars say this dua is said **after** you have broken your fast — after the first sip of water or the first date — not before. IslamQA (fatwa 293455) states it plainly: this dhikr can only be said after breaking the fast, because it describes relief that has already happened.`} />
        <P t={`The order at iftar is therefore:`} />
        <Ol
          items={[
            `The sun has set. Say **Bismillah** (Bukhari 5376 — "say Bismillah, eat with your right hand").`,
            `Break your fast with a fresh date, or a dry date, or a few sips of water (see below).`,
            `Then say: **"Dhahaba az-zama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha'a Allah."**`,
            `Pray Maghrib, then eat your meal — and say the after-eating dua when you finish (Tirmidhi 3458, below).`,
          ]}
        />
        <P t={`Saying the dua before the first sip is a common mistake, and it comes from learning the dua without its timing. The words themselves tell you when: the thirst has *gone*.`} />
      </Section>

      <Section id="the-popular-but-weak-dua" title={`The popular but weak dua — "Allahumma laka sumtu"`}>
        <P t={`If you grew up reciting this at iftar, you are not alone — it is by far the most widely repeated dua for breaking fast in the Muslim world:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ"} />
        <Translit text={"Allahumma laka sumtu wa 'ala rizqika aftartu"} />
        <P t={`**Translation:**`} />
        <P t={`"O Allah, for You I have fasted, and with Your provision I have broken my fast."`} />
        <P t={`**Source and grading:** Sunan Abi Dawud 2358. The narration is **mursal** — it comes through Mu'adh ibn Zuhrah, a Tabi'i (from the generation after the Companions), who does not name the Companion he heard it from, so the chain has a missing link. Al-Albani graded it **da'if (weak)** in Da'if Abi Dawud (510). IslamQA (fatwa 26879) states the same: it is a mursal hadith, so it is da'if.`} />
        <P t={`You may also have heard a longer, combined version: *"Allahumma inni laka sumtu, wa bika aamantu, wa 'alayka tawakkaltu, wa 'ala rizqika aftartu"* — "O Allah, for You I have fasted, in You I believe, upon You I rely, and with Your provision I break my fast." It is the same weak chain with extra phrases added; it is not a separate sound narration.`} />
        <P t={`**The correction, stated plainly:** one popular site (islamful.com) prints this dua first, calls it "the stronger narration" and claims "both are graded hasan". That is wrong. Abu Dawud 2358 is mursal and da'if, and the stronger narration is 2357. The meaning of "Allahumma laka sumtu" is beautiful and true — you did fast for Allah, and you are breaking your fast with His provision — so you may say the words as your own personal dua. What you must not do is teach it as the Prophet's ﷺ established wording, or print it as "the dua for iftar" without the grading. Learn 2357 first; it is the one with a sound chain.`} />
      </Section>

      <Section id="abdullah-ibn-amrs-words-at-iftar" title="'Abdullah ibn 'Amr's words at iftar">
        <P t={`There is a third dua you will see on iftar lists, and it needs a careful label:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ أَنْ تَغْفِرَ لِي"} />
        <Translit text={"Allahumma inni as'aluka bi-rahmatikal-lati wasi'at kulla shay'in an taghfira li"} />
        <P t={`**Translation:**`} />
        <P t={`"O Allah, I ask You by Your mercy, which encompasses all things, to forgive me."`} />
        <P t={`**Source:** Sunan Ibn Majah 1753. This is **not the Prophet's ﷺ wording** — it is the practice of the Companion 'Abdullah ibn 'Amr ibn al-'As, who used to say it when he broke his fast. Ibn Abi Mulaykah heard him say it at iftar, after 'Abdullah ibn 'Amr narrated that the fasting person has a supplication at iftar that is not rejected.`} />
        <P t={`**Grading — disputed, stated honestly:** the scholars differ on this narration. It is graded hasan by Zubayr 'Ali Za'i (the grade shown as Hasan/Darussalam on sunnah.com), by Shu'ayb al-Arna'ut, and by Ibn Hajar in his checking of an-Nawawi's al-Adhkar. Al-Albani graded it da'if, as did Muhammad Fu'ad 'Abd al-Baqi. So: a Companion's practice, with a disputed chain — worth knowing, worth saying, but not the Prophet's ﷺ words, and not to be printed as if its grade were settled.`} />
      </Section>

      <Section id="breaking-the-fast-the-sunnah-way" title="Breaking the fast the Sunnah way">
        <P t={`The dua is one part of iftar. The Prophet's ﷺ own practice at the moment of breaking the fast is preserved in three short narrations:`} />
        <P t={`**Break it with dates, then water.** Anas ibn Malik said: "The Messenger of Allah ﷺ would break his fast with fresh dates before praying. If there were no fresh dates then with dry dates, and if there were no dry dates then he would take a few sips of water." (Sunan Abi Dawud 2356; Jami' at-Tirmidhi 696, hasan per al-Albani in al-Irwa' 4/45 and hasan per Darussalam.) The order is the Sunnah: fresh dates first, dry dates second, water if there are no dates — and all of it *before* praying Maghrib.`} />
        <P t={`**Break it promptly.** "The people will remain on the right path as long as they hasten the breaking of the fast." (Sahih al-Bukhari 1957; Sahih Muslim 1098, from Sahl ibn Sa'd.) As soon as the sun has set, break your fast — do not delay it unnecessarily, and do not add a wait "to be safe" once Maghrib has begun.`} />
        <P t={`**Say Bismillah first.** Before eating, say Bismillah and eat with your right hand (Sahih al-Bukhari 5376; Sahih Muslim 2022 — the hadith of 'Umar ibn Abi Salamah). The full eating manners — including the after-eating dua — are in the [Dua for Eating](/duas/dua-for-eating) guide.`} />
        <P t={`So the Sunnah iftar, in one line: sunset → Bismillah → a date or a sip of water → "Dhahaba az-zama'u…" → Maghrib prayer → your meal.`} />
      </Section>

      <Section id="the-moment-your-dua-is-answered" title="The moment your dua is answered">
        <P t={`Iftar is not only the moment for the iftar dua — it is one of the moments when your own dua is most hoped to be answered. Two narrations say so, and both have grading disputes you should know about:`} />
        <P t={`**The three whose dua is not turned back.** The Prophet ﷺ said: "There are three whose supplication is not rejected: the fasting person until he breaks his fast, the just leader, and the supplication of the oppressed person." (Jami' at-Tirmidhi 3598.) At-Tirmidhi called it hasan, and it is shown as hasan (Darussalam) — but al-Albani and Ahmad Shakir graded it da'if. Note the wording: "until he breaks his fast" covers the whole fasting day, not only the moment of iftar.`} />
        <P t={`**The dua at the moment of breaking the fast.** 'Abdullah ibn 'Amr reported that the Prophet ﷺ said: "The fasting person has, when he breaks his fast, a supplication that is not rejected." (Sunan Ibn Majah 1753.) The scholars differ here too: al-Busayri graded it sahih, Ibn Hajar graded it hasan, and al-Albani noted a slight weakness in it. None of these narrations is graded sahih by all graders — so the honest way to put it is: the fasting person's dua at iftar is *hoped* to be answered, on the strength of several narrations pointing the same way, not *guaranteed* by one sahih hadith.`} />
        <P t={`What to do with that moment: before you break your fast — in the last minutes before Maghrib — make your own dua, in your own words, for whatever you need. That is the moment the narrations point to, and it is the one part of iftar no list can write for you. The Prophet ﷺ also said: "The fasting person has two moments of joy: one when he breaks his fast, and another when he meets his Lord." (Sahih al-Bukhari 1904; Sahih Muslim 1151.)`} />
      </Section>

      <Section id="iftar-at-someones-home" title="Iftar at someone's home — the host dua">
        <P t={`If you break your fast at someone else's home, the Prophet ﷺ taught a dua for the host. Anas ibn Malik reported that when the Prophet ﷺ broke his fast at someone's house, he said:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ"} />
        <Translit text={"Aftara 'indakumus-saimun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah"} />
        <P t={`**Translation:**`} />
        <P t={`"May the fasting break their fast with you, may the righteous eat your food, and may the angels send blessings upon you."`} />
        <P t={`**Source:** Sunan Abi Dawud 3854, sahih per al-Albani (a similar wording is in Sunan Ibn Majah 1747).`} />
        <h3 className="font-display text-2xl">{"Word by word"}</h3>
        <WordTable
          label="The host dua — word by word"
          rows={[
            ["أَفْطَرَ", "aftara", "broke [their] fast"],
            ["عِنْدَكُمُ", "'indakumu", "with you / at your [home]"],
            ["الصَّائِمُونَ", "as-saimun", "the fasting [people]"],
            ["وَ", "wa", "and"],
            ["أَكَلَ", "akala", "ate"],
            ["طَعَامَكُمُ", "ta'amakumu", "your food"],
            ["الْأَبْرَارُ", "al-abrar", "the righteous"],
            ["وَ", "wa", "and"],
            ["صَلَّتْ", "sallat", "sent blessings / prayed"],
            ["عَلَيْكُمُ", "'alaykumu", "upon you"],
            ["الْمَلَائِكَةُ", "al-mala'ikah", "the angels"],
          ]}
        />
        <P t={`**Feeding a fasting person carries the same reward as fasting.** Zayd ibn Khalid al-Juhani reported that the Prophet ﷺ said: "Whoever provides the food for a fasting person to break his fast with, then for him is the same reward as his, without anything being diminished from the reward of the fasting person." (Jami' at-Tirmidhi 807, sahih per Darussalam; Sunan Ibn Majah 1746, sahih per Darussalam.) A date or a glass of water counts — a full meal is more generous where you can manage it, but the reward is promised for the act of feeding, not the size of the spread. And the Prophet's ﷺ other teaching applies at the table too: "O Allah, feed the one who fed me, and give drink to the one who gave me drink." (Sahih Muslim 2055.)`} />
      </Section>

      <Section id="after-eating-at-iftar" title="After eating at iftar">
        <P t={`When the meal is finished, the after-eating dua is: *"Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah"* — "All praise is for Allah, Who fed me this and provided it for me, without any power or strength from me" — and the Prophet ﷺ said whoever says it has his past sins forgiven (Jami' at-Tirmidhi 3458, hasan). The full after-eating section, with its word-by-word table and the grading dispute on it, is in the [Dua for Eating](/duas/dua-for-eating) guide.`} />
        <P t={`One more iftar situation: if someone offers you food while you are fasting, say "I am fasting" — the Prophet ﷺ said: "If one of you is invited to a meal while fasting, let him say: 'I am fasting.'" (Sahih Muslim 1150.) You do not break your fast for an invitation; you answer with those two words and keep fasting.`} />
      </Section>

      <Section id="when-to-make-dua-at-iftar" title="When to make dua at iftar">
        <TextTable
          label="When to make dua at iftar"
          headers={["Moment", "What to say"]}
          rows={[
            ["Last minutes before Maghrib", "Your own dua, in your own words — the fasting person's dua is hoped to be answered (Tirmidhi 3598; Ibn Majah 1753)"],
            ["First date or sip of water", "Bismillah (Bukhari 5376)"],
            ["Right after the first sip or date", `"Dhahaba az-zama'u…" (Abu Dawud 2357)`],
            ["At someone's home", `The host dua, "Aftara 'indakumus-saimun…" (Abu Dawud 3854)`],
            ["After the meal", "The after-eating dua (Tirmidhi 3458)"],
            ["After Maghrib", "The evening adhkar — see [Evening Adhkar](/adhkar/evening-adhkar)"],
            ["Any night in Ramadan", "Sayyidul Istighfar and your own istighfar — see [Sayyidul Istighfar](/duas/sayyidul-istighfar)"],
          ]}
        />
      </Section>

      <Section id="at-a-glance" title="At a glance">
        <TextTable
          label="Iftar duas at a glance"
          headers={["Dua", "When", "Source", "Grade"]}
          rows={[
            ["Dhahaba az-zama'u…", "After the first sip or date", "Abu Dawud 2357", "Hasan"],
            ["Allahumma laka sumtu…", "At iftar (popular)", "Abu Dawud 2358", "Da'if (mursal)"],
            ["Allahumma inni as'aluka bi rahmatika…", "At iftar (a Companion's words)", "Ibn Majah 1753", "Disputed (hasan / da'if)"],
            [`Host dua, "Aftara 'indakumus-saimun…"`, "Breaking fast at someone's home", "Abu Dawud 3854", "Sahih"],
            ["After-eating dua", "After the meal", "Tirmidhi 3458", "Hasan"],
            ["Bismillah", "Before eating", "Bukhari 5376", "Sahih"],
            [`"I am fasting"`, "Offered food while fasting", "Muslim 1150", "Sahih"],
            ["Two joys of the fasting person", "—", "Bukhari 1904", "Sahih"],
          ]}
        />
      </Section>

      <Section id="your-first-7-days-of-ramadan" title="Your first 7 days of Ramadan — an iftar plan">
        <Ul
          items={[
            `**Day 1:** Learn "Dhahaba az-zama'u…" in its three parts — thirst, veins, reward. Say it after your first date tonight.`,
            `**Day 2:** Follow the Sunnah order exactly: Bismillah, a date, the dua, then Maghrib, then your meal.`,
            `**Day 3:** Before Maghrib, make your own dua for one thing you need most. That is the moment the narrations point to.`,
            `**Day 4:** Break your fast at someone's home — or invite someone to yours — and say the host dua (Abu Dawud 3854).`,
            `**Day 5:** Feed a fasting person, even with a date and water. The reward is the same as theirs (Tirmidhi 807).`,
            `**Day 6:** Add the after-eating dua (Tirmidhi 3458) and pray Maghrib on time, before the meal stretches out.`,
            `**Day 7:** Teach one person the difference between 2357 and 2358. Most people have never been told.`,
          ]}
        />
      </Section>

      <Section id="10-common-mistakes-at-iftar" title="10 common mistakes at iftar">
        <Ol
          items={[
            `**Teaching "Allahumma laka sumtu" as sahih.** It is Abu Dawud 2358, mursal, da'if per al-Albani. One popular site even calls it "the stronger narration" and claims both duas are hasan — that is wrong, and it is the mistake this page exists to correct.`,
            `**Saying "Dhahaba az-zama'u" before eating.** The words are past tense — thirst *has* gone. Say it after the first sip or date, not before.`,
            `**The long combined version as one hadith.** "Allahumma inni laka sumtu, wa bika aamantu, wa 'alayka tawakkaltu, wa 'ala rizqika aftartu" is the same weak chain with extra phrases added, not a separate sound narration.`,
            `**"Wa bisawmi ghadin" as the suhoor or niyyah dua.** The wording appears in no hadith book. Intention is in the heart, before Fajr (Sahih al-Bukhari 1; Abu Dawud 2454, sahih, from Hafsah). See the [Dua for Ramadan](/duas/dua-for-ramadan) guide.`,
            `**"Ashhadu an la ilaha illallah, astaghfirullah" as an iftar dua.** It has no source as an iftar dua (IslamQA 93066).`,
            `**Delaying iftar.** "The people will remain on the right path as long as they hasten the breaking of the fast" (Bukhari 1957). Once the sun has set, break your fast.`,
            `**Letting the meal delay Maghrib.** The Sunnah order is dates, then prayer, then the meal — not a long meal first and Maghrib late.`,
            `**Treating the dua as a magic formula.** The dua is a Sunnah, not a condition — your fast is valid without it — and dua goes with the means, not instead of them (Tirmidhi 2517: "Tie your camel and then put your trust in Allah").`,
            `**Overeating at iftar.** "Eat and drink, but do not be excessive" (Quran 7:31). The Prophet ﷺ said: "No human fills a container worse than his belly" (Jami' at-Tirmidhi 2380, sahih per al-Albani).`,
            `**Forgetting the host.** If someone feeds you, say the host dua — and thank them. "Whoever does not thank people does not thank Allah" (Jami' at-Tirmidhi 1954, sahih).`,
          ]}
        />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & grading">
        <Ul
          items={[
            `**Dhahaba az-zama'u…** — Sunan Abi Dawud 2357, from Ibn 'Umar via Marwan ibn Salim al-Muqaffa'. Hasan per al-Albani; ad-Daraqutni said its chain is sahih (Ibn Hajar, al-Talkhis al-Habir 2/202). The wording is past tense, so it is said after breaking the fast (IslamQA 293455).`,
            `**Allahumma laka sumtu…** — Sunan Abi Dawud 2358, through Mu'adh ibn Zuhrah, a Tabi'i — mursal (missing link). Da'if per al-Albani (Da'if Abi Dawud 510). Its meaning is sound; its attribution to the Prophet ﷺ is not established.`,
            `**Allahumma inni as'aluka bi rahmatika…** — Sunan Ibn Majah 1753. The words of the Companion 'Abdullah ibn 'Amr, not the Prophet ﷺ. Grading disputed: hasan per Zubayr 'Ali Za'i (Hasan/Darussalam), Shu'ayb al-Arna'ut and Ibn Hajar; da'if per al-Albani and Muhammad Fu'ad 'Abd al-Baqi.`,
            `**The fasting person's dua not rejected** — Jami' at-Tirmidhi 3598 (three whose dua is not rejected): hasan per at-Tirmidhi and Darussalam, da'if per al-Albani and Ahmad Shakir. Sunan Ibn Majah 1753 (dua at the moment of breaking fast): sahih per al-Busayri, hasan per Ibn Hajar, slight weakness noted by al-Albani. None is graded sahih by all graders — the claim is "hoped to be answered", not "guaranteed".`,
            `**Dates and water** — Sunan Abi Dawud 2356; Jami' at-Tirmidhi 696, hasan (al-Irwa' 4/45; Darussalam).`,
            `**Hasten iftar** — Sahih al-Bukhari 1957; Sahih Muslim 1098.`,
            `**Host dua** — Sunan Abi Dawud 3854, sahih per al-Albani.`,
            `**Feeding a fasting person** — Jami' at-Tirmidhi 807 and Sunan Ibn Majah 1746, both sahih per Darussalam.`,
            `**Two joys** — Sahih al-Bukhari 1904; Sahih Muslim 1151.`,
            `**Bismillah before eating** — Sahih al-Bukhari 5376; Sahih Muslim 2022.`,
            `**After-eating dua** — Jami' at-Tirmidhi 3458, hasan.`,
            `**"I am fasting"** — Sahih Muslim 1150.`,
            `**Niyyah in the heart** — Sahih al-Bukhari 1; Abu Dawud 2454, sahih.`,
            `**"Wa bisawmi ghadin"** — in no hadith book. **"Ashhadu an la ilaha illallah, astaghfirullah" as an iftar dua** — no source (IslamQA 93066).`,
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
        <P t={`Iftar is thirty seconds of Sunnah that most people rush past: a date, a sip of water, and three short sentences about thirst, veins and reward. Learn the authentic wording, say it after the first sip, and use the minutes before Maghrib for your own dua — that is the moment the narrations point to. The full Ramadan picture, including suhoor, Laylatul Qadr and taraweeh, is in the [Dua for Ramadan](/duas/dua-for-ramadan) guide, and the eating manners are in [Dua for Eating](/duas/dua-for-eating). See also [Sayyidul Istighfar](/duas/sayyidul-istighfar), [Evening Adhkar](/adhkar/evening-adhkar), [Dua for Anxiety](/duas/dua-for-anxiety), and [all duas](/duas).`} />
      </Section>

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
