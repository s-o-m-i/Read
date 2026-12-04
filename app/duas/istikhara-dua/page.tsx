import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "../dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title =
  "Istikhara Dua: How to Pray Salat al-Istikhara — Arabic, Transliteration, Translation & Steps";
const metaTitle = "Istikhara Dua: How to Pray Salat al-Istikhara";
const description =
  "Istikhara dua in Arabic, transliteration and English translation (Sahih al-Bukhari 1166). Learn how to pray Salat al-Istikhara step by step, when to pray it, whether you need a dream, and what to do after.";
const canonical = `${SITE_URL}/duas/istikhara-dua`;

export const metadata: Metadata = {
  title: metaTitle,
  description:
    "Istikhara dua in Arabic, transliteration and English translation — how to pray Salat al-Istikhara step by step, when to pray it, and dreams.",
  alternates: { canonical },
  openGraph: {
    title: metaTitle,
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

const ARABIC =
  "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلاَ أَقْدِرُ، وَتَعْلَمُ وَلاَ أَعْلَمُ، وَأَنْتَ عَلاَّمُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي بِهِ";
const TRANSLITERATION =
  "Allahumma inni astakhiruka bi'ilmika, wa astaqdiruka bi-qudratika, wa as'aluka min fadlika al-'azim. Fa innaka taqdiru wa la aqdiru, wa ta'lamu wa la a'lamu, wa anta 'allamu al-ghuyub. Allahumma in kunta ta'lamu anna hadha al-amr khayrun li fi dini wa ma'ashi wa 'aqibati amri, faqdurhu li wa yassirhu li, thumma barik li fihi. Wa in kunta ta'lamu anna hadha al-amr sharrun li fi dini wa ma'ashi wa 'aqibati amri, fasrifhu 'anni, wasrifni 'anhu, waqdur li al-khayra haythu kana, thumma ardini bihi.";
const TRANSLATION =
  '"O Allah, I seek guidance from Your knowledge, and power from Your might, and I ask for Your great blessings. You are capable and I am not. You know and I do not, and You know the unseen. O Allah, if You know that this matter is good for my religion, my livelihood and the outcome of my affairs, then ordain it for me, make it easy for me, and bless me in it. And if You know that this matter is harmful for my religion, my livelihood and the outcome of my affairs, then keep it away from me and let me be away from it, and ordain for me whatever is good, and make me satisfied with it."';
const SHORT_ARABIC = "اللَّهُمَّ خِرْ لِي وَاخْتَرْ لِي";
const SHORT_TRANSLITERATION = "Allahumma khir li wakhtar li.";
const SHORT_TRANSLATION = '"O Allah, choose what is good for me, and select for me."';

const toc = [
  { id: "what-is", label: "What Is Dua Istikhara?" },
  { id: "arabic", label: "Istikhara Dua in Arabic" },
  { id: "transliteration", label: "Istikhara Dua Transliteration" },
  { id: "translation", label: "Istikhara Dua English Translation" },
  { id: "word-by-word", label: "Istikhara Dua Word by Word" },
  { id: "phrase-by-phrase", label: "The Meaning, Phrase by Phrase" },
  { id: "hadith", label: "The Hadith of Istikhara (Sahih al-Bukhari 1166)" },
  { id: "how-to", label: "How to Pray Istikhara Step by Step" },
  { id: "when", label: "When to Pray Istikhara — and When Not To" },
  { id: "dream", label: "Do You Have to Dream After Istikhara?" },
  { id: "how-many", label: "How Many Times Should I Repeat Istikhara?" },
  { id: "without-praying", label: "Can I Make the Istikhara Dua Without Praying?" },
  { id: "short-dua", label: "A Short Dua for Urgent Moments" },
  { id: "vs-istishara", label: "Istikhara vs Istishara: Seeking Guidance vs Seeking Counsel" },
  { id: "mistakes", label: "Common Mistakes When Praying Istikhara" },
  { id: "faq", label: "Frequently Asked Questions About Dua Istikhara" },
  { id: "print", label: "Print or Save This Page as PDF" },
  { id: "related", label: "Related Duas on TasbihHub" },
  { id: "sources", label: "Sources" },
] as const;

const glance: [string, string][] = [
  ["Source", "Sahih al-Bukhari 1166 (Book of Prayer at Night)"],
  ["Narrator", "Jabir ibn Abdullah (may Allah be pleased with him)"],
  ["Grade", "Sahih (authentic)"],
  ["Also recorded as", "Sahih al-Bukhari 6382 and 7390; Jami' at-Tirmidhi 480; Sunan Abi Dawud 1538; Sunan an-Nasa'i 3253; Sunan Ibn Majah 1383"],
  ["The prayer", "Two voluntary rak'ahs, other than the obligatory prayer"],
  ["Then", "Recite the Istikhara dua, naming your matter"],
  ["Dream required?", "No — the hadith mentions no dream, no sign, and no fixed feeling"],
  ["How many times?", "Once is enough; repeat only if you are still unsure"],
];

const words: [string, string, string][] = [
  ["اللَّهُمَّ", "Allahumma", "O Allah"],
  ["إِنِّي", "inni", "indeed I / truly I"],
  ["أَسْتَخِيرُكَ", "astakhiruka", "I seek the best choice from You"],
  ["بِعِلْمِكَ", "bi'ilmika", "by Your knowledge"],
  ["وَأَسْتَقْدِرُكَ", "wa astaqdiruka", "and I seek ability from You"],
  ["بِقُدْرَتِكَ", "bi-qudratika", "by Your power"],
  ["وَأَسْأَلُكَ", "wa as'aluka", "and I ask You"],
  ["مِنْ فَضْلِكَ الْعَظِيمِ", "min fadlika al-'azim", "from Your great bounty"],
  ["فَإِنَّكَ تَقْدِرُ", "fa innaka taqdiru", "for indeed You are able"],
  ["وَلاَ أَقْدِرُ", "wa la aqdiru", "and I am not able"],
  ["وَتَعْلَمُ", "wa ta'lamu", "and You know"],
  ["وَلاَ أَعْلَمُ", "wa la a'lamu", "and I do not know"],
  ["وَأَنْتَ عَلاَّمُ الْغُيُوبِ", "wa anta 'allamu al-ghuyub", "and You are the Knower of the unseen"],
  ["إِنْ كُنْتَ تَعْلَمُ", "in kunta ta'lamu", "if You know"],
  ["أَنَّ هَذَا الأَمْرَ", "anna hadha al-amr", "that this matter"],
  ["خَيْرٌ لِي", "khayrun li", "is good for me"],
  ["فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي", "fi dini wa ma'ashi wa 'aqibati amri", "in my religion, my livelihood, and the outcome of my affair"],
  ["فَاقْدُرْهُ لِي", "faqdurhu li", "then decree it for me"],
  ["وَيَسِّرْهُ لِي", "wa yassirhu li", "and make it easy for me"],
  ["ثُمَّ بَارِكْ لِي فِيهِ", "thumma barik li fihi", "then bless me in it"],
  ["وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الأَمْرَ شَرٌّ لِي", "wa in kunta ta'lamu anna hadha al-amr sharrun li", "and if You know that this matter is bad for me"],
  ["فَاصْرِفْهُ عَنِّي", "fasrifhu 'anni", "then turn it away from me"],
  ["وَاصْرِفْنِي عَنْهُ", "wasrifni 'anhu", "and turn me away from it"],
  ["وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ", "waqdur li al-khayra haythu kana", "and decree for me the good wherever it may be"],
  ["ثُمَّ أَرْضِنِي بِهِ", "thumma ardini bihi", "then make me content with it"],
];

const phrases: [string, string, string][] = [
  [
    "Allahumma inni astakhiruka bi'ilmika",
    "O Allah, I seek the best choice from You by Your knowledge",
    "Admits that Allah knows what is best and we do not.",
  ],
  [
    "Wa astaqdiruka bi-qudratika, wa as'aluka min fadlika al-'azim",
    "I seek ability from You by Your power, and I ask You from Your great bounty",
    "Asks for both the power to do it and the blessing in it.",
  ],
  [
    "Fa innaka taqdiru wa la aqdiru, wa ta'lamu wa la a'lamu, wa anta 'allamu al-ghuyub",
    "You are able and I am not; You know and I do not; You are the Knower of the unseen",
    "The heart of the dua: our knowledge stops where Allah's begins.",
  ],
  [
    "Allahumma in kunta ta'lamu anna hadha al-amr khayrun li… faqdurhu li wa yassirhu li thumma barik li fihi",
    "O Allah, if You know this matter is good for me… decree it for me, make it easy, and bless it",
    "Names the matter and asks for three things: decree, ease, and blessing.",
  ],
  [
    "Wa in kunta ta'lamu anna hadha al-amr sharrun li… fasrifhu 'anni wasrifni 'anhu",
    "And if You know this matter is bad for me… turn it away from me, and turn me away from it",
    "Asks for protection in both directions — the matter kept from us, and us kept from the matter.",
  ],
  [
    "Waqdur li al-khayra haythu kana, thumma ardini bihi",
    "Decree for me the good wherever it may be, then make me content with it",
    "The ending: whatever Allah chooses, we ask to be pleased with it.",
  ],
];

const comparison: [string, string, string][] = [
  ["Meaning", "Seeking the best choice from Allah", "Seeking counsel from people"],
  ["Who you ask", "Allah, through prayer and dua", "Knowledgeable, trustworthy people"],
  ["What it gives", "Allah's choice and blessing in what you cannot see", "Human knowledge, experience, and perspective"],
  ["Source", "Sahih al-Bukhari 1166", 'The Quran commands consultation: "and consult them in the matter" (Surah Aal-e-Imran 3:159)'],
  ["Order", "After you have done your research and consultation", "Before Istikhara — study the matter, then consult, then pray"],
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is the Istikhara dua?",
    answer:
      'The Istikhara dua is the supplication the Prophet Muhammad (peace be upon him) taught for seeking Allah\'s guidance in a decision. It is recited after praying two voluntary rak\'ahs, and it is recorded in Sahih al-Bukhari 1166, narrated by Jabir ibn Abdullah (may Allah be pleased with him). It begins with the words Allahumma inni astakhiruka bi\'ilmika — "O Allah, I seek the best choice from You by Your knowledge."',
  },
  {
    question: "How do you pray Istikhara step by step?",
    answer:
      "Make wudu, intend Istikhara in your heart, and pray two voluntary rak'ahs — reciting al-Fatihah and another surah in each (scholars recommend al-Kafirun in the first and al-Ikhlas in the second, though any surah is allowed). After the salam, praise Allah, send blessings on the Prophet (peace be upon him), recite the Istikhara dua, and name your matter where it says hadha al-amr (\"this matter\"). Then move forward with trust in Allah.",
  },
  {
    question: "What is the Istikhara dua in Arabic?",
    answer: ARABIC,
  },
  {
    question: "What is the transliteration of the Istikhara dua?",
    answer: TRANSLITERATION,
  },
  {
    question: "What is the English translation of the Istikhara dua?",
    answer: `${TRANSLATION} (Adapted from Sunnah.com, Sahih al-Bukhari 1166.)`,
  },
  {
    question: "Do I have to dream after Istikhara?",
    answer:
      "No. The hadith mentions no dream, no sleep, and no sign. A dream is not a condition or a promised result of Istikhara. The answer shows in what happens next: if the matter is good for you, Allah makes it easy; if it is not, He turns it away. Do not put your life on hold waiting for a dream, and do not treat dream colours (green or white versus red or black) as an answer — no authentic text supports that.",
  },
  {
    question: "Can I make the Istikhara dua without praying?",
    answer:
      "Yes, if you cannot pray. Imam al-Nawawi wrote in al-Adhkar that if a person is not able to pray, he may still recite the supplication of Istikhara, and Shaykh Ibn Baz ruled the same for a menstruating woman, a woman in postpartum bleeding, or an urgent matter. But when you are able to pray, the Sunnah is to pray the two rak'ahs first and then say the dua.",
  },
  {
    question: "How many times should I repeat Istikhara?",
    answer:
      "Once is enough — the hadith sets no number. If you are still unsure, you may repeat it on another occasion until you feel at ease. The idea that it must be repeated exactly seven times comes from a narration graded very weak by al-Nawawi, al-'Iraqi, and Ibn Hajar, so seven is not a requirement.",
  },
  {
    question: "When is the best time to pray Istikhara?",
    answer:
      "You can pray it at any time except the times when voluntary prayer is disliked: after Fajr until sunrise, at midday when the sun is at its zenith, and after Asr until sunset. Some scholars recommend the last third of the night, but the hadith sets no fixed time.",
  },
  {
    question: "Which surahs do I recite in the two rak'ahs?",
    answer:
      "The hadith does not specify any surah, so you may recite whatever you wish after al-Fatihah in each rak'ah. Scholars recommend Surah al-Kafirun (109) in the first rak'ah and Surah al-Ikhlas (112) in the second — this is a recommendation, not a requirement.",
  },
  {
    question: "Can I read the Istikhara dua from a paper or phone?",
    answer:
      "Yes. Until you have memorised the dua, you may read it from a paper, a book, or your phone after the salam. This is a voluntary prayer, and there is no problem with reading the dua while you are still learning it.",
  },
  {
    question: "Can I do Istikhara for marriage?",
    answer:
      "Yes — marriage is one of the most common reasons people pray Istikhara, and the companions used it for exactly this: Zaynab bint Jahsh (may Allah be pleased with her) prayed Istikhara before answering a marriage proposal (Sahih Muslim 1428). Pray it after you have researched the proposal and consulted trustworthy people, name the matter clearly in the dua, and then watch what Allah makes easy or difficult.",
  },
  {
    question: "Is there a PDF of the Istikhara dua?",
    answer:
      'TasbihHub does not publish a PDF file for this dua. You can print this page from your browser, or use your browser\'s "Save as PDF" option, to keep a copy of the Arabic text, transliteration, and translation for yourself.',
  },
  {
    question: "What is the difference between Istikhara and Istishara?",
    answer:
      'Istikhara is seeking the best choice from Allah through prayer and dua (Sahih al-Bukhari 1166). Istishara is seeking counsel from knowledgeable, trustworthy people — which the Quran commands: "and consult them in the matter" (Surah Aal-e-Imran 3:159). Do both, in that order: research, consult people, then pray Istikhara for what remains unknown.',
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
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

function TranslationBlock({ text }: { text: string }) {
  return (
    <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
      <p className="ink leading-relaxed">{text}</p>
    </blockquote>
  );
}

function ScrollTable({ label, minClass, children }: { label: string; minClass: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label={label}>
      <table className={`w-full border-collapse text-left text-sm ${minClass}`}>{children}</table>
    </div>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function FaqAnswer({ item }: { item: (typeof faqs)[number] }) {
  if (item.question === "What is the Istikhara dua?") {
    return (
      <p>
        {`The Istikhara dua is the supplication the Prophet Muhammad (peace be upon him) taught for seeking Allah's guidance in a decision. It is recited after praying two voluntary rak'ahs, and it is recorded in Sahih al-Bukhari 1166, narrated by Jabir ibn Abdullah (may Allah be pleased with him). It begins with the words `}
        <em>{"Allahumma inni astakhiruka bi'ilmika"}</em>
        {` — "O Allah, I seek the best choice from You by Your knowledge."`}
      </p>
    );
  }
  if (item.question === "How do you pray Istikhara step by step?") {
    return (
      <p>
        {`Make wudu, intend Istikhara in your heart, and pray two voluntary rak'ahs — reciting al-Fatihah and another surah in each (scholars recommend al-Kafirun in the first and al-Ikhlas in the second, though any surah is allowed). After the salam, praise Allah, send blessings on the Prophet (peace be upon him), recite the Istikhara dua, and name your matter where it says `}
        <em>hadha al-amr</em>
        {` ("this matter"). Then move forward with trust in Allah.`}
      </p>
    );
  }
  if (item.question === "What is the Istikhara dua in Arabic?") {
    return <ArabicBlock text={ARABIC} />;
  }
  if (item.question === "What is the transliteration of the Istikhara dua?") {
    return <TransliterationBlock text={TRANSLITERATION} />;
  }
  if (item.question === "What is the English translation of the Istikhara dua?") {
    return (
      <p>
        {TRANSLATION} {`(Adapted from Sunnah.com, Sahih al-Bukhari 1166.)`}
      </p>
    );
  }
  if (item.question === "Can I make the Istikhara dua without praying?") {
    return (
      <p>
        {`Yes, if you cannot pray. Imam al-Nawawi wrote in `}
        <em>al-Adhkar</em>
        {` that if a person is not able to pray, he may still recite the supplication of Istikhara, and Shaykh Ibn Baz ruled the same for a menstruating woman, a woman in postpartum bleeding, or an urgent matter. But when you are able to pray, the Sunnah is to pray the two rak'ahs first and then say the dua.`}
      </p>
    );
  }
  if (item.question === "What is the difference between Istikhara and Istishara?") {
    return (
      <p>
        {`Istikhara is seeking the best choice from Allah through prayer and dua (Sahih al-Bukhari 1166). Istishara is seeking counsel from knowledgeable, trustworthy people — which the Quran commands: `}
        <em>{`"and consult them in the matter"`}</em>
        {` (Surah Aal-e-Imran 3:159). Do both, in that order: research, consult people, then pray Istikhara for what remains unknown.`}
      </p>
    );
  }
  return <p>{item.answer}</p>;
}

export default function IstikharaDuaPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Istikhara Dua" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <PrintPdfButton />
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p>
          <strong>Dua Istikhara</strong>
          {` is the prayer for guidance that the Prophet Muhammad (peace be upon him) taught his companions for every important decision. It is two voluntary rak'ahs followed by a specific supplication, recorded in `}
          <strong>Sahih al-Bukhari 1166</strong>
          {`, narrated by Jabir ibn Abdullah (may Allah be pleased with him). You ask Allah to choose what is best for you — and you do not need a dream, a feeling, or a sign to act on it.`}
        </p>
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

      <section id="what-is" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">What Is Dua Istikhara?</h2>
        <p>
          {`Istikhara (`}
          <span className="font-arabic" dir="rtl" lang="ar">
            الاِسْتِخَارَة
          </span>
          {`) means `}
          <strong>{`"seeking what is good"`}</strong>
          {` — from the Arabic word `}
          <em>khayr</em>
          {`, goodness. Salat al-Istikhara is the voluntary prayer through which a Muslim asks Allah to guide a decision and to make the good outcome easy and the harmful outcome turn away.`}
        </p>
        <p>
          {`The Prophet (peace be upon him) taught it with the same care he used when teaching a surah of the Quran. Jabir ibn Abdullah (may Allah be pleased with him) reported: `}
          <em>
            {`"The Prophet (peace be upon him) used to teach us the way of doing Istikhara in all matters as he taught us the Suras of the Quran"`}
          </em>
          {` (Sahih al-Bukhari 1166).`}
        </p>
        <p>
          {`Istikhara is for `}
          <strong>permissible matters where the best outcome is unknown to you</strong>
          {` — a marriage proposal, a job offer, a business deal, a move to another city. It is not for things that are already obligatory (like whether to pray) or already forbidden. And it is not fortune-telling: it does not predict the future, and it does not replace thinking, research, and asking people for advice.`}
        </p>
        <h3 className="font-display text-2xl">Istikhara dua at a glance</h3>
        <ScrollTable label="Istikhara dua at a glance" minClass="min-w-[36rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>
                Detail
              </th>
              <th scope="col" className={th}>
                Fact
              </th>
            </tr>
          </thead>
          <tbody>
            {glance.map(([detail, fact]) => (
              <tr key={detail}>
                <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>
                  {detail}
                </th>
                <td className={td}>{fact}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="arabic" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istikhara Dua in Arabic</h2>
        <p>Below is the full text of the Istikhara dua in Arabic, exactly as recorded in Sahih al-Bukhari 1166:</p>
        <ArabicBlock text={ARABIC} />
        <p>
          <strong>A note on the wording:</strong>
          {` the hadith also records an alternative phrase in place of `}
          <em>{`"fi dini wa ma'ashi wa 'aqibati amri"`}</em>
          {` (in my religion, my livelihood, and the outcome of my affair): `}
          <em>{`"fi 'ajili amri wa ajilihi"`}</em>
          {` (in my present and later needs). Recite `}
          <strong>one</strong>
          {` of the two versions — you do not need to recite both.`}
        </p>
      </section>

      <section id="transliteration" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istikhara Dua Transliteration</h2>
        <p>
          If you cannot read Arabic yet, use this transliteration to learn the pronunciation. Read it slowly, one phrase at a time, and check
          your pronunciation against the Arabic text above.
        </p>
        <TransliterationBlock text={TRANSLITERATION} />
      </section>

      <section id="translation" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istikhara Dua English Translation</h2>
        <TranslationBlock text={TRANSLATION} />
        <p>(Translation adapted from Sunnah.com, Sahih al-Bukhari 1166.)</p>
      </section>

      <section id="word-by-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istikhara Dua Word by Word</h2>
        <p>
          Understanding each word is the fastest way to memorise the dua — and the Prophet (peace be upon him) taught it the way he taught a
          surah of the Quran, word by word.
        </p>
        <ScrollTable label="Istikhara dua word by word" minClass="min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>
                Arabic
              </th>
              <th scope="col" className={th}>
                Transliteration
              </th>
              <th scope="col" className={th}>
                Meaning
              </th>
            </tr>
          </thead>
          <tbody>
            {words.map(([arabic, roman, meaning]) => (
              <tr key={arabic}>
                <td className={`${td} font-arabic text-xl`} dir="rtl" lang="ar">
                  {arabic}
                </td>
                <td className={td}>{roman}</td>
                <td className={td}>{meaning}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="phrase-by-phrase" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">The Meaning, Phrase by Phrase</h2>
        <p>The dua is built in two halves. The first half admits our limits; the second half hands the decision to Allah.</p>
        <ScrollTable label="Phrase by phrase meaning" minClass="min-w-[48rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>
                Phrase
              </th>
              <th scope="col" className={th}>
                Meaning
              </th>
              <th scope="col" className={th}>
                What it does
              </th>
            </tr>
          </thead>
          <tbody>
            {phrases.map(([phrase, meaning, does]) => (
              <tr key={phrase}>
                <td className={td}>
                  <em>{phrase}</em>
                </td>
                <td className={td}>{meaning}</td>
                <td className={td}>{does}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="hadith" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">The Hadith of Istikhara (Sahih al-Bukhari 1166)</h2>
        <p>
          {`The whole practice rests on one authentic hadith, narrated by the companion `}
          <strong>Jabir ibn Abdullah</strong>
          {` (may Allah be pleased with him):`}
        </p>
        <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
          <p className="ink leading-relaxed">
            {`Jabir ibn Abdullah (may Allah be pleased with him) reported: The Prophet (peace be upon him) used to teach us the way of doing Istikhara in all matters as he taught us the Suras of the Quran. He said, "If anyone of you thinks of doing any job, he should offer a two rak'at prayer other than the compulsory ones and say (after the prayer): 'Allahumma inni astakhiruka bi'ilmika, wa astaqdiruka bi-qudratika, wa as'aluka min fadlika al-'azim, fa innaka taqdiru wa la aqdiru, wa ta'lamu wa la a'lamu, wa anta 'allamu al-ghuyub. Allahumma, in kunta ta'lamu anna hadha al-amr khayrun li fi dini wa ma'ashi wa 'aqibati amri (or: 'ajili amri wa ajilihi), faqdurhu li wa yassirhu li thumma barik li fihi. Wa in kunta ta'lamu anna hadha al-amr sharrun li fi dini wa ma'ashi wa 'aqibati amri (or: fi 'ajili amri wa ajilihi), fasrifhu 'anni wasrifni 'anhu, waqdur li al-khayra haythu kana, thumma ardini bihi.' The Prophet added that then the person should name his need."`}
          </p>
          <p className="ink mt-3 leading-relaxed">— Sahih al-Bukhari 1166</p>
        </blockquote>
        <h3 className="font-display text-2xl">Why do some sites cite Bukhari 6382 or 7390?</h3>
        <p>
          {`The same hadith appears in Sahih al-Bukhari under more than one number, because different editions number the collection differently. On Sunnah.com it is `}
          <strong>1166</strong>
          {` (in the Book of Prayer at Night) and `}
          <strong>6382</strong>
          {` (in the Book of Invocations), and it is also recorded as `}
          <strong>7390</strong>
          {`. It is the same narration from Jabir ibn Abdullah in every case — not three different hadiths. The same hadith is also recorded in Jami' at-Tirmidhi 480, Sunan Abi Dawud 1538, Sunan an-Nasa'i 3253, and Sunan Ibn Majah 1383.`}
        </p>
        <h3 className="font-display text-2xl">A real example from the Sunnah: Zaynab bint Jahsh</h3>
        <p>
          {`When the Prophet (peace be upon him) proposed marriage to Zaynab bint Jahsh (may Allah be pleased with her), she said: `}
          <em>{`"I will do nothing until I consult my Lord"`}</em>
          {` — and she prayed Istikhara before answering (Sahih Muslim 1428). Istikhara is not only for small decisions; the companions used it for the biggest ones of their lives.`}
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">How to Pray Istikhara Step by Step</h2>
        <p>
          The hadith itself gives only two steps: pray two rak&apos;ahs, then say the dua. The steps below follow that order, with the
          practical details scholars add around it.
        </p>
        <h3 className="font-display text-2xl">Step 1. Identify the decision</h3>
        <p>
          Be specific about the matter before you start. Istikhara is for a real choice between permissible options — accepting a marriage
          proposal, taking a job, signing a business deal, moving to another city. If you already know what is right, or the matter is
          obligatory or forbidden, Istikhara does not apply.
        </p>
        <h3 className="font-display text-2xl">Step 2. Make wudu and intend Istikhara</h3>
        <p>
          Perform wudu (ablution) as for any prayer. Intend in your heart that you are praying two voluntary rak&apos;ahs of Istikhara. There
          is no special spoken formula of intention to pronounce.
        </p>
        <h3 className="font-display text-2xl">Step 3. Pray two voluntary rak&apos;ahs</h3>
        <p>
          Pray two rak&apos;ahs exactly as you would any other voluntary (nafl) prayer: open with the takbir, recite Surah al-Fatihah and
          another portion of the Quran in each rak&apos;ah, bow, prostrate, sit for the tashahhud, and end with the salam.
        </p>
        <p>
          <strong>Which surahs should I recite?</strong>
          {` The hadith does not specify any surah, so you may recite whatever you wish after al-Fatihah. Scholars recommend reciting `}
          <strong>Surah al-Kafirun (109)</strong>
          {` in the first rak'ah and `}
          <strong>Surah al-Ikhlas (112)</strong>
          {` in the second — this is a recommendation, not a requirement.`}
        </p>
        <h3 className="font-display text-2xl">Step 4. Recite the Istikhara dua</h3>
        <p>
          After the salam, recite the full dua above. Begin by praising Allah and sending blessings (salawat) upon the Prophet (peace be
          upon him), then say the dua, and end with salawat again — this is the general etiquette of supplication.
        </p>
        <p>
          <strong>
            When you reach the words <em>hadha al-amr</em> (&quot;this matter&quot;), name your decision
          </strong>
          {` — silently in your heart or quietly aloud. The hadith says: `}
          <em>{`"and he should name his need."`}</em>
          {` For example, at that point think or say: "accepting this marriage proposal" or "taking this job in Lahore."`}
        </p>
        <p>
          <strong>Before or after the salam?</strong>
          {` The majority view (Hanafi, Maliki, Shafi'i, and Hanbali scholars) is to recite the dua `}
          <strong>after</strong>
          {` the salam, which follows the apparent wording of the hadith: "let him pray two rak'ahs… then let him say." Ibn Taymiyyah held that it may also be recited before the salam, at the end of the final tashahhud. Either way is accepted by scholars; after the salam is the more common practice and the easier one if you are reading the dua from a paper or phone.`}
        </p>
        <h3 className="font-display text-2xl">Step 5. Move forward with trust (tawakkul)</h3>
        <p>
          After the dua, take the practical steps toward the decision: continue your research, talk to the people involved, and proceed with
          what Allah makes easy. Istikhara is not a reason to sit still and wait — the answer comes through what unfolds after you act.
        </p>
      </section>

      <section id="when" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">When to Pray Istikhara — and When Not To</h2>
        <p>
          <strong>You can pray Istikhara at any time of day or night</strong>
          {`, except during the times when voluntary prayer is disliked: after Fajr until the sun has risen, at midday when the sun is at its zenith, and after Asr until the sun has set. Some scholars recommend the last third of the night, but that is a recommendation, not a condition — the hadith sets no fixed time.`}
        </p>
        <p>
          <strong>Do not pray Istikhara for:</strong>
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Obligatory matters</strong>
            {` — for example, whether to pray, fast, or obey your parents. These are already decided by Allah.`}
          </li>
          <li>
            <strong>Forbidden matters</strong>
            {` — for example, whether to take an interest-based loan or do something haram. Istikhara never makes a forbidden thing permissible.`}
          </li>
          <li>
            <strong>Matters already clear</strong>
            {` — if the Quran and Sunnah have already given the answer, there is nothing to consult about.`}
          </li>
        </ul>
        <p>
          Istikhara is for the grey area: two permissible choices, where you cannot see which one is better for your religion, your
          livelihood, and your future.
        </p>
      </section>

      <section id="dream" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Do You Have to Dream After Istikhara?</h2>
        <p>
          <strong>No. A dream is not a condition, a requirement, or a promised result of Istikhara.</strong>
          {` The hadith of Jabir mentions no dream, no sleep, and no sign at all. Egypt's Dar al-Ifta has stated the same: Istikhara has no fixed set of accompanying signs.`}
        </p>
        <p>
          This matters because the most common misunderstanding about Istikhara is that you must sleep after it and wait for a dream that
          tells you what to do. That belief has no basis in the hadith. If you do dream, a dream is not the answer by itself.
        </p>
        <h3 className="font-display text-2xl">{`What about "dreams of your desire"?`}</h3>
        <p>
          {`Many people search for dreams about something they already want — a marriage, a job, a move. But the Prophet (peace be upon him) taught that dreams are of three kinds: a true vision from Allah, a dream from one's own thoughts and desires, and a frightening dream from Shaytan (Sahih Muslim 2263; see also Sahih al-Bukhari 6982). A dream about the very thing you are hoping for is most likely the second kind — your own mind replaying your wishes while you sleep. It is not evidence, and it is not how Istikhara answers you.`}
        </p>
        <h3 className="font-display text-2xl">What about colours — green or white means yes, red or black means no?</h3>
        <p>
          {`This is also a popular belief with `}
          <strong>no basis</strong>
          {` in the Quran or the Sunnah. No authentic text connects dream colours to the result of Istikhara. Do not make a life decision on the colour of something you saw in a dream.`}
        </p>
        <h3 className="font-display text-2xl">So how do you know the answer?</h3>
        <p>The answer to Istikhara shows in what happens next:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>If the matter is good for you, Allah makes it easy.</strong>
            {` Doors open, obstacles fall away, and your heart settles on it. That ease is the sign.`}
          </li>
          <li>
            <strong>If the matter is not good for you, Allah turns it away.</strong>
            {` Doors close, difficulties keep appearing, and your heart turns from it. That turning away is also the answer — even when it is not the answer you wanted.`}
          </li>
          <li>
            <strong>If nothing is clear yet, wait and repeat.</strong>
            {` Pray again on another occasion, keep taking the practical steps, and watch what unfolds. There is no deadline on Istikhara.`}
          </li>
        </ul>
      </section>

      <section id="how-many" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">How Many Times Should I Repeat Istikhara?</h2>
        <p>
          <strong>Once is enough.</strong>
          {` The hadith of Jabir does not tell you to repeat it, and one sincere Istikhara is valid. If you are still unsure after the first time, you may repeat it — scholars of the Hanafi, Maliki, and Shafi'i schools recommend repeating it until you feel at ease.`}
        </p>
        <p>
          {`You will often read that Istikhara must be repeated `}
          <strong>exactly seven times</strong>
          {`. That number comes from a narration attributed to Anas ibn Malik, reported in Ibn al-Sunni's `}
          <em>&apos;Amal al-Yawm wa al-Laylah</em>
          {` (no. 598): `}
          <em>
            {`"O Anas, when you incline towards a matter, seek your Lord's guidance about it seven times, then look at what your heart inclines to."`}
          </em>
          {` Hadith scholars graded this narration `}
          <strong>very weak (da&apos;if jiddan)</strong>
          {`: al-Nawawi called its chain strange with narrators he did not know (`}
          <em>al-Adhkar</em>
          {`, p. 132), al-'Iraqi pointed to a narrator known to be very weak, and Ibn Hajar said its chain is extremely weak (`}
          <em>Fath al-Bari</em>
          {`, 11/223). So seven times is a practice some scholars recommend — it is not a requirement from the Prophet (peace be upon him), and your first Istikhara is complete without it.`}
        </p>
      </section>

      <section id="without-praying" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Can I Make the Istikhara Dua Without Praying?</h2>
        <p>
          <strong>Yes, if you cannot pray — but praying first is better.</strong>
          {` The Sunnah as taught in the hadith is two rak'ahs followed by the dua. But scholars have always allowed the dua on its own when prayer is not possible:`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Imam al-Nawawi</strong>
            {` wrote in `}
            <em>al-Adhkar</em>
            {` (p. 120): `}
            <em>{`"If a person is not able to pray, he may still recite the supplication of Istikhara."`}</em>
          </li>
          <li>
            <strong>Shaykh Ibn Baz</strong>
            {` was asked whether Istikhara is permissible without the two rak'ahs, including for a menstruating woman or a woman in postpartum bleeding. He replied that yes, it is permissible and recommended to say the dua even without praying, "because the person is asking of his Lord, and seeking guidance from his Lord" — but if it is done after praying, that is better, because then it is Istikhara in accordance with the Sunnah (`}
            <em>Fatawa Nur &apos;ala ad-Darb</em>
            {`).`}
          </li>
        </ul>
        <p>
          So: a woman during menstruation or postpartum bleeding, a sick person who cannot pray, or someone facing an urgent decision with no
          time to pray — all of them may recite the dua itself. When you are able to pray, pray the two rak&apos;ahs first.
        </p>
        <p>
          <strong>Can the dua follow a regular Sunnah prayer instead?</strong>
          {` Scholars differed on this. A group permitted making the Istikhara dua after a regular Sunnah prayer — for example, the two rak'ahs before Fajr — if you intended Istikhara with it, since the hadith only requires "two rak'ahs other than the obligatory prayer." Others held that a separate pair of rak'ahs is better. Either way, the dua must follow two rak'ahs that are not obligatory.`}
        </p>
      </section>

      <section id="short-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">A Short Dua for Urgent Moments</h2>
        <p>
          If you have no time for the full prayer — a decision must be made now, in the middle of a meeting, on the road — scholars mention
          a very short dua taught for such moments:
        </p>
        <ArabicBlock text={SHORT_ARABIC} />
        <TransliterationBlock text={SHORT_TRANSLITERATION} />
        <TranslationBlock text={SHORT_TRANSLATION} />
        <p>
          <strong>Be honest about its grading:</strong>
          {` this wording is reported in Jami' at-Tirmidhi 3516, from Abu Bakr (may Allah be pleased with him). Al-Tirmidhi himself called it `}
          <em>gharib</em>
          {` (unfamiliar), and its chain is weak. Use it only when the full Istikhara is not possible — it does not replace the two rak'ahs and the full dua of Bukhari 1166.`}
        </p>
      </section>

      <section id="vs-istishara" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istikhara vs Istishara: Seeking Guidance vs Seeking Counsel</h2>
        <p>Istikhara and istishara are two different things, and you need both. Confusing them is one of the most common mistakes.</p>
        <ScrollTable label="Istikhara vs Istishara comparison" minClass="min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>
                {" "}
              </th>
              <th scope="col" className={th}>
                Istikhara
              </th>
              <th scope="col" className={th}>
                Istishara
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([label, istikhara, istishara]) => (
              <tr key={label}>
                <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>
                  {label}
                </th>
                <td className={td}>{istikhara}</td>
                <td className={td}>
                  {label === "Source" ? (
                    <>
                      {`The Quran commands consultation: `}
                      <em>{`"and consult them in the matter"`}</em>
                      {` (Surah Aal-e-Imran 3:159)`}
                    </>
                  ) : (
                    istishara
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          {`The right order is: `}
          <strong>research the matter yourself, consult trustworthy people (istishara), then pray Istikhara</strong>
          {` to seek Allah's blessing in what remains unknown about the future. Istikhara does not replace thinking or asking people — and asking people does not replace Istikhara. A saying often quoted as a hadith — `}
          <em>{`"Whoever performs Istikhara will not be disappointed, and whoever seeks advice will not regret it"`}</em>
          {` — was graded `}
          <strong>fabricated</strong>
          {` by al-Albani (`}
          <em>Silsilat al-Ahadith ad-Da&apos;ifa</em>
          {`, no. 611). The advice itself is sound; the attribution to the Prophet (peace be upon him) is not.`}
        </p>
      </section>

      <section id="mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Common Mistakes When Praying Istikhara</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Waiting for a dream before deciding.</strong>
            {` The hadith mentions no dream. Decide on the basis of ease, difficulty, and your settled inclination — then act.`}
          </li>
          <li>
            <strong>Treating colours in a dream as an answer.</strong>
            {` Green or white does not mean yes; red or black does not mean no. No authentic text supports this.`}
          </li>
          <li>
            <strong>Praying Istikhara for an obligatory or forbidden matter.</strong>
            {` Istikhara is only for permissible choices where the best outcome is unknown.`}
          </li>
          <li>
            <strong>Repeating it exactly seven times as if that were the Sunnah.</strong>
            {` The seven-times narration is very weak. Repeat if you are unsure, but there is no fixed number.`}
          </li>
          <li>
            <strong>Skipping istishara.</strong>
            {` Praying Istikhara without researching the matter or asking knowledgeable people is backwards. Consult first, then pray.`}
          </li>
          <li>
            <strong>Using Istikhara as fortune-telling.</strong>
            {` It does not reveal the future. It asks Allah to choose what is best and to make you content with His choice.`}
          </li>
          <li>
            <strong>Doing nothing after praying.</strong>
            {` Istikhara is followed by action. Take the steps, watch what Allah makes easy or difficult, and move forward with trust.`}
          </li>
          <li>
            <strong>Reciting both alternative wordings.</strong>
            {` The hadith gives two versions of one phrase — `}
            <em>{`"fi dini wa ma'ashi wa 'aqibati amri"`}</em>
            {` or `}
            <em>{`"fi 'ajili amri wa ajilihi."`}</em>
            {` Recite one, not both.`}
          </li>
        </ul>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Frequently Asked Questions About Dua Istikhara</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <FaqAnswer item={item} />
          </div>
        ))}
      </section>

      <section id="print" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Print or Save This Page as PDF</h2>
        <p>
          There is no PDF file to download for this dua. To keep a copy, open this page in your browser and use <strong>Print</strong>{" "}
          (Ctrl+P or Cmd+P), then choose <strong>&quot;Save as PDF&quot;</strong> as the printer. That gives you the full Arabic text,
          transliteration, and translation on one page.
        </p>
      </section>

      <section id="related" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Related Duas on TasbihHub</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>
              <TextLink href="/duas/sayyidul-istighfar">Sayyidul Istighfar</TextLink>
            </strong>
            {` — the master dua for forgiveness, with Arabic, transliteration, translation, and a 7-day memorisation plan: https://tasbihhub.com/duas/sayyidul-istighfar`}
          </li>
          <li>
            <strong>
              <TextLink href="/duas/dua-qunoot">Dua Qunoot</TextLink>
            </strong>
            {` — the complete guide to the dua of Witr, with Arabic, transliteration, translation and FAQs: https://tasbihhub.com/duas/dua-qunoot`}
          </li>
          <li>
            <strong>
              <TextLink href="/duas">All duas</TextLink>
            </strong>
            {` — browse every dua guide on TasbihHub, including the daily adhkar and duas for protection, travel, success and forgiveness: https://tasbihhub.com/duas`}
          </li>
          <li>
            <strong>
              <TextLink href="/">Tasbih counter</TextLink>
            </strong>
            {` — use the free online tasbih counter to keep count of your daily istighfar, SubhanAllah, Alhamdulillah and Allahu Akbar: https://tasbihhub.com`}
          </li>
        </ul>
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sources</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Sahih al-Bukhari 1166 (Book of Prayer at Night) — via Sunnah.com — the hadith of Jabir ibn Abdullah on Istikhara</li>
          <li>Sahih al-Bukhari 6382 and 7390 — the same hadith under other numberings</li>
          <li>
            Jami&apos; at-Tirmidhi 480; Sunan Abi Dawud 1538; Sunan an-Nasa&apos;i 3253; Sunan Ibn Majah 1383 — the same hadith in the other
            collections
          </li>
          <li>Sahih Muslim 1428 — Zaynab bint Jahsh: &quot;I will do nothing until I consult my Lord&quot;</li>
          <li>
            Sahih Muslim 2263 — the three kinds of dreams; Sahih al-Bukhari 6982 — good dreams from Allah, bad dreams from Shaytan
          </li>
          <li>Quran: Surah Aal-e-Imran 3:159 (consultation); Surah Nuh 71:10–12 (istighfar and blessings)</li>
          <li>
            Ibn al-Sunni, <em>&apos;Amal al-Yawm wa al-Laylah</em> no. 598 — the &quot;seven times&quot; narration, graded very weak
            (da&apos;if jiddan) by al-Nawawi (<em>al-Adhkar</em>, p. 132), al-&apos;Iraqi, and Ibn Hajar (<em>Fath al-Bari</em>, 11/223)
          </li>
          <li>
            Jami&apos; at-Tirmidhi 3516 — <em>&quot;Allahumma khir li wakhtar li&quot;</em>, graded gharib/weak by al-Tirmidhi
          </li>
          <li>
            Al-Albani, <em>Silsilat al-Ahadith ad-Da&apos;ifa</em> no. 611 — &quot;Whoever performs Istikhara will not be disappointed…&quot;
            graded fabricated
          </li>
          <li>
            Imam al-Nawawi, <em>al-Adhkar</em> (p. 120) — the dua may be recited without prayer when one cannot pray
          </li>
          <li>
            Shaykh Ibn Baz, <em>Fatawa Nur &apos;ala ad-Darb</em> — Istikhara dua without the two rak&apos;ahs is permissible when unable to
            pray; praying first is better
          </li>
          <li>Egypt&apos;s Dar al-Ifta — Istikhara has no fixed set of accompanying signs</li>
        </ul>
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
