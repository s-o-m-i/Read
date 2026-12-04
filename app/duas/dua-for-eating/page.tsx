import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Eating: Before & After Meals";
const description = "Duas before and after eating — Bismillah, the after-meal dua, and duas for the host and for milk, with Arabic, transliteration and every source checked.";
const canonical = "https://tasbihhub.com/duas/dua-for-eating";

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
    question: "1. What is the dua before eating?",
    answer: `One word: **Bismillah** — "In the name of Allah" (Bukhari 5376, Muslim 2022). The Prophet ﷺ taught it to a young boy at his table, with two manners: eat with your right hand, and eat from what is in front of you.`,
  },
  {
    question: "2. What is the dua after eating?",
    answer: `"Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah" — "All praise is for Allah who fed me this and provided it for me, without any might or power on my part." The Prophet ﷺ said whoever says it after eating has his past sins forgiven (Tirmidhi 3458, hasan).`,
  },
  {
    question: "3. What do I say if I forget Bismillah before eating?",
    answer: `Say "Bismillahi awwalahu wa akhirahu" — "In the name of Allah, at its beginning and at its end" — the moment you remember, plate half empty or not (Tirmidhi 1858, Abu Dawud 3767, sahih per al-Albani).`,
  },
  {
    question: `4. Is "Alhamdu lillahilladhi at'amana wa saqana wa ja'alana muslimin" sahih?`,
    answer: `No — it is in Abu Dawud (3850) but its chain is graded weak by al-Albani and Shu'ayb al-Arna'ut. Hanafi muftis still teach it, and its meaning is sound praise, so saying it is fine. But the strongest wordings are the Tirmidhi 3458 dua and the Bukhari 5458 dua.`,
  },
  {
    question: "5. What is the dua for drinking milk?",
    answer: `"Allahumma barik lana fihi wa zidna minhu" — "O Allah, bless it for us, and grant us increase in it" (Tirmidhi 3455, hasan). For other food, the same hadith gives: "Allahumma barik lana fihi wa at'imna khayran minhu" — "and feed us with what is better than it."`,
  },
  {
    question: "6. What is the dua for the host after eating at their home?",
    answer: `"Allahumma barik lahum fima razaqtahum, waghfir lahum warhamhum" — "O Allah, bless them in what You have provided for them, and forgive them and have mercy on them" (Muslim 2042). It is the prophetic gift you leave with the people who fed you.`,
  },
  {
    question: "7. What should I say before drinking water?",
    answer: `Bismillah before, and Alhamdulillah after. "Allah is pleased with His servant who eats a meal and praises Him for it, or drinks a drink and praises Him for it" (Muslim 2734). Drink in three breaths, taking the cup away from your mouth to breathe between each — the Prophet ﷺ used to breathe three times in the course of a drink (Muslim 2028) — and do not breathe into the vessel.`,
  },
  {
    question: "8. Does the dua after eating really forgive sins?",
    answer: `The hadith (Tirmidhi 3458) says whoever says it after eating has his past sins forgiven. Most scholars grade it hasan; a few call it weak. The forgiveness is of minor sins. And the promise is for past sins only — Abu Dawud's addition of "and later sins" is not in al-Albani's grading.`,
  },
  {
    question: "9. What is the dua for breaking fast at someone's home?",
    answer: `"Aftara 'indakumus-sa'imun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah" — "May those who fast break their fast with you, may the righteous eat your food, and may the angels send blessings upon you" (Abu Dawud 3854, sahih). The full iftar guide is on our [Dua for Ramadan](/duas/dua-for-ramadan) page.`,
  },
  {
    question: "10. Why should we eat together as a family?",
    answer: `"Eat together and not separately, for the blessing is associated with the company" (Ibn Majah 3287). And: "Gather together over your food and mention Allah's name over it, and it will be blessed for you" (Abu Dawud 3764). Family meals are a Sunnah, not just a habit.`,
  },
  {
    question: `11. Is it Sunnah to say "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar" before eating?`,
    answer: `No — not as the Prophet's ﷺ words. Only the first half is found, as the words of 'Ali ibn Abi Talib (Musnad Ahmad 1313), and the chain is very weak. The Sunnah before eating is Bismillah.`,
  },
  {
    question: "12. Can children say the same duas?",
    answer: `Yes — the before-eating dua was taught to a child, 'Umar ibn Abi Salamah, at the Prophet's ﷺ own table (Bukhari 5376). Bismillah before, the short after-eating dua after, and the host dua when visiting relatives — that is the whole set for a child.`,
  },
  {
    question: "13. What did the Prophet ﷺ do if he did not like the food?",
    answer: `He never criticised it. "If he liked it he ate it, and if he disliked it he left it" (Bukhari 3563, Muslim 2064). He did not say "no salt" or "too spicy" at the table.`,
  },
  {
    question: "14. Is there a dua for eating dates or fruit?",
    answer: `There is no specific dua for dates or fruit in the authentic hadiths. Say Bismillah before and Alhamdulillah after, like any food. The Prophet ﷺ loved dates and would eat them with cucumber or butter — but no special dua is reported for them.`,
  },
  {
    question: "15. Does Bismillah make the food blessed?",
    answer: `Yes — in the sense the hadiths describe: when Allah's name is mentioned, shaytan has no share in the meal (Muslim 2017, 2018), and when a family eats together and mentions Allah's name, the food is blessed for them (Abu Dawud 3764). The blessing is in the remembrance, not in the syllables alone.`,
  },
];

/** Plain-text version for the FAQPage schema: the draft's markdown markers removed, wording unchanged. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const toc = [
  { id: "bismillah-before-eating", label: "Bismillah Before Eating — The Dua Before Eating" },
  { id: "if-you-forget-bismillah", label: "If You Forget Bismillah" },
  { id: "the-dua-after-eating", label: "The Dua After Eating — The One With Forgiveness" },
  { id: "the-bukhari-dua-after-eating", label: "The Bukhari Dua After Eating" },
  { id: "the-dua-most-families-teach-first", label: "The Dua Most Families Teach First — An Honest Note" },
  { id: "duas-for-food-and-milk", label: "Duas for Food and Milk" },
  { id: "dua-for-the-host", label: "Dua for the Host — When Someone Feeds You" },
  { id: "eating-together", label: "Eating Together — The Blessing Is in the Company" },
  { id: "the-manners-of-eating", label: "The Manners of Eating" },
  { id: "drinking-the-sunnah-of-drinking", label: "Drinking — The Sunnah of Drinking" },
  { id: "when-you-are-fasting-and-someone-offers-you-food", label: "When You Are Fasting and Someone Offers You Food" },
  { id: "what-the-quran-says-about-food", label: "What the Quran Says About Food" },
  { id: "when-to-make-dua-around-food", label: "When to Make Dua Around Food" },
  { id: "dua-for-eating-at-a-glance", label: "Dua for Eating at a Glance" },
  { id: "a-7-day-plan-to-teach-the-family", label: "A 7-Day Plan to Teach the Family" },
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
              <td key={index} className={td}>{cell}</td>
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

export default function DuaForEatingPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Eating" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Eating: Before & After Meals"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
        <P t={`The dua before eating is one word: **Bismillah** — "In the name of Allah" (Bukhari 5376, Muslim 2022). The dua after eating is **"Alhamdulillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah"** — "All praise is for Allah who fed me this and provided it for me, without any might or power on my part" — and the Prophet ﷺ said whoever says it has his past sins forgiven (Tirmidhi 3458).`} />
        <P t={`Three meals a day, every day, is three chances to remember Allah — and Allah is pleased with the servant who eats a meal and praises Him for it (Muslim 2734). This guide gives you the duas before and after eating in Arabic, transliteration and translation, with every source checked and graded.`} />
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

      <Section id="bismillah-before-eating" title="Bismillah Before Eating — The Dua Before Eating">
        <P t={`'Umar ibn Abi Salamah was a young boy in the Prophet's ﷺ household, and his hand used to wander all over the shared dish. The Prophet ﷺ did not scold him or send him from the table. He said: "O boy, say Bismillah, eat with your right hand, and eat from what is in front of you." (Bukhari 5376, Muslim 2022)`} />
        <P t={`That is the whole dua before eating. One word:`} />
        <ArabicBlock text={"بِسْمِ اللَّهِ"} />
        <Translit text={"Bismillah."} />
        <P t={`**Translation:** "In the name of Allah."`} />
        <P t={`Three table manners in one gentle sentence, given to a little boy in the middle of a meal. If you are teaching your children, this hadith is the model: no scolding, just three short instructions.`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="Bismillah — word by word"
          rows={[
            ["بِسْمِ", "Bismi", "In the name of"],
            ["اللَّهِ", "Allahi", "Allah"],
          ]}
        />
        <P t={`**Why it matters.** The Prophet ﷺ said: "Satan considers that food lawful on which Allah's name is not mentioned" (Muslim 2017). And when a man enters his home and mentions Allah at his food, Shaytan says: "You have no lodging for the night and no supper" (Muslim 2018). Bismillah is not a formality — it is what keeps shaytan off your plate.`} />
        <P t={`**The three manners that go with it:**`} />
        <Ul
          items={[
            `**Say Bismillah** — before the first bite, and before drinking too.`,
            `**Eat with your right hand** — "Eat with your right hand, for Shaytan eats with his left hand" (Muslim 2020).`,
            `**Eat from what is in front of you** — not from your companion's side of the dish.`,
          ]}
        />
      </Section>

      <Section id="if-you-forget-bismillah" title="If You Forget Bismillah">
        <P t={`It happens to everyone — you are hungry, you are rushing, and the first bite is already gone. The Sunnah already made room for that. 'Aishah reported that the Prophet ﷺ said: "When any one of you eats, let him mention the name of Allah. If he forgets to mention the name of Allah at the beginning, then let him say: 'Bismillahi awwalahu wa akhirahu.'" (Tirmidhi 1858, Abu Dawud 3767, Ibn Majah 3264, sahih per al-Albani)`} />
        <ArabicBlock text={"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ"} />
        <Translit text={"Bismillahi awwalahu wa akhirahu."} />
        <P t={`**Translation:** "In the name of Allah, at its beginning and at its end."`} />
        <P t={`Say it the moment you remember — plate half empty or not — and continue your meal. Tirmidhi's wording is "Bismillahi fi awwalihi wa akhirihi" — the same meaning. Use whichever you learn first.`} />
      </Section>

      <Section id="the-dua-after-eating" title="The Dua After Eating — The One With Forgiveness">
        <P t={`When you finish eating, say:`} />
        <ArabicBlock text={"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ"} />
        <Translit text={"Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah."} />
        <P t={`**Translation:** "All praise is for Allah who fed me this and provided it for me, without any might or power on my part."`} />
        <P t={`Mu'adh ibn Anas reported that the Prophet ﷺ said: "Whoever eats food and then says [this], his past sins shall be forgiven." (Tirmidhi 3458, Abu Dawud 4023, Ibn Majah 3285)`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="The dua after eating — word by word"
          rows={[
            ["الْحَمْدُ", "Al-hamdu", "All praise is"],
            ["لِلَّهِ", "lillahi", "for Allah"],
            ["الَّذِي", "alladhi", "who"],
            ["أَطْعَمَنِي", "at'amani", "fed me"],
            ["هَذَا", "hadha", "this"],
            ["وَرَزَقَنِيهِ", "wa razaqanihi", "and provided it for me"],
            ["مِنْ غَيْرِ", "min ghayri", "without"],
            ["حَوْلٍ", "hawlin", "any might"],
            ["مِنِّي", "minni", "on my part"],
            ["وَلاَ قُوَّةٍ", "wa la quwwah", "and no power"],
          ]}
        />
        <P t={`The heart of the dua is the last phrase: "without any might or power on my part." The food reached you by Allah's gift, not your own strength. Pure praise, joined to humility — that is why the reward is so large.`} />
        <P t={`**Grading — stated honestly.** At-Tirmidhi called it *hasan gharib*. Al-Albani, Ibn Hajar and Ibn al-Qayyim graded it hasan. But some scholars — Ibn Muflih, al-Munawi and Shu'ayb al-Arna'ut — called it weak, because of one narrator, Abu Marhum. The majority view is hasan, and that is the view this page follows. Two more honest notes: Abu Dawud's version adds "and later sins" — al-Albani graded it hasan *without* those words, so the promise you can rely on is forgiveness of **past** sins. And the forgiveness is of **minor** sins, as the scholars explain.`} />
      </Section>

      <Section id="the-bukhari-dua-after-eating" title="The Bukhari Dua After Eating">
        <P t={`Abu Umamah reported that whenever the Prophet's ﷺ dining sheet was taken away — when he finished his meal — he would say:`} />
        <ArabicBlock text={"الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا"} />
        <Translit text={"Alhamdu lillahi kathiran tayyiban mubarakan fih, ghayra makfiyyin wa la muwadda'in wa la mustaghnan 'anhu, Rabbana."} />
        <P t={`**Translation:** "All praise is for Allah, abundant, good and blessed praise — praise that is never enough, never abandoned, and never done without, our Lord." (Bukhari 5458)`} />
        <P t={`The middle part is hard to translate neatly. The scholars explain it as praise that never reaches its full due, that we never stop giving, and that we are never free of needing — because we never stop needing Allah's provision.`} />
        <P t={`**The second Bukhari wording.** In the next hadith (Bukhari 5459), Abu Umamah reports another wording the Prophet ﷺ used: "Alhamdu lillahilladhi kafana wa awana" — "All praise is for Allah who has sufficed us and given us shelter." Either can be said after a meal.`} />
      </Section>

      <Section id="the-dua-most-families-teach-first" title="The Dua Most Families Teach First — An Honest Note">
        <P t={`In Pakistan and India, the first after-eating dua most children learn is:`} />
        <ArabicBlock text={"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ"} />
        <Translit text={"Alhamdu lillahilladhi at'amana wa saqana wa ja'alana muslimin."} />
        <P t={`**Translation:** "All praise is for Allah who fed us, gave us drink and made us Muslims."`} />
        <P t={`It is in Sunan Abi Dawud (3850), from Abu Sa'id al-Khudri. But **al-Albani and Shu'ayb al-Arna'ut graded its chain weak**. Hanafi muftis still teach it, and its meaning is sound praise — so there is no harm in saying it. But if you want the wording with the strongest chain, use the Tirmidhi 3458 dua above, or the Bukhari 5458 dua. This is the kind of honest note this site makes and most eating pages do not: islamtics, for example, prints this weak dua as *the* dua after eating, without its grading.`} />
      </Section>

      <Section id="duas-for-food-and-milk" title="Duas for Food and Milk">
        <P t={`Ibn 'Abbas and Khalid ibn al-Walid once went with the Prophet ﷺ to the house of Maymunah, who brought them a bowl of milk. The Prophet ﷺ drank, and Ibn 'Abbas was on his right and Khalid on his left. He said to Ibn 'Abbas: "The drink is for you — if you wish, you may give it to Khalid." Ibn 'Abbas said: "I would not prefer anyone above myself for your leftovers." Then the Prophet ﷺ taught them both duas (Tirmidhi 3455):`} />
        <P t={`**For food:**`} />
        <ArabicBlock text={"اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ"} />
        <Translit text={"Allahumma barik lana fihi wa at'imna khayran minhu."} />
        <P t={`**Translation:** "O Allah, bless it for us, and feed us with what is better than it."`} />
        <P t={`**For milk:**`} />
        <ArabicBlock text={"اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ"} />
        <Translit text={"Allahumma barik lana fihi wa zidna minhu."} />
        <P t={`**Translation:** "O Allah, bless it for us, and grant us increase in it."`} />
        <P t={`He added: "There is nothing that suffices in the place of food and drink except milk." (Tirmidhi 3455, hasan per at-Tirmidhi and al-Albani)`} />
        <P t={`**Word by word — the food dua:**`} />
        <WordTable
          label="The food dua — word by word"
          rows={[
            ["اللَّهُمَّ", "Allahumma", "O Allah"],
            ["بَارِكْ", "barik", "bless"],
            ["لَنَا", "lana", "for us"],
            ["فِيهِ", "fihi", "in it"],
            ["وَأَطْعِمْنَا", "wa at'imna", "and feed us"],
            ["خَيْرًا مِنْهُ", "khayran minhu", "better than it"],
          ]}
        />
      </Section>

      <Section id="dua-for-the-host" title="Dua for the Host — When Someone Feeds You">
        <P t={`'Abdullah ibn Busr's family once hosted the Prophet ﷺ. When he was leaving, his father held the reins of his animal and asked him to pray for them. He said (Muslim 2042):`} />
        <ArabicBlock text={"اللَّهُمَّ بَارِكْ لَهُمْ فِي مَا رَزَقْتَهُمْ وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ"} />
        <Translit text={"Allahumma barik lahum fima razaqtahum, waghfir lahum warhamhum."} />
        <P t={`**Translation:** "O Allah, bless them in what You have provided for them, and forgive them and have mercy on them."`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="The host dua — word by word"
          rows={[
            ["اللَّهُمَّ", "Allahumma", "O Allah"],
            ["بَارِكْ", "barik", "bless"],
            ["لَهُمْ", "lahum", "for them"],
            ["فِي مَا", "fima", "in what"],
            ["رَزَقْتَهُمْ", "razaqtahum", "You have provided them"],
            ["وَاغْفِرْ", "waghfir", "and forgive"],
            ["لَهُمْ", "lahum", "them"],
            ["وَارْحَمْهُمْ", "warhamhum", "and have mercy on them"],
          ]}
        />
        <P t={`It is a short way to thank a host: ask Allah to bless their provision, forgive them and show them mercy. Teach it to your children before they leave a relative's house — it is the prophetic gift you leave with the people who fed you.`} />
        <P t={`**The dua for the one who gives you food or drink.** The Prophet ﷺ also taught: "Allahumma at'im man at'amani, wasqi man saqani" — "O Allah, feed the one who has fed me, and give drink to the one who has given me drink." (Muslim 2055)`} />
        <P t={`**If you break your fast at someone's home.** Say: "Aftara 'indakumus-sa'imun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah" — "May those who fast break their fast with you, may the righteous eat your food, and may the angels send blessings upon you." (Abu Dawud 3854, sahih per al-Albani) See the full iftar guide on our [Dua for Ramadan](/duas/dua-for-ramadan) page.`} />
      </Section>

      <Section id="eating-together" title="Eating Together — The Blessing Is in the Company">
        <P t={`The Companions once said to the Prophet ﷺ: "Messenger of Allah, we eat but we are not satisfied." He said: "Perhaps you eat separately." They said: "Yes." He said: "Gather together over your food and mention Allah's name over it, and it will be blessed for you." (Abu Dawud 3764)`} />
        <P t={`And: "Eat together and not separately, for the blessing is associated with the company." (Ibn Majah 3287, hasan per Darussalam)`} />
        <P t={`**Grading note:** the Abu Dawud 3764 narration is graded hasan by al-Albani but weak by some scholars, because some narrators are unknown. The Ibn Majah 3287 narration is hasan. Either way, the teaching is clear: eat together as a family, and say Bismillah together. The Prophet ﷺ also said that food for one is enough for two, and food for two is enough for four (agreed upon, Bukhari and Muslim) — share, and it stretches.`} />
      </Section>

      <Section id="the-manners-of-eating" title="The Manners of Eating">
        <P t={`The duas sit inside a set of manners the Prophet ﷺ taught — and the manners are part of the worship:`} />
        <Ul
          items={[
            `**Say Bismillah, eat with your right hand, eat from what is in front of you.** (Bukhari 5376, Muslim 2022)`,
            `**Never criticise the food.** Abu Hurayrah said: "The Messenger of Allah ﷺ never criticised any food. If he liked it he ate it, and if he disliked it he left it." (Bukhari 3563, Muslim 2064, agreed upon) Correcting a real fault in the cooking is not the same as complaining — but "no salt", "too spicy", "not like mother's" at the table is the opposite of gratitude.`,
            `**Do not eat while reclining.** "I do not eat while reclining" (Bukhari). Sit upright, the way someone eats who means to eat a little and thank Allah for it.`,
            `**Wash your hands.** The blessing of food is in washing before it and after it — though the narration on this is weak (Abu Dawud), washing hands is plain good sense and the practice of the Prophet's ﷺ household.`,
            `**Do not waste.** "Eat and drink, but do not be excessive. Indeed, He does not like those who commit excess." (Quran 7:31) Take what you will eat, and finish what you take.`,
          ]}
        />
      </Section>

      <Section id="drinking-the-sunnah-of-drinking" title="Drinking — The Sunnah of Drinking">
        <P t={`Drinking has its own Sunnah, and it follows the same pattern as eating: Bismillah, then Alhamdulillah.`} />
        <P t={`**Drink in three breaths.** Anas ibn Malik reported that the Prophet ﷺ used to breathe three times in the course of a drink — he drank in three gulps, taking the cup away from his mouth to breathe between each (Muslim 2028). He also said: "Do not drink in one gulp like a camel, but drink in two or three times, mentioning Allah's name when you drink, and praising Him when you finish" (Tirmidhi 1885 — gharib per at-Tirmidhi, graded weak by the scholars who assessed its chain; the practice itself rests on the sahih Muslim 2028 report).`} />
        <P t={`**Do not breathe into the vessel.** The Prophet ﷺ forbade breathing into the drinking vessel (Bukhari and Muslim, Abu Qatadah) and forbade blowing into the drink (Tirmidhi 1887). Take the cup away from your mouth to breathe — that is the Sunnah, and it is also plain good manners.`} />
        <P t={`**Sit down to drink.** The Prophet ﷺ drank sitting down. Standing to drink is not forbidden — he was once seen drinking Zamzam standing — but sitting is his usual way, and it is the calmer one.`} />
        <P t={`**Say Bismillah before and Alhamdulillah after.** "Allah is pleased with His servant who eats a meal and praises Him for it, or drinks a drink and praises Him for it" (Muslim 2734). A glass of water, said over with Bismillah and finished with Alhamdulillah, is worship too.`} />
      </Section>

      <Section id="when-you-are-fasting-and-someone-offers-you-food" title="When You Are Fasting and Someone Offers You Food">
        <P t={`"If any one of you is invited, he should accept. In case he is fasting, he should pray [for the hosts], and if he is not fasting he should eat." (Muslim 1431)`} />
        <P t={`And in another narration: "Let him say: 'I am fasting.'" (Muslim 1150)`} />
        <P t={`So if you are fasting and someone invites you to eat: go, tell them you are fasting, and make dua for them — the host dua on this page (Muslim 2042) is exactly what to say. If the fast is voluntary, you have the choice: you may break it and eat, especially if it will please the one who invited you, or you may continue fasting (Ahmad 26353, Umm Hani — the Prophet ﷺ said the one observing a voluntary fast has the choice). If it is an obligatory fast — Ramadan, or a make-up fast — you do not break it for an invitation.`} />
      </Section>

      <Section id="what-the-quran-says-about-food" title="What the Quran Says About Food">
        <P t={`**Eat what is lawful and good, and be grateful.** "So eat of what Allah has provided for you, [which is] lawful and good. And be grateful for the favour of Allah, if it is [indeed] Him you worship." (Quran 16:114)`} />
        <P t={`**Gratitude brings increase.** "If you are grateful, I will surely increase you [in favour]." (Quran 14:7) The after-eating dua is gratitude in words — and gratitude is what turns a meal into worship.`} />
        <P t={`**Food is a sign.** "O messengers, eat from the good foods and work righteousness. Indeed, I, of what you do, am Knowing." (Quran 23:51) Even the messengers were told to eat from the good — food is not beneath worship, it is part of it. See our [Dua for Rizq](/duas/dua-for-rizq) page for the duas of provision.`} />
      </Section>

      <Section id="when-to-make-dua-around-food" title="When to Make Dua Around Food">
        <TextTable
          label="When to make dua around food"
          headers={["Moment", "What to say"]}
          rows={[
            ["Before eating", "Bismillah (Bukhari 5376)"],
            ["Before drinking", "Bismillah, drink in three breaths, Alhamdulillah after (Muslim 2028, 2734)"],
            ["Forgot Bismillah", "Bismillahi awwalahu wa akhirahu (Abu Dawud 3767)"],
            ["During the meal", "Allahumma barik lana fihi wa at'imna khayran minhu (Tirmidhi 3455)"],
            ["Drinking milk", "Allahumma barik lana fihi wa zidna minhu (Tirmidhi 3455)"],
            ["After eating", "Alhamdu lillahilladhi at'amani hadha (Tirmidhi 3458) or the Bukhari dua (5458)"],
            ["At someone's home", "Allahumma barik lahum fima razaqtahum (Muslim 2042)"],
            ["Breaking fast at a host", "Aftara 'indakumus-sa'imun (Abu Dawud 3854)"],
            ["Fasting and invited", `Say "I am fasting" and pray for the host (Muslim 1150, 1431)`],
            ["After any morsel or drink", "Alhamdulillah (Muslim 2734)"],
          ]}
        />
      </Section>

      <Section id="dua-for-eating-at-a-glance" title="Dua for Eating at a Glance">
        <TextTable
          label="Dua for eating at a glance"
          headers={["Dua", "When", "Source"]}
          rows={[
            ["Bismillah", "Before eating and drinking", "Bukhari 5376, Muslim 2022"],
            ["Bismillahi awwalahu wa akhirahu", "Forgot Bismillah", "Abu Dawud 3767, Tirmidhi 1858"],
            ["Alhamdu lillahilladhi at'amani hadha", "After eating", "Tirmidhi 3458 (hasan)"],
            ["Alhamdu lillahi kathiran tayyiban", "When the meal is cleared", "Bukhari 5458"],
            ["Alhamdu lillahilladhi kafana wa awana", "After eating (second wording)", "Bukhari 5459"],
            ["Allahumma barik lana fihi wa at'imna khayran minhu", "During the meal", "Tirmidhi 3455 (hasan)"],
            ["Allahumma barik lana fihi wa zidna minhu", "Drinking milk", "Tirmidhi 3455 (hasan)"],
            ["Allahumma barik lahum fima razaqtahum", "For the host", "Muslim 2042"],
            ["Allahumma at'im man at'amani", "For the one who feeds you", "Muslim 2055"],
            ["Aftara 'indakumus-sa'imun", "Breaking fast at a host", "Abu Dawud 3854"],
            ["Alhamdu lillahilladhi at'amana wa saqana", "After eating (popular)", "Abu Dawud 3850 (weak)"],
            ["Bismillah + three breaths", "Drinking", "Muslim 2028, 2734"],
            [`"I am fasting" + pray for the host`, "Fasting and invited", "Muslim 1150, 1431"],
          ]}
        />
      </Section>

      <Section id="a-7-day-plan-to-teach-the-family" title="A 7-Day Plan to Teach the Family">
        <P t={`**Day 1 — Bismillah.** Say it out loud before every meal, and teach the children to say it with you. One word — nothing else today.`} />
        <P t={`**Day 2 — The right hand and in front of you.** Add the two manners from the boy's hadith. If a child reaches across the dish, gently remind them: "eat from what is in front of you."`} />
        <P t={`**Day 3 — The forgotten Bismillah.** Teach "Bismillahi awwalahu wa akhirahu" — and use it yourself the first time you forget, so they see it is normal.`} />
        <P t={`**Day 4 — The after-eating dua.** Learn "Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah" — one phrase at a time, over the week. Start with "Alhamdu lillahilladhi at'amani hadha" and add the rest.`} />
        <P t={`**Day 5 — The Bukhari dua.** Learn "Alhamdu lillahi kathiran tayyiban mubarakan fihi" as the second after-meal dua. Alternate the two across the week.`} />
        <P t={`**Day 6 — The host dua.** Teach "Allahumma barik lahum fima razaqtahum" — and use it the next time you eat at a relative's house, out loud, so they hear you thank the host.`} />
        <P t={`**Day 7 — Eat together.** One meal, whole family, no phones, Bismillah together, Alhamdulillah together. That is the habit.`} />
        <P t={`Practise each dua with the counter on [TasbihHub](/) — set the count and repeat until it is in your memory.`} />
      </Section>

      <Section id="10-common-mistakes" title="10 Common Mistakes">
        <P t={`**1. Teaching "Bismillahi wa barakatillah" as the before-eating dua.** It has no source. The Sunnah before eating is one word: Bismillah.`} />
        <P t={`**2. Teaching "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar" as the Prophet's ﷺ dua.** Only the first half is found, as the words of 'Ali ibn Abi Talib (Musnad Ahmad 1313), not the Prophet ﷺ — and the chain is very weak. Say it as a general dua if you like, but do not teach it as Sunnah.`} />
        <P t={`**3. Printing the weak iftar dua as the iftar dua.** "Allahumma laka sumtu wa 'ala rizqika aftartu" (Abu Dawud 2358) is weak — mursal, da'if per al-Albani. The correct iftar dua is "Dhahabaz-zama'u..." (Abu Dawud 2357). See our [Dua for Ramadan](/duas/dua-for-ramadan) page.`} />
        <P t={`**4. Teaching "at'amana wa saqana wa ja'alana muslimin" as sahih.** It is Abu Dawud 3850, weak per al-Albani and al-Arna'ut. Its meaning is sound, so saying it is fine — but the strongest wordings are Tirmidhi 3458 and Bukhari 5458.`} />
        <P t={`**5. Eating with the left hand.** "Eat with your right hand, for Shaytan eats with his left hand" (Muslim 2020). Teach children early; it is one of the three manners in the boy's hadith.`} />
        <P t={`**6. Criticising the food.** "The Prophet ﷺ never criticised any food" (Bukhari 3563). If you dislike it, leave it quietly. Complaining at the table is the opposite of the gratitude the after-eating dua expresses.`} />
        <P t={`**7. Eating alone, always.** "Eat together and not separately, for the blessing is associated with the company" (Ibn Majah 3287). Family meals are a Sunnah, not just a habit.`} />
        <P t={`**8. Wasting food.** "Eat and drink, but do not be excessive" (Quran 7:31). Take what you will eat. The Prophet ﷺ would lick his fingers and the plate clean — nothing wasted.`} />
        <P t={`**9. Forgetting to praise Allah after drinking.** "Allah is pleased with His servant who eats a meal and praises Him for it, or drinks a drink and praises Him for it" (Muslim 2734). Alhamdulillah after a glass of water counts too.`} />
        <P t={`**10. Treating the duas as magic words.** Bismillah does not make haram food halal, and the after-eating dua does not forgive sins you keep committing on purpose. The duas are gratitude and remembrance — the reward follows the sincerity, not the syllables.`} />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & Grading">
        <P t={`Every dua on this page carries its source, and the grading where it matters:`} />
        <Ul
          items={[
            `**Sahih (authentic):** Bismillah (Bukhari 5376, Muslim 2022), the forgotten-Bismillah dua (Abu Dawud 3767, Tirmidhi 1858, sahih per al-Albani), the Bukhari after-eating duas (5458, 5459), the host dua (Muslim 2042), the feed-the-feeder dua (Muslim 2055), the iftar-at-a-host dua (Abu Dawud 3854), Allah-is-pleased (Muslim 2734), never criticised food (Bukhari 3563, agreed upon).`,
            `**Hasan (good):** The after-eating forgiveness dua (Tirmidhi 3458 — hasan gharib per at-Tirmidhi; hasan per al-Albani, Ibn Hajar, Ibn al-Qayyim), the food and milk duas (Tirmidhi 3455 — hasan per at-Tirmidhi and al-Albani), eat together (Ibn Majah 3287, hasan per Darussalam).`,
            `**Disputed — stated honestly:** The Tirmidhi 3458 dua is called weak by Ibn Muflih, al-Munawi and Shu'ayb al-Arna'ut (one narrator, Abu Marhum). The eat-together narration in Abu Dawud 3764 is hasan per al-Albani but weak per some scholars.`,
            `**Weak — labelled, not hidden:** "Alhamdu lillahilladhi at'amana wa saqana wa ja'alana muslimin" (Abu Dawud 3850, da'if per al-Albani and al-Arna'ut); "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar" as a Prophetic dua (very weak chain; the first half is 'Ali's words, Musnad Ahmad 1313); the iftar dua "Allahumma laka sumtu" (Abu Dawud 2358, da'if per al-Albani).`,
            `**No source:** "Bismillahi wa barakatillah" before eating; "Allahumma barik lana fi ta'amana" — neither is from the Prophet ﷺ.`,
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
          {"This page is a guide, not a fatwa. If you are unsure about a ruling, ask your local scholar. For the full Ramadan eating guide, see our "}
          <TextLink href="/duas/dua-for-ramadan">{"Dua for Ramadan"}</TextLink>
          {" page, for provision see "}
          <TextLink href="/duas/dua-for-rizq">{"Dua for Rizq"}</TextLink>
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
