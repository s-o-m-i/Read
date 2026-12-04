import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Hajat: Prayer of Need & How to Pray It";
const description = "Dua for Hajat (Salat al-Hajah) — the prayer of need, how to pray it, and the duas to make, with Arabic, transliteration and every source checked.";
const canonical = "https://tasbihhub.com/duas/dua-hajat";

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
    question: "1. What is Dua Hajat?",
    answer: `Dua Hajat — Salat al-Hajah, the prayer of need — is two rak'ahs you pray when you have a need, followed by praise of Allah, blessings on the Prophet ﷺ, and a dua for what you need. The famous dua for it is from Tirmidhi 479, but its chain is very weak — so this page gives you the exact wording, the honest grading, and the authentic duas you can say instead.`,
  },
  {
    question: "2. How do you pray Salat al-Hajah?",
    answer: `Perform wudu well, pray two rak'ahs with the intention of asking Allah for your need, praise Allah, send blessings on the Prophet ﷺ, then make your dua — the Tirmidhi 479 dua, or any authentic dua, or your own words. The prayer itself is established (Abu Dawud 1319); the specific dua attached to it is very weak.`,
  },
  {
    question: "3. Is the Salatul Hajat dua authentic?",
    answer: `No — not as an established Sunnah. The hadith (Tirmidhi 479, Ibn Majah 1384) is graded very weak (da'if jiddan) by al-Albani; at-Tirmidhi called it gharib, and the narrator Fa'id ibn 'Abd al-Rahman was called matruk by Ahmad. You may say the dua — its meaning is sound — but do not teach it as sahih, and do not promise a guaranteed result.`,
  },
  {
    question: "4. Is there a 12-rak'ah Salat al-Hajah?",
    answer: `No. The 12-rak'ah version, with prostration and "I ask You by the glory of Your Throne", is fabricated (Ibn al-Jawzi, al-Mawdu'at; al-Albani confirmed). It also has you reciting Quran in prostration, which the Prophet ﷺ forbade. Do not teach it or pray it.`,
  },
  {
    question: "5. What is the dua of the blind man?",
    answer: `"Allahumma inni as'aluka wa atawajjahu ilayka bi nabiyyika Muhammadin nabiyyir-rahmati..." — a blind man came to the Prophet ﷺ, who told him to make wudu, pray two rak'ahs, and say this dua; his sight returned (Tirmidhi 3578, sahih per al-Albani). It is the authentic two-rak'ah model for a need.`,
  },
  {
    question: "6. Can I make dua for my need in my own words?",
    answer: `Yes. The Prophet ﷺ said: "Let one of you ask his Lord for his every need, even for the strap of his sandal when it breaks" (Tirmidhi 3604). After your two rak'ahs, tell Allah what you need in your own language — that is the Sunnah way.`,
  },
  {
    question: "7. How many times should I recite the Hajat dua?",
    answer: `There is no fixed count in any authentic hadith. Some websites say 324 times, 134 times or 111 times — those numbers have no source. Say the dua as much as you like, with meaning, and do not present a count as Sunnah when it is not.`,
  },
  {
    question: "8. What is the best dua for an urgent need?",
    answer: `The dua of Yunus: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin" (Quran 21:87). The Prophet ﷺ said no Muslim supplicates with it for anything, ever, except Allah responds to him (Tirmidhi 3505, sahih). Say it after two rak'ahs, in the last third of the night, in sujood.`,
  },
  {
    question: "9. When is the best time to make dua for a need?",
    answer: `The last third of the night (Bukhari 1145), in sujood (Muslim 482), between adhan and iqamah (Abu Dawud 521), the last hour of Friday (Bukhari 935), and while fasting (Tirmidhi 2526). The strongest combination: two rak'ahs in the last third of the night, asking in sujood.`,
  },
  {
    question: "10. Why is my dua not being answered?",
    answer: `Three possibilities (Ahmad 11133): it is hastened, it is stored for you in the Hereafter, or a harm equal to it is averted from you. And do not become impatient — "I made dua and I made dua, and I was not answered" is itself the reason a dua is held back (Bukhari 6340, Muslim 2735).`,
  },
  {
    question: "11. Can someone else pray Hajat for me?",
    answer: `The best dua for your need is your own — "Call upon Me; I will respond to you" (Quran 40:60), directly, with no middleman and no fee. You may ask a righteous person to make dua for you, but never pay a "Molana" WhatsApp service to pray for your need.`,
  },
  {
    question: "12. What is tawassul, and is it allowed?",
    answer: `Tawassul is seeking a means to draw close to Allah. What all scholars agree on: through Allah's names, through your own good deeds (the three men in the cave, Bukhari 2272), and through the dua of a living righteous person. Scholars differ on tawassul through the Prophet ﷺ after his passing (see the blind man's section) — this page states the difference and takes no side.`,
  },
  {
    question: "13. Can I pray Salat al-Hajah for marriage, a job, or an exam?",
    answer: `Yes — for any lawful need. Pray two rak'ahs, then ask. And act: the dua for a job goes with applying, the dua for marriage goes with looking, the dua for an exam goes with studying (Tirmidhi 2517). See our [Dua for Success](/duas/dua-for-success) and [Dua Istikhara](/duas/istikhara-dua) pages.`,
  },
  {
    question: "14. What should I do if I am torn between two choices?",
    answer: `Pray Istikhara, not Hajat. Istikhara is the prayer for guidance when you cannot decide (Bukhari 1166) — it asks Allah to choose what is best for you. Hajat is the prayer for a need you already know. See our [Dua Istikhara](/duas/istikhara-dua) page.`,
  },
  {
    question: "15. Does the Hajat prayer guarantee my need will be fulfilled?",
    answer: `No. The dua is answered, stored, or turned into protection (Ahmad 11133) — but the outcome is Allah's, not yours. The Tirmidhi 479 dua itself says "any need that is *pleasing to You*". Keep asking, keep acting, and trust that Allah knows what the need will do to you.`,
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
  { id: "the-famous-hajat-dua", label: "The Famous Hajat Dua — With Its Honest Grading" },
  { id: "how-to-pray-salat-al-hajah", label: "How to Pray Salat al-Hajah" },
  { id: "the-blind-mans-dua", label: "The Blind Man's Dua — The Authentic Two-Rak'ah Model" },
  { id: "tawassul-through-your-good-deeds", label: "Tawassul Through Your Good Deeds — The Three Men in the Cave" },
  { id: "the-duas-you-can-make-in-your-need", label: "The Duas You Can Make in Your Need — All Authentic" },
  { id: "what-the-quran-says-about-asking", label: "What the Quran Says About Asking" },
  { id: "the-best-times-to-make-dua-for-your-need", label: "The Best Times to Make Dua for Your Need" },
  { id: "why-a-dua-may-not-be-answered", label: "Why a Dua May Not Be Answered as You Expect" },
  { id: "when-to-make-dua-for-your-need", label: "When to Make Dua for Your Need" },
  { id: "dua-for-hajat-at-a-glance", label: "Dua for Hajat at a Glance" },
  { id: "a-7-day-plan-to-build-the-habit", label: "A 7-Day Plan to Build the Habit" },
  { id: "10-common-mistakes", label: "10 Common Mistakes" },
  { id: "authenticity-and-grading", label: "Authenticity & Grading" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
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
      <p><strong>{"Transliteration:"}</strong></p>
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
          <th scope="col" className={th}>{"Arabic"}</th>
          <th scope="col" className={th}>{"Transliteration"}</th>
          <th scope="col" className={th}>{"Meaning"}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([arabic, transliteration, meaning], index) => (
          <tr key={index}>
            <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{arabic}</span></td>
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
            <th key={header} scope="col" className={th}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index} className={td}><Rich text={cell} /></td>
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

export default function DuaHajatPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Hajat" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Hajat: Prayer of Need & How to Pray It"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
        <P t={`**Dua Hajat** — also called **Salat al-Hajah**, the prayer of need — is two rak'ahs you pray when you have a need, followed by praise of Allah, blessings on the Prophet ﷺ, and a dua for what you need. The famous dua for it comes from Tirmidhi 479 — but its chain is **very weak**, so this guide gives you the exact wording, the honest grading, and the authentic duas you can say instead.`} />
        <P t={`If you have a need — a job, a marriage, a sick parent, a debt, an exam — this page shows you how to ask Allah for it, with the sources checked and the weak narrations labelled.`} />
      </header>
      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4">{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="the-famous-hajat-dua" title="The Famous Hajat Dua — With Its Honest Grading">
        <P t={`'Abdullah ibn Abi Awfa reported that the Prophet ﷺ said: "Whoever has a need from Allah or from any of the children of Adam, let him perform wudu and perform it well, then pray two rak'ahs, then praise Allah and send blessings upon the Prophet ﷺ, then say:"`} />
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ الْحَلِيمُ الْكَرِيمُ، سُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ الْعَظِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ، وَعَزَائِمَ مَغْفِرَتِكَ، وَالْغَنِيمَةَ مِنْ كُلِّ بِرٍّ، وَالسَّلَامَةَ مِنْ كُلِّ إِثْمٍ، لَا تَدَعْ لِي ذَنْبًا إِلَّا غَفَرْتَهُ، وَلَا هَمًّا إِلَّا فَرَّجْتَهُ، وَلَا حَاجَةً هِيَ لَكَ رِضًا إِلَّا قَضَيْتَهَا، يَا أَرْحَمَ الرَّاحِمِينَ"} />
        <Translit text={"La ilaha illallahul-Halimul-Karim, Subhanallahi Rabbil-'Arshil-'Azim, Alhamdu lillahi Rabbil-'Alamin, As'aluka mujibati rahmatik, wa 'aza'ima maghfiratik, wal-ghanimata min kulli birr, was-salamata min kulli ithm, la tada' li dhanban illa ghafartah, wa la hamman illa farrajtah, wa la hajatan hiya laka ridan illa qadaytaha, ya Arhamar-Rahimin."} />
        <P t={`**Translation:** "There is no god but Allah, the Forbearing, the Generous. Glory be to Allah, Lord of the Mighty Throne. All praise is for Allah, Lord of the worlds. I ask You for the things that make Your mercy certain and the firm means of Your forgiveness, the gain of every righteous deed, and safety from every sin. Do not leave me any sin except that You forgive it, nor any worry except that You relieve it, nor any need that is pleasing to You except that You fulfil it, O Most Merciful of those who show mercy." (Tirmidhi 479, Ibn Majah 1384)`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="The famous Hajat dua — word by word"
          rows={[
            ["لَا إِلَهَ إِلَّا اللَّهُ", "La ilaha illallah", "There is no god but Allah"],
            ["الْحَلِيمُ", "al-Halim", "the Forbearing"],
            ["الْكَرِيمُ", "al-Karim", "the Generous"],
            ["سُبْحَانَ اللَّهِ", "Subhanallah", "Glory be to Allah"],
            ["رَبِّ الْعَرْشِ", "Rabbil-'Arsh", "Lord of the Throne"],
            ["الْعَظِيمِ", "al-'Azim", "the Mighty"],
            ["الْحَمْدُ لِلَّهِ", "Alhamdu lillah", "All praise is for Allah"],
            ["رَبِّ الْعَالَمِينَ", "Rabbil-'Alamin", "Lord of the worlds"],
            ["أَسْأَلُكَ", "As'aluka", "I ask You for"],
            ["مُوجِبَاتِ رَحْمَتِكَ", "mujibati rahmatik", "the things that make Your mercy certain"],
            ["وَعَزَائِمَ مَغْفِرَتِكَ", "wa 'aza'ima maghfiratik", "and the firm means of Your forgiveness"],
            ["وَالْغَنِيمَةَ", "wal-ghanimata", "and the gain"],
            ["مِنْ كُلِّ بِرٍّ", "min kulli birr", "of every righteous deed"],
            ["وَالسَّلَامَةَ", "was-salamata", "and safety"],
            ["مِنْ كُلِّ إِثْمٍ", "min kulli ithm", "from every sin"],
            ["لَا تَدَعْ لِي", "la tada' li", "Do not leave me"],
            ["ذَنْبًا إِلَّا غَفَرْتَهُ", "dhanban illa ghafartah", "any sin except that You forgive it"],
            ["وَلَا هَمًّا إِلَّا فَرَّجْتَهُ", "wa la hamman illa farrajtah", "nor any worry except that You relieve it"],
            ["وَلَا حَاجَةً", "wa la hajatan", "nor any need"],
            ["هِيَ لَكَ رِضًا", "hiya laka ridan", "that is pleasing to You"],
            ["إِلَّا قَضَيْتَهَا", "illa qadaytaha", "except that You fulfil it"],
            ["يَا أَرْحَمَ الرَّاحِمِينَ", "ya Arhamar-Rahimin", "O Most Merciful of those who show mercy"],
          ]}
        />
        <P t={`**The grading — stated honestly, because it matters.** At-Tirmidhi himself called this hadith *gharib* and pointed out criticism of its chain: the narrator Fa'id ibn 'Abd al-Rahman is weak, and Imam Ahmad called him *matruk* — his narrations are generally not accepted. Al-Albani graded it **da'if jiddan (very weak)**. Al-Hakim said fabricated narrations were reported from Abu Awfa. The parallel version in Ibn Majah (1384) has the same weakness.`} />
        <P t={`So: you may say this dua — its words are beautiful and its meaning is sound — but do **not** teach it as an established Sunnah, and do not promise that saying it guarantees your need will be fulfilled. The next sections give you the duas that *are* established.`} />
      </Section>

      <Section id="how-to-pray-salat-al-hajah" title="How to Pray Salat al-Hajah">
        <P t={`The method from the narration is simple:`} />
        <Ol
          items={[
            `**Perform wudu, and perform it well.**`,
            `**Pray two rak'ahs** — any voluntary prayer, with the intention of asking Allah for your need.`,
            `**Praise Allah** — say Alhamdulillah, Subhanallah, and send blessings on the Prophet ﷺ.`,
            `**Make your dua** — the Tirmidhi 479 dua above, or any of the authentic duas in the next sections, or your own words.`,
          ]}
        />
        <P t={`**The sound basis.** The specific method comes from the very weak narration above — but praying two rak'ahs when you have a need is itself established. Hudhayfah reported: "When something distressed the Prophet ﷺ, he would pray." (Abu Dawud 1319, hasan per al-Albani) The Hanafi school lists Salat al-Hajah as *mustahabb* (recommended) among the voluntary prayers. So the prayer is sound; the specific dua attached to it is weak. That is the honest position, and it is the one several good guides (amalkit, azofficial, duaroom) also take.`} />
        <P t={`**The version you must NOT teach.** Some books describe a 12-rak'ah Salat al-Hajah: tashahhud after every two rak'ahs, then prostration, then "O Allah, I ask You by the glory of Your Throne and the Mercy of Your Book and Your greatest name..." That narration is **fabricated** (Ibn al-Jawzi, al-Mawdu'at 2/63; al-Albani confirmed it — the narrator 'Amr al-Balkhi was called a liar by Ibn Ma'in). It also has you reciting Quran in prostration, which the Prophet ﷺ forbade. If you see the 12-rak'ah version anywhere, know that it is not from the Prophet ﷺ.`} />
      </Section>

      <Section id="the-blind-mans-dua" title="The Blind Man's Dua — The Authentic Two-Rak'ah Model">
        <P t={`'Uthman ibn Hunayf reported that a blind man came to the Prophet ﷺ and said: "Pray to Allah to cure me." He said: "If you wish I will pray for you, and if you wish, be patient, for that is better for you." The man said: "Pray." So the Prophet ﷺ told him to make wudu well, pray two rak'ahs, and say:`} />
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ مُحَمَّدٍ نَبِيِّ الرَّحْمَةِ، يَا مُحَمَّدُ إِنِّي تَوَجَّهْتُ بِكَ إِلَى رَبِّي فِي حَاجَتِي هَذِهِ لِتُقْضَى لِيَ، اللَّهُمَّ فَشَفِّعْهُ فِيَّ"} />
        <Translit text={"Allahumma inni as'aluka wa atawajjahu ilayka bi nabiyyika Muhammadin nabiyyir-rahmati, ya Muhammadu inni tawajjahtu bika ila rabbi fi hajati hadhihi li tuqda li, Allahumma fa shaffi'hu fiyya."} />
        <P t={`**Translation:** "O Allah, I ask You and turn to You through Your Prophet Muhammad, the Prophet of Mercy. O Muhammad, I have turned through you to my Lord concerning this need of mine, that it may be fulfilled for me. O Allah, accept his intercession for me." (Tirmidhi 3578, Ibn Majah 1385)`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="The blind man's dua — word by word"
          rows={[
            ["اللَّهُمَّ", "Allahumma", "O Allah"],
            ["إِنِّي أَسْأَلُكَ", "inni as'aluka", "I ask You"],
            ["وَأَتَوَجَّهُ إِلَيْكَ", "wa atawajjahu ilayka", "and turn to You"],
            ["بِنَبِيِّكَ مُحَمَّدٍ", "bi nabiyyika Muhammadin", "through Your Prophet Muhammad"],
            ["نَبِيِّ الرَّحْمَةِ", "nabiyyir-rahmati", "the Prophet of Mercy"],
            ["يَا مُحَمَّدُ", "ya Muhammadu", "O Muhammad"],
            ["إِنِّي تَوَجَّهْتُ بِكَ", "inni tawajjahtu bika", "I have turned through you"],
            ["إِلَى رَبِّي", "ila rabbi", "to my Lord"],
            ["فِي حَاجَتِي هَذِهِ", "fi hajati hadhihi", "concerning this need of mine"],
            ["لِتُقْضَى لِيَ", "li tuqda li", "that it may be fulfilled for me"],
            ["اللَّهُمَّ فَشَفِّعْهُ فِيَّ", "Allahumma fa shaffi'hu fiyya", "O Allah, accept his intercession for me"],
          ]}
        />
        <P t={`The man did as he was told, and his sight returned. At-Tirmidhi called the hadith *hasan sahih gharib*; al-Hakim, adh-Dhahabi and al-Albani graded it sahih.`} />
        <P t={`**One difference among scholars, stated neutrally.** There is a separate story in al-Tabarani of 'Uthman ibn Hunayf teaching this same dua to a man *after* the Prophet's ﷺ death — and al-Albani graded that story weak. Scholars differ on what follows from the original hadith: Hanafi, Maturidi and Ash'ari scholars permit seeking a means (tawassul) through the Prophet ﷺ in his life and after it; other scholars say the wording was specific to his lifetime and his own supplication for the man. This page states the difference and takes no side. What all scholars agree on is the tawassul in the next section — through your own good deeds.`} />
      </Section>

      <Section id="tawassul-through-your-good-deeds" title="Tawassul Through Your Good Deeds — The Three Men in the Cave">
        <P t={`Three men were travelling when rain drove them into a cave, and a rock rolled down and sealed the entrance. Each of them made dua to Allah **through a good deed he had done** — one through his kindness to his parents, one through his fear of Allah when he was about to commit a sin, one through his honesty with a worker's wages — and with each dua, the rock moved a little, until they could walk out (Bukhari 2272).`} />
        <P t={`That is the tawassul every scholar agrees on: "O Allah, if You know I did this deed sincerely for Your sake, then relieve my need." Name the deed, then name the need. It is the most powerful way to ask, and it needs no special wording — your own words, and your own deeds, are enough.`} />
      </Section>

      <Section id="the-duas-you-can-make-in-your-need" title="The Duas You Can Make in Your Need — All Authentic">
        <P t={`If the Tirmidhi 479 dua is weak, what should you say after your two rak'ahs? Any of these — all with sound sources, all verified on this site:`} />
        <P t={`**The dua of Yunus.** "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin" — "There is no god but You, glory be to You; indeed, I have been of the wrongdoers." (Quran 21:87) The Prophet ﷺ said: "No Muslim supplicates with it for anything, ever, except Allah responds to him." (Tirmidhi 3505, sahih per al-Albani)`} />
        <P t={`**Ya Hayyu ya Qayyum.** "Ya Hayyu ya Qayyum, bi rahmatika astaghith" — "O Ever-Living, O Sustainer, by Your mercy I seek help." (Tirmidhi 3524, hasan) The Prophet ﷺ would say it when something distressed him.`} />
        <P t={`**Rabbish-rah.** "Rabbi-shrah li sadri, wa yassir li amri" — "My Lord, expand my chest for me, and ease my affair for me." (Quran 20:25-28) Musa's dua, when he was given a task that frightened him. See the full word-by-word on our [Dua for Success](/duas/dua-for-success) page.`} />
        <P t={`**Musa's dua of need.** "Rabbi inni lima anzalta ilayya min khayrin faqir" — "My Lord, indeed I am in need of whatever good You send down to me." (Quran 28:24) Musa said it when he arrived in Madyan with nothing — no food, no home, no family — and Allah gave him shelter, work and a wife. See our [Dua for Marriage](/duas/dua-for-marriage) page.`} />
        <P t={`**La sahla.** "Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla" — "O Allah, there is no ease except what You make easy, and You make the difficult easy if You wish." (Sahih Ibn Hibban 2427, sahih per Ibn Hajar and al-Albani)`} />
        <P t={`**Hasbunallahu.** "Hasbunallahu wa ni'mal-wakil" — "Allah is enough for us, and He is the best One to entrust our affairs to." (Quran 3:173; Ibrahim said it at the fire, Bukhari 4563)`} />
        <P t={`**The distressed dua.** "La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim" — "There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the Mighty Throne; there is no god but Allah, Lord of the heavens and Lord of the earth and Lord of the Noble Throne." (Bukhari 6346, Muslim 2730)`} />
        <P t={`**The comprehensive dua.** "Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam" — "O Allah, I ask You for all good, immediate and delayed, what I know of it and what I do not know." (Ibn Majah 3846, sahih per al-Albani)`} />
        <P t={`**Rabbana atina.** "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar" — "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire." (Quran 2:201) The Prophet's ﷺ most frequent dua (Bukhari 6389).`} />
        <P t={`Pick one, say it with the meaning in your heart, and then ask for your need in your own words. That is the Sunnah way.`} />
      </Section>

      <Section id="what-the-quran-says-about-asking" title="What the Quran Says About Asking">
        <P t={`**"Call upon Me; I will respond to you."** (Quran 40:60) And: "And when My servants ask you concerning Me — indeed I am near. I respond to the call of the caller when he calls upon Me." (Quran 2:186) And: "Who responds to the distressed one when he calls upon Him, and removes the evil?" (Quran 27:62)`} />
        <P t={`**Ask for everything — even the small things.** "Let one of you ask his Lord for his every need, even until he asks Him for salt, and asks Him for the strap of his sandal when it breaks." (Tirmidhi 3604, hasan per Darussalam) No need is too small to bring to Allah, and no need is too big.`} />
        <P t={`**Allah loves to be asked.** "Indeed, he who does not ask Allah, He gets angry with him." (Tirmidhi 3373 — hasan per al-Albani and Ahmad Shakir; da'if per Darussalam and Zubayr 'Ali Za'i — the grading is disputed, so take the meaning with the Quran: "Call upon Me; I will respond to you.") Unlike people, who grow tired of being asked, Allah grows displeased when He is *not* asked.`} />
      </Section>

      <Section id="the-best-times-to-make-dua-for-your-need" title="The Best Times to Make Dua for Your Need">
        <TextTable
          label="The best times to make dua for your need"
          headers={["Moment", "Source"]}
          rows={[
            ["Last third of the night (tahajjud)", "Bukhari 1145, Muslim 758"],
            ["In sujood", "Muslim 482"],
            ["Between adhan and iqamah", "Abu Dawud 521, Tirmidhi 212"],
            ["Last hour of Friday", "Bukhari 935, Muslim 852"],
            ["While fasting (before iftar)", "Tirmidhi 2526 (hasan)"],
            ["The traveller, the parent, the oppressed", "Tirmidhi 1905 (hasan)"],
            ["After the obligatory prayer, before the salam", "(the tashahhud refuge, Muslim 588)"],
            ["In the depths of the night, between adhan and iqamah, and at the end of prayer", "(the scholars' advice, IslamQA)"],
          ]}
        />
        <P t={`The strongest combination is the one the scholars recommend most: pray your two rak'ahs in the last third of the night, make sujood, and ask in sujood — the closest a servant is to his Lord is in prostration (Muslim 482). See our [Dua for Sleeping](/duas/dua-for-sleeping) page for the night routine.`} />
      </Section>

      <Section id="why-a-dua-may-not-be-answered" title="Why a Dua May Not Be Answered as You Expect">
        <P t={`**Impatience.** "The dua of a servant is answered as long as he does not ask for sin or severing ties, and does not become impatient" — and impatience is saying: "I made dua and I made dua, and I was not answered." (Bukhari 6340, Muslim 2735) Keep asking. The answer may be on its way.`} />
        <P t={`**One of three.** "There is no Muslim who supplicates to Allah with a dua that does not involve sin or severing ties, except Allah gives him one of three things: either He hastens its answer, or He stores it for him in the Hereafter, or He averts from him a harm equal to it." (Musnad Ahmad 11133, hasan) A dua is never wasted — it is answered, stored, or turned into protection. Sometimes the "no" you got was the harm being averted.`} />
        <P t={`**Ask for what is good for you.** The Tirmidhi 479 dua itself says it: "nor any need that is *pleasing to You* except that You fulfil it." Allah knows what the need will do to you. The answer you want may not be the answer you need — and that, too, is an answer. When you are torn between two paths, pray Istikhara; see our [Dua Istikhara](/duas/istikhara-dua) page.`} />
      </Section>

      <Section id="when-to-make-dua-for-your-need" title="When to Make Dua for Your Need">
        <TextTable
          label="When to make dua for your need"
          headers={["Moment", "What to say"]}
          rows={[
            ["After two rak'ahs (Salat al-Hajah)", "The Tirmidhi 479 dua, or any authentic dua below, or your own words"],
            ["In the last third of the night", "Any dua, in sujood (Muslim 482)"],
            ["When distressed", "Ya Hayyu ya Qayyum (Tirmidhi 3524) + the distressed dua (Bukhari 6346)"],
            ["When you feel helpless", "Hasbunallahu (Quran 3:173) + La sahla (Ibn Hibban 2427)"],
            ["When you have nothing", "Musa's dua, 28:24"],
            ["For anything at all", "Yunus's dua (21:87) + Rabbana atina (2:201)"],
            ["Before a decision", "Istikhara (Bukhari 1166) — see our [Dua Istikhara](/duas/istikhara-dua) page"],
          ]}
        />
      </Section>

      <Section id="dua-for-hajat-at-a-glance" title="Dua for Hajat at a Glance">
        <TextTable
          label="Dua for Hajat at a glance"
          headers={["Dua", "When", "Source"]}
          rows={[
            ["Tirmidhi 479 dua (La ilaha illallahul-Halim...)", "After two rak'ahs", "Tirmidhi 479 (VERY WEAK)"],
            ["The blind man's dua", "After two rak'ahs", "Tirmidhi 3578 (sahih)"],
            ["Yunus's dua (21:87)", "Any need", "Tirmidhi 3505 (sahih)"],
            ["Ya Hayyu ya Qayyum", "When distressed", "Tirmidhi 3524 (hasan)"],
            ["Rabbish-rah (20:25-28)", "A frightening task", "Quran"],
            ["Musa's dua (28:24)", "When you have nothing", "Quran"],
            ["La sahla", "When things feel hard", "Ibn Hibban 2427 (sahih)"],
            ["Hasbunallahu (3:173)", "When afraid", "Bukhari 4563"],
            ["The distressed dua", "In distress", "Bukhari 6346, Muslim 2730"],
            ["The comprehensive dua", "Any need", "Ibn Majah 3846 (sahih)"],
            ["Rabbana atina (2:201)", "Any need", "Bukhari 6389"],
            ["Ask for everything, even a shoelace", "Always", "Tirmidhi 3604 (hasan)"],
          ]}
        />
      </Section>

      <Section id="a-7-day-plan-to-build-the-habit" title="A 7-Day Plan to Build the Habit">
        <P t={`**Day 1 — Learn the Tirmidhi 479 dua.** Read it once, with the translation. Understand what each phrase means — it is a beautiful dua, even though its chain is very weak.`} />
        <P t={`**Day 2 — Learn the blind man's dua.** It is the authentic two-rak'ah model. Read it with the translation until you can say it without looking.`} />
        <P t={`**Day 3 — Pray two rak'ahs for a real need.** Wudu, two rak'ahs, praise Allah, salawat, then ask in your own words. No special formula — just tell Allah what you need.`} />
        <P t={`**Day 4 — Add Yunus's dua.** "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin." Say it 7 times after your prayer — the number is your own practice, not a Sunnah count — and mean it.`} />
        <P t={`**Day 5 — Pray in the last third of the night.** Wake up before Fajr, pray two rak'ahs, and make sujood — the closest you are to your Lord is in prostration (Muslim 482).`} />
        <P t={`**Day 6 — Make dua through a good deed.** Think of one good deed you did purely for Allah — kindness to your parents, charity given in secret, a sin you left — and say: "O Allah, if You know I did it for Your sake, then relieve my need."`} />
        <P t={`**Day 7 — Make it a habit.** One need, one prayer, one dua — every day. The habit is the point: a person who asks Allah every day is never far from Him.`} />
        <P t={`Practise each dua with the counter on [TasbihHub](/) — set the count and repeat until it is in your memory.`} />
      </Section>

      <Section id="10-common-mistakes" title="10 Common Mistakes">
        <P t={`**1. Teaching the Tirmidhi 479 dua as sahih.** It is very weak (da'if jiddan per al-Albani). Say it if you like — but do not present it as an established Sunnah, and do not promise a guaranteed result.`} />
        <P t={`**2. Teaching the 12-rak'ah version.** It is fabricated (Ibn al-Jawzi, al-Mawdu'at). It also has you reciting Quran in prostration, which the Prophet ﷺ forbade. Never teach it.`} />
        <P t={`**3. Fixed counts with no source.** "Recite Rabbana atina 324 times", "recite 134 times", "11x durood + 111x Hasbiyallahu + 11x durood for 15 days after Tahajjud" — these appear on Hajat pages (yawadudu) with no hadith behind the numbers. Say a dua as much as you like — but do not present a count as Sunnah when it is not.`} />
        <P t={`**4. Paying someone to pray Hajat for you.** Some sites offer "Molana" WhatsApp services for your need. The best dua for your need is your own — Allah says "Call upon Me; I will respond to you" (40:60), directly, with no middleman and no fee.`} />
        <P t={`**5. Thinking the prayer guarantees the outcome.** The dua is answered, stored, or turned into protection (Ahmad 11133) — but the outcome is Allah's, not yours. The Tirmidhi 479 dua itself says "any need that is *pleasing to You*".`} />
        <P t={`**6. Impatience.** "I made dua and I made dua, and I was not answered" (Bukhari 6340, Muslim 2735) is itself the reason a dua is held back. Keep asking.`} />
        <P t={`**7. Asking for haram.** A dua for something sinful, or for severing family ties, is not answered (Bukhari 6340). Ask for what is good, and leave the rest.`} />
        <P t={`**8. Asking through the dead, or at graves.** Scholars differ on tawassul through the Prophet ﷺ (see the blind man's section). What all agree on is asking Allah directly, through His names, through your good deeds, and through the dua of a living righteous person. Keep it to what is agreed upon.`} />
        <P t={`**9. Only asking when you are desperate.** "Let one of you ask his Lord for his every need, even for the strap of his sandal" (Tirmidhi 3604). Ask in ease, so that you are known in hardship.`} />
        <P t={`**10. Forgetting the means.** Pray, then act. The Prophet ﷺ said: "Tie your camel, then trust in Allah" (Tirmidhi 2517). The dua for a job goes with applying for the job; the dua for marriage goes with looking for a spouse; the dua for an exam goes with studying. See our [Dua for Success](/duas/dua-for-success) page.`} />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & Grading">
        <P t={`Every dua on this page carries its source, and the grading where it matters:`} />
        <Ul
          items={[
            `**Sahih (authentic):** The blind man's dua (Tirmidhi 3578 — hasan sahih gharib per at-Tirmidhi; sahih per al-Hakim, adh-Dhahabi, al-Albani), Yunus's dua (Tirmidhi 3505, sahih per al-Albani), La sahla (Ibn Hibban 2427, sahih per Ibn Hajar and al-Albani), the comprehensive dua (Ibn Majah 3846, sahih per al-Albani), the distressed dua (Bukhari 6346, Muslim 2730), praying when distressed (Abu Dawud 1319, hasan per al-Albani), the three men in the cave (Bukhari 2272), the three-ways answer (Ahmad 11133, hasan).`,
            `**Hasan (good):** Ya Hayyu ya Qayyum (Tirmidhi 3524), the shoelace hadith (Tirmidhi 3604, hasan per Darussalam; sahih per al-Suyuti; gharib per at-Tirmidhi).`,
            `**Disputed — stated honestly:** "Whoever does not ask Allah, He gets angry with him" (Tirmidhi 3373 — hasan per al-Albani and Ahmad Shakir; da'if per Darussalam and Zubayr 'Ali Za'i). The tawassul question (see the blind man's section).`,
            `**Very weak — labelled, not hidden:** The Tirmidhi 479 Hajat dua (da'if jiddan per al-Albani; gharib per at-Tirmidhi; Fa'id weak, matruk per Ahmad; Ibn Majah 1384, same weakness).`,
            `**Fabricated — labelled, never taught:** The 12-rak'ah Salat al-Hajah (Ibn al-Jawzi, al-Mawdu'at 2/63; al-Albani confirmed).`,
            `**No source:** The fixed counts on some Hajat pages (324x, 134x, 111x, 15 days) — no hadith behind the numbers.`,
          ]}
        />
        <P t={`No dua on this page is invented, and no count is given without its source. Where a count comes from the hadith, it is stated. Where it does not, no count is claimed.`} />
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

      <hr className="border-[var(--line)]" />

      <p className="leading-[1.7]">
        <em>
          {"This page is a guide, not a fatwa. If you are unsure about a ruling, ask your local scholar. For guidance when you cannot decide, see our "}
          <TextLink href="/duas/istikhara-dua">{"Dua Istikhara"}</TextLink>
          {" page, for worry see "}
          <TextLink href="/duas/dua-for-anxiety">{"Dua for Anxiety"}</TextLink>
          {", and browse all our guides on the "}
          <TextLink href="/duas">{"duas hub"}</TextLink>
          {"."}
        </em>
      </p>

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
