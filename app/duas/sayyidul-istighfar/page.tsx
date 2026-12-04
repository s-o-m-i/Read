import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "../dua-qunoot/CopyButton";

const title =
  "Sayyidul Istighfar: The Master Dua for Forgiveness (Arabic, Transliteration, Translation & Benefits)";
const metaTitle = "Sayyidul Istighfar: The Master Dua for Forgiveness";
const description =
  "Sayyidul Istighfar is the most superior dua for forgiveness (Sahih al-Bukhari 6306). Read the full Arabic text, easy transliteration, English translation, word-by-word meaning, benefits and when to recite it.";
const canonical = `${SITE_URL}/duas/sayyidul-istighfar`;

export const metadata: Metadata = {
  title: metaTitle,
  description:
    "Sayyidul Istighfar in Arabic, transliteration and English translation — the master dua for forgiveness, with meaning, benefits and FAQs.",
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
  "اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ";
const PROMISE_ARABIC =
  "وَمَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا، فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ، فَهُوَ مِنْ أَهْلِ الْجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ وَهْوَ مُوقِنٌ بِهَا، فَمَاتَ قَبْلَ أَنْ يُصْبِحَ، فَهْوَ مِنْ أَهْلِ الْجَنَّةِ";
const TRANSLITERATION =
  "Allahumma anta Rabbi, la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u laka bidhanbi, faghfir li, fa innahu la yaghfirudh-dhunuba illa anta.";
const TRANSLATION =
  '"O Allah, You are my Lord, there is none worthy of worship except You. You have created me, and I am Your servant, and I am faithful to Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me, and I admit my sins. So forgive me, for none forgives sins except You."';

const toc = [
  { id: "what-is", label: "What Is Sayyidul Istighfar?" },
  { id: "arabic", label: "Sayyidul Istighfar in Arabic" },
  { id: "transliteration", label: "Sayyidul Istighfar Transliteration" },
  { id: "translation", label: "Sayyidul Istighfar Translation in English" },
  { id: "word-by-word", label: "Sayyidul Istighfar Word by Word" },
  { id: "phrase-by-phrase", label: 'The Meaning, Phrase by Phrase: Why It Is Called the "Master"' },
  { id: "hadith", label: "The Hadith of Sayyidul Istighfar (Sahih al-Bukhari 6306)" },
  { id: "benefits", label: "Benefits of Sayyidul Istighfar" },
  { id: "when", label: "When and How to Recite Sayyidul Istighfar" },
  { id: "memorise", label: "How to Memorise Sayyidul Istighfar in 7 Days" },
  { id: "comparison", label: "Sayyidul Istighfar vs Other Duas for Forgiveness" },
  { id: "istighfar-vs-tawbah", label: "Istighfar vs Tawbah: What Is the Difference?" },
  { id: "quran", label: "What the Quran Says About Seeking Forgiveness" },
  { id: "authenticity", label: "A Note on Authenticity: One Famous Hadith About Istighfar Is Weak" },
  { id: "mistakes", label: "Common Mistakes When Reciting Sayyidul Istighfar" },
  { id: "all-sins", label: "Does Sayyidul Istighfar Forgive All Sins?" },
  { id: "faq", label: "Frequently Asked Questions About Sayyidul Istighfar" },
  { id: "related", label: "Related Duas on TasbihHub" },
  { id: "sources", label: "Sources" },
] as const;

const glance: [string, string][] = [
  ["Source", "Sahih al-Bukhari 6306 (Book of Invocations)"],
  ["Narrator", "Shaddad ibn Aws (may Allah be pleased with him)"],
  ["Grade", "Sahih (authentic)"],
  ["Chapter title in Bukhari", "The Most Superior Way of Asking for Forgiveness"],
  ["Also recorded in", "Riyad as-Salihin 1875"],
  ["When to recite", "Once during the day and once at night, with firm faith"],
  ["The promise", "Whoever says it with firm faith and dies before the next period is from the people of Paradise (Jannah)"],
];

const words: [string, string, string][] = [
  ["اللَّهُمَّ", "Allahumma", "O Allah"],
  ["أَنْتَ", "anta", "You"],
  ["رَبِّي", "Rabbi", "my Lord"],
  ["لاَ إِلَهَ", "la ilaha", "there is no god worthy of worship"],
  ["إِلاَّ أَنْتَ", "illa anta", "except You"],
  ["خَلَقْتَنِي", "khalaqtani", "You created me"],
  ["وَأَنَا", "wa ana", "and I am"],
  ["عَبْدُكَ", "'abduka", "Your servant"],
  ["وَأَنَا عَلَى عَهْدِكَ", "wa ana 'ala 'ahdika", "and I am upon Your covenant"],
  ["وَوَعْدِكَ", "wa wa'dika", "and Your promise"],
  ["مَا اسْتَطَعْتُ", "mastata'tu", "as much as I am able"],
  ["أَعُوذُ بِكَ", "a'udhu bika", "I seek refuge in You"],
  ["مِنْ شَرِّ", "min sharri", "from the evil of"],
  ["مَا صَنَعْتُ", "ma sana'tu", "what I have done"],
  ["أَبُوءُ لَكَ", "abu'u laka", "I acknowledge to You"],
  ["بِنِعْمَتِكَ", "bini'matika", "Your blessing"],
  ["عَلَىَّ", "'alayya", "upon me"],
  ["وَأَبُوءُ لَكَ بِذَنْبِي", "wa abu'u laka bidhanbi", "and I confess to You my sin"],
  ["فَاغْفِرْ لِي", "faghfir li", "so forgive me"],
  ["فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ", "fa innahu la yaghfirudh-dhunuba illa anta", "for indeed, none forgives sins except You"],
];

const phrases: [string, string, string][] = [
  ["Allahumma anta Rabbi, la ilaha illa anta", "O Allah, You are my Lord; none is worthy of worship but You", "Begins with tawhid — Allah's oneness and lordship — before asking for anything."],
  ["Khalaqtani wa ana 'abduka", "You created me, and I am Your servant", "Humility: I belong to You, and I serve You."],
  ["Wa ana 'ala 'ahdika wa wa'dika mastata'tu", "I hold to Your covenant and promise as best I can", "Renews the promise of faith — honestly, admitting we fall short."],
  ["A'udhu bika min sharri ma sana'tu", "I seek refuge in You from the evil of what I have done", "Admits our sins can harm us, and only Allah can protect us from their consequences."],
  ["Abu'u laka bini'matika 'alayya, wa abu'u laka bidhanbi", "I acknowledge Your blessings upon me, and I confess my sin", "Gratitude and confession side by side — the two halves of honest repentance."],
  ["Faghfir li, fa innahu la yaghfirudh-dhunuba illa anta", "So forgive me, for none forgives sins except You", "The request itself, resting on the certainty that forgiveness belongs to Allah alone."],
];

const plan: [string, string, string, boolean][] = [
  ["Day 1", "Allahumma anta Rabbi, la ilaha illa anta", "Repeat it 10 times after Fajr. It is the opening of the dua, and the easiest part.", true],
  ["Day 2", "Khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu", "Repeat it 10 times, then join it to Day 1's part.", true],
  ["Day 3", "A'udhu bika min sharri ma sana'tu", "One short phrase. Add it to the first two parts.", true],
  ["Day 4", "Abu'u laka bini'matika 'alayya, wa abu'u laka bidhanbi", "The confession part. Repeat it slowly — the two abu'u laka phrases are easy to mix up.", true],
  ["Day 5", "Faghfir li, fa innahu la yaghfirudh-dhunuba illa anta", "The closing request. Now recite the whole dua from start to finish.", true],
  ["Day 6", "The whole dua", "Recite it three times after Fajr and three times before sleep, reading from the Arabic or transliteration when you get stuck.", false],
  ["Day 7", "The whole dua, from memory", "Recite it once in the morning and once at night without looking. If you forget a phrase, check it, then continue.", false],
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is Sayyidul Istighfar?",
    answer:
      'Sayyidul Istighfar is the most superior dua for seeking forgiveness from Allah, taught by the Prophet Muhammad (peace be upon him) and recorded in Sahih al-Bukhari 6306. Its name means "the master of seeking forgiveness." It begins with the words Allahumma anta Rabbi, la ilaha illa anta — "O Allah, You are my Lord, there is none worthy of worship except You."',
  },
  {
    question: "What does Sayyidul Istighfar mean in English?",
    answer:
      'It means "the master of seeking forgiveness." Sayyid means master or chief, and istighfar means seeking forgiveness from Allah. The full English translation of the dua is: "O Allah, You are my Lord, there is none worthy of worship except You. You have created me, and I am Your servant, and I am faithful to Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me, and I admit my sins. So forgive me, for none forgives sins except You."',
  },
  {
    question: "How do you recite Sayyidul Istighfar in Arabic?",
    answer:
      `The Arabic text is: ${ARABIC}. If you cannot read Arabic yet, use the transliteration in this guide and learn the Arabic gradually.`,
  },
  {
    question: "What is the transliteration of Sayyidul Istighfar?",
    answer: TRANSLITERATION,
  },
  {
    question: "What is the English translation of Sayyidul Istighfar?",
    answer:
      '"O Allah, You are my Lord, there is none worthy of worship except You. You have created me, and I am Your servant, and I am faithful to Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me, and I admit my sins. So forgive me, for none forgives sins except You." (Adapted from Sunnah.com, Sahih al-Bukhari 6306.)',
  },
  {
    question: "What is the hadith of Sayyidul Istighfar?",
    answer:
      "It is Sahih al-Bukhari 6306, narrated by Shaddad ibn Aws (may Allah be pleased with him). The Prophet (peace be upon him) said it is the most superior way of asking Allah for forgiveness, and promised that whoever recites it during the day with firm faith and dies before evening — or recites it at night and dies before morning — will be from the people of Paradise.",
  },
  {
    question: "What are the benefits of Sayyidul Istighfar?",
    answer:
      "Its benefits come directly from the hadith: it is the best form of istighfar, it carries the promise of Paradise for the one who recites it with firm faith, and it is a complete tawbah in one dua — covering tawhid, gratitude, confession and hope. It also follows the Prophet's own habit of seeking forgiveness more than seventy times a day (Sahih al-Bukhari 6307).",
  },
  {
    question: "When should I recite Sayyidul Istighfar?",
    answer:
      "Recite it once in the morning and once in the evening or at night — those are the two times named in the hadith. A simple routine is once after Fajr and once before sleep. You can also recite it after prayer, after a mistake, or whenever you want to seek forgiveness.",
  },
  {
    question: "Is Sayyidul Istighfar the best dua for forgiveness?",
    answer:
      "Yes. The Prophet (peace be upon him) called it the most superior way of asking Allah for forgiveness (Sahih al-Bukhari 6306). Shorter duas like Astaghfirullah and the Dua of Yunus are also authentic and valuable, but Sayyidul Istighfar is the most complete form.",
  },
  {
    question: "Does Sayyidul Istighfar forgive all sins, including major sins?",
    answer:
      "Allah forgives all sins for those who turn to Him sincerely (Surah Az-Zumar 39:53), and Sayyidul Istighfar is the best dua for asking that forgiveness. But forgiveness is tied to sincere tawbah: stop the sin, regret it, resolve not to return to it, and restore the rights of others where they were harmed. The dua is the best wording for that repentance, not a substitute for it.",
  },
  {
    question: 'What does "Allahumma anta Rabbi la ilaha illa anta" mean?',
    answer:
      'It is the opening phrase of Sayyidul Istighfar, and it means: "O Allah, You are my Lord, there is none worthy of worship except You." It affirms tawhid — Allah\'s oneness and lordship — before the dua asks for anything.',
  },
  {
    question: "Who narrated Sayyidul Istighfar?",
    answer:
      'The companion Shaddad ibn Aws (may Allah be pleased with him) narrated it from the Prophet Muhammad (peace be upon him). Imam al-Bukhari recorded it in his Sahih (6306), in the Book of Invocations, in a chapter he titled "The Most Superior Way of Asking for Forgiveness."',
  },
  {
    question: "Is Sayyidul Istighfar in the Quran?",
    answer:
      "No. Sayyidul Istighfar is a hadith dua — its exact wording comes from the Prophet (peace be upon him) in Sahih al-Bukhari 6306. The Quran commands istighfar in general, for example in Surah Nuh 71:10–12 and Surah Az-Zumar 39:53, but the wording of this dua is from the Sunnah.",
  },
  {
    question: "How many times should I recite Sayyidul Istighfar?",
    answer:
      "The hadith mentions reciting it once during the day and once at night. There is no fixed number of repetitions beyond that. If you want to repeat it more, you may — but the promise is attached to saying it with firm faith, not to a count.",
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
  if (item.question === "What is Sayyidul Istighfar?") {
    return (
      <p>
        {`Sayyidul Istighfar is the most superior dua for seeking forgiveness from Allah, taught by the Prophet Muhammad (peace be upon him) and recorded in Sahih al-Bukhari 6306. Its name means "the master of seeking forgiveness." It begins with the words `}
        <em>{"Allahumma anta Rabbi, la ilaha illa anta"}</em>
        {` — "O Allah, You are my Lord, there is none worthy of worship except You."`}
      </p>
    );
  }
  if (item.question === "What does Sayyidul Istighfar mean in English?") {
    return (
      <p>
        {`It means "the master of seeking forgiveness." `}
        <em>Sayyid</em>
        {` means master or chief, and `}
        <em>istighfar</em>
        {` means seeking forgiveness from Allah. The full English translation of the dua is: "O Allah, You are my Lord, there is none worthy of worship except You. You have created me, and I am Your servant, and I am faithful to Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me, and I admit my sins. So forgive me, for none forgives sins except You."`}
      </p>
    );
  }
  if (item.question === "How do you recite Sayyidul Istighfar in Arabic?") {
    return (
      <p>
        {`The Arabic text is: `}
        <span className="font-arabic" dir="rtl" lang="ar">{ARABIC}</span>
        {`. If you cannot read Arabic yet, use the transliteration in this guide and learn the Arabic gradually.`}
      </p>
    );
  }
  if (item.question === "What is the transliteration of Sayyidul Istighfar?") {
    return <TransliterationBlock text={TRANSLITERATION} />;
  }
  if (item.question === "Is Sayyidul Istighfar the best dua for forgiveness?") {
    return (
      <p>
        {`Yes. The Prophet (peace be upon him) called it the most superior way of asking Allah for forgiveness (Sahih al-Bukhari 6306). Shorter duas like `}
        <em>Astaghfirullah</em>
        {` and the Dua of Yunus are also authentic and valuable, but Sayyidul Istighfar is the most complete form.`}
      </p>
    );
  }
  return <p>{item.answer}</p>;
}

export default function SayyidulIstighfarPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Sayyidul Istighfar" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p>
          <strong>Sayyidul Istighfar</strong>
          {` is the most superior dua for seeking forgiveness from Allah. The Prophet Muhammad (peace be upon him) taught it himself, and it is recorded in `}
          <strong>Sahih al-Bukhari 6306</strong>
          {`, narrated by Shaddad ibn Aws (may Allah be pleased with him). Whoever recites it during the day with firm faith and dies before evening — or recites it at night and dies before morning — will be from the people of Paradise.`}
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
        <h2 className="font-display text-3xl">What Is Sayyidul Istighfar?</h2>
        <p>
          {`Sayyidul Istighfar (`}
          <span className="font-arabic" dir="rtl" lang="ar">سَيِّدُ الاِسْتِغْفَارِ</span>
          {`) means `}
          <strong>{`"the master of seeking forgiveness."`}</strong>
          {` The name comes from two Arabic words: `}
          <em>sayyid</em>
          {`, meaning master, chief or leader, and `}
          <em>istighfar</em>
          {`, meaning seeking forgiveness from Allah. The Prophet (peace be upon him) gave this dua its name himself, calling it the most superior way of asking Allah for forgiveness — above every other form of istighfar.`}
        </p>
        <p>
          {`Unlike the short `}
          <em>Astaghfirullah</em>
          {` ("I seek Allah's forgiveness"), Sayyidul Istighfar is a complete prayer. In a few lines it moves through tawhid (affirming Allah's oneness), gratitude for His blessings, confession of sin, and a direct request for pardon. That is why scholars describe it as the most comprehensive dua of repentance, or tawbah, in the Sunnah.`}
        </p>
        <h3 className="font-display text-2xl">Sayyidul Istighfar at a glance</h3>
        <ScrollTable label="Sayyidul Istighfar at a glance" minClass="min-w-[36rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Detail</th>
              <th scope="col" className={th}>Fact</th>
            </tr>
          </thead>
          <tbody>
            {glance.map(([detail, fact]) => (
              <tr key={detail}>
                <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>{detail}</th>
                <td className={td}>{fact}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="arabic" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sayyidul Istighfar in Arabic</h2>
        <p>Below is the full text of the Sayyidul Istighfar dua in Arabic, exactly as recorded in Sahih al-Bukhari 6306:</p>
        <ArabicBlock text={ARABIC} />
      </section>

      <section id="transliteration" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sayyidul Istighfar Transliteration</h2>
        <p>If you cannot read Arabic yet, use this transliteration to learn the pronunciation. Read it slowly, one phrase at a time, and check your pronunciation against the Arabic text above.</p>
        <TransliterationBlock text={TRANSLITERATION} />
      </section>

      <section id="translation" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sayyidul Istighfar Translation in English</h2>
        <TranslationBlock text={TRANSLATION} />
        <p>(Translation adapted from Sunnah.com, Sahih al-Bukhari 6306.)</p>
      </section>

      <section id="word-by-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sayyidul Istighfar Word by Word</h2>
        <p>{`Understanding each word is the fastest way to memorise the dua — and the hadith itself makes the reward conditional on saying it "with firm faith in it," which begins with knowing what you are saying.`}</p>
        <ScrollTable label="Sayyidul Istighfar word by word" minClass="min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Arabic</th>
              <th scope="col" className={th}>Transliteration</th>
              <th scope="col" className={th}>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {words.map(([arabic, roman, meaning]) => (
              <tr key={arabic}>
                <td className={`${td} font-arabic text-xl`} dir="rtl" lang="ar">{arabic}</td>
                <td className={td}>{roman}</td>
                <td className={td}>{meaning}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="phrase-by-phrase" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{`The Meaning, Phrase by Phrase: Why It Is Called the "Master"`}</h2>
        <p>The dua is built from six clauses. Each one does a different job in the heart — and together they form a complete tawbah, or turning back to Allah.</p>
        <ScrollTable label="Phrase by phrase meaning" minClass="min-w-[48rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Phrase</th>
              <th scope="col" className={th}>Meaning</th>
              <th scope="col" className={th}>What it does in the heart</th>
            </tr>
          </thead>
          <tbody>
            {phrases.map(([phrase, meaning, heart]) => (
              <tr key={phrase}>
                <td className={td}><em>{phrase}</em></td>
                <td className={td}>{meaning}</td>
                <td className={td}>{heart}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="hadith" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">The Hadith of Sayyidul Istighfar (Sahih al-Bukhari 6306)</h2>
        <p>
          {`Sayyidul Istighfar is not a scholar's composition or a folk tradition. It comes from an authentic hadith, narrated by the companion `}
          <strong>Shaddad ibn Aws</strong>
          {` (may Allah be pleased with him), who reported it directly from the Prophet Muhammad (peace be upon him). Imam al-Bukhari placed it in his Sahih in the Book of Invocations, in a chapter he himself titled `}
          <strong>{`"The Most Superior Way of Asking for Forgiveness."`}</strong>
          {` The same narration is also recorded in Riyad as-Salihin (1875).`}
        </p>
        <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
          <p className="ink leading-relaxed">
            {`Shaddad ibn Aws (may Allah be pleased with him) reported: The Prophet (peace be upon him) said, "The most superior way of asking for forgiveness from Allah is to say: `}
            <em>{TRANSLITERATION.replace(/\.$/, "")}</em>
            {`."`}
          </p>
          <p className="ink mt-3 leading-relaxed">— Sahih al-Bukhari 6306</p>
        </blockquote>
        <h3 className="font-display text-2xl">The promise of Paradise</h3>
        <p>In the same hadith, the Prophet (peace be upon him) added a remarkable promise:</p>
        <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
          <p className="ink leading-relaxed">{`"If somebody recites it during the day with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise; and if somebody recites it at night with firm faith in it, and dies before the morning, he will be from the people of Paradise."`}</p>
          <p className="ink mt-3 leading-relaxed">— Sahih al-Bukhari 6306</p>
        </blockquote>
        <p>The Arabic of this part of the hadith is:</p>
        <ArabicBlock text={PROMISE_ARABIC} />
        <p>
          {`Notice the condition: `}
          <strong>muqinan biha</strong>
          {` — "with firm faith in it." The promise is tied to conviction, not to mechanical repetition. Saying the words while believing in what they mean — Allah's lordship, His blessings, our sins, and His forgiveness — is what the hadith asks for.`}
        </p>
      </section>

      <section id="benefits" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Benefits of Sayyidul Istighfar</h2>
        <p>Every benefit below comes from the hadith itself or from the wider authentic teachings on istighfar. Nothing here is folklore.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>It is the best form of istighfar.</strong>{` The Prophet (peace be upon him) himself gave it this rank above every other way of seeking forgiveness.`}</li>
          <li><strong>It carries the promise of Paradise.</strong>{` Reciting it in the day or at night with firm faith carries the reward of Jannah, as stated in Sahih al-Bukhari 6306.`}</li>
          <li><strong>It is a complete tawbah in one dua.</strong>{` In a few lines it covers tawhid, gratitude, confession and hope — the full shape of turning back to Allah.`}</li>
          <li><strong>It trains humility.</strong>{` Saying "You created me, and I am Your servant" every morning and evening keeps the heart away from pride and toward submission.`}</li>
          <li><strong>It follows the Prophet&apos;s own habit.</strong>{` The Prophet (peace be upon him) said, "By Allah, I seek Allah's forgiveness and turn to Him in repentance more than seventy times a day" (Sahih al-Bukhari 6307), and in another narration, a hundred times a day (Sahih Muslim 2702). If he sought forgiveness that often, how much more do we need it?`}</li>
          <li><strong>It connects to Allah&apos;s names.</strong>{` The Quran describes Allah as Al-Ghafur (the Most Forgiving) and At-Tawwab (the Acceptor of Repentance). This dua puts those names into direct daily practice.`}</li>
          <li>
            <strong>It opens the door to relief.</strong>
            {` The Quran links seeking forgiveness to real-world blessings: `}
            <em>{`"Seek your Lord's forgiveness, for He is truly Most Forgiving. He will shower you with abundant rain, supply you with wealth and children, and give you gardens as well as rivers"`}</em>
            {` (Surah Nuh 71:10–12).`}
          </li>
        </ul>
      </section>

      <section id="when" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">When and How to Recite Sayyidul Istighfar</h2>
        <p>
          {`The hadith names two windows: `}
          <strong>the day and the night</strong>
          {`. The simplest way to practise it is:`}
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>In the morning</strong>{` — recite it once after Fajr, as part of your morning adhkar (remembrances).`}</li>
          <li><strong>In the evening or at night</strong>{` — recite it once more, as part of your evening adhkar, or before sleep.`}</li>
        </ol>
        <p>
          {`That is it — once in the day and once at night, with firm faith. Sayyidul Istighfar is included in the morning and evening adhkar collections, including `}
          <em>Fortress of the Muslim</em>
          {` (Hisn al-Muslim), so if you already read the morning and evening adhkar, you may already be reciting it.`}
        </p>
        <p>You can also recite it at any other time you want to seek forgiveness — after prayer, after a mistake, or whenever your heart feels heavy. There is no fixed number of repetitions in the hadith; the promise is attached to saying it once in the day and once at night with conviction.</p>
        <h3 className="font-display text-2xl">A simple daily routine</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>After Fajr:</strong>{` recite Sayyidul Istighfar once, slowly, thinking about each phrase.`}</li>
          <li><strong>Before sleep:</strong>{` recite it once more. The night recitation is the one the hadith pairs with the promise for whoever dies before morning.`}</li>
          <li><strong>After any sin, big or small:</strong>{` stop the sin, recite it with regret, and resolve not to return to it. That is tawbah — and this dua is its best wording.`}</li>
        </ul>
      </section>

      <section id="memorise" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">How to Memorise Sayyidul Istighfar in 7 Days</h2>
        <p>The dua looks long, but it is only six phrases. Learn them one or two a day, then join them together.</p>
        <ScrollTable label="7-day memorisation plan" minClass="min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Day</th>
              <th scope="col" className={th}>Learn this part</th>
              <th scope="col" className={th}>How</th>
            </tr>
          </thead>
          <tbody>
            {plan.map(([day, part, how, italic]) => (
              <tr key={day}>
                <td className={td}>{day}</td>
                <td className={td}>{italic ? <em>{part}</em> : part}</td>
                <td className={td}>{how}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          <strong>Tip:</strong>
          {` Learn the meaning of each phrase as you go (see the word-by-word table above). Understanding the words is what turns memorisation into belief — and belief is the condition the hadith mentions.`}
        </p>
      </section>

      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sayyidul Istighfar vs Other Duas for Forgiveness</h2>
        <p>Sayyidul Istighfar is the most superior istighfar, but it is not the only one. Here is how it compares with the other well-known duas for forgiveness.</p>
        <ScrollTable label="Comparison with other duas for forgiveness" minClass="min-w-[52rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Dua</th>
              <th scope="col" className={th}>Text</th>
              <th scope="col" className={th}>Source</th>
              <th scope="col" className={th}>When to use it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>Sayyidul Istighfar</th>
              <td className={td}><em>{"Allahumma anta Rabbi, la ilaha illa anta…"}</em></td>
              <td className={td}>Sahih al-Bukhari 6306</td>
              <td className={td}>Once in the morning and once in the evening; the most complete form.</td>
            </tr>
            <tr>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>Astaghfirullah</th>
              <td className={td}><em>Astaghfirullah</em>{` ("I seek Allah's forgiveness")`}</td>
              <td className={td}>The shortest istighfar; the Prophet (peace be upon him) repeated it constantly</td>
              <td className={td}>Anytime, any number of times — after prayer, during work, throughout the day.</td>
            </tr>
            <tr>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>Dua of Yunus</th>
              <td className={td}><em>{"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin"}</em>{` ("There is no god but You, glory be to You, indeed I was among the wrongdoers")`}</td>
              <td className={td}>Quran, Surah Al-Anbiya 21:87</td>
              <td className={td}>In distress and hardship, following the example of Prophet Yunus (peace be upon him).</td>
            </tr>
            <tr>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>Rabbighfirli</th>
              <td className={td}><em>Rabbighfirli</em>{` ("My Lord, forgive me")`}</td>
              <td className={td}>Short dua used in prayer and daily life</td>
              <td className={td}>Between the two prostrations in salah, and anytime.</td>
            </tr>
            <tr>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>Astaghfirullah wa atubu ilayh</th>
              <td className={td}><em>Astaghfirullah wa atubu ilayh</em>{` ("I seek Allah's forgiveness and turn to Him in repentance")`}</td>
              <td className={td}>Reported in Sahih Muslim 2702</td>
              <td className={td}>Daily istighfar; the Prophet (peace be upon him) said he recited it a hundred times a day.</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>
          {`Use Sayyidul Istighfar as your morning and evening anchor, and use the short forms — `}
          <em>Astaghfirullah</em>
          {`, `}
          <em>Rabbighfirli</em>
          {` — throughout the day. They complement each other; none of them replaces the others.`}
        </p>
      </section>

      <section id="istighfar-vs-tawbah" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Istighfar vs Tawbah: What Is the Difference?</h2>
        <p>
          {`People often use `}
          <em>istighfar</em>
          {` and `}
          <em>tawbah</em>
          {` as if they mean the same thing. They are closely related, but not identical.`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Istighfar</strong>{` is asking Allah for forgiveness — the words you say, like `}<em>Astaghfirullah</em>{` or Sayyidul Istighfar.`}</li>
          <li><strong>Tawbah</strong>{` is turning back to Allah — the whole act of repentance. Scholars describe three conditions for a complete tawbah: stop the sin, feel regret for it, and firmly resolve not to return to it. If the sin involved the rights of another person, a fourth condition applies: restore their rights or seek their pardon.`}</li>
        </ul>
        <p>
          {`Sayyidul Istighfar is the best wording `}
          <em>for</em>
          {` tawbah, because it contains all of its elements: admitting the sin, regretting it, and asking for pardon. But the words alone are not the whole repentance — the heart and the actions must turn with them.`}
        </p>
      </section>

      <section id="quran" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">What the Quran Says About Seeking Forgiveness</h2>
        <p>The Quran returns to istighfar again and again, and its promises are wide:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><em>{`"Seek your Lord's forgiveness, for He is truly Most Forgiving. He will shower you with abundant rain, supply you with wealth and children, and give you gardens as well as rivers."`}</em>{` (Surah Nuh 71:10–12)`}</li>
          <li><em>{`"Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.'"`}</em>{` (Surah Az-Zumar 39:53)`}</li>
          <li><em>{`"And whoever does evil or wrongs himself, then seeks Allah's forgiveness, will find Allah Forgiving and Merciful."`}</em>{` (Surah An-Nisa 4:110)`}</li>
        </ul>
        <p>These verses are the reason Sayyidul Istighfar matters: Allah has already promised to forgive those who turn to Him. The dua is how we answer that promise.</p>
      </section>

      <section id="authenticity" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">A Note on Authenticity: One Famous Hadith About Istighfar Is Weak</h2>
        <p>You will see this narration quoted at the top of many articles about istighfar:</p>
        <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
          <p className="ink leading-relaxed">{`"Whoever persists in seeking forgiveness, Allah will grant him a way out of every distress, relief from every anxiety, and provide for him from where he does not expect."`}</p>
        </blockquote>
        <p>{`It is reported in `}<strong>Sunan Abi Dawud 1518</strong>{` (and Sunan Ibn Majah), and on Sunnah.com it carries the grade `}<strong>{"Da'if (weak)"}</strong>{` according to Shaykh al-Albani. Weak does not mean fabricated, and scholars differ on how such narrations may be used — but the meaning it expresses is supported by the Quran itself (Surah Nuh 71:10–12, quoted above). We mention the grading here because a pillar page on this topic should be honest about its sources: the promise attached to Sayyidul Istighfar itself is sahih, from Bukhari 6306, and it needs no weak narration to support it.`}</p>
      </section>

      <section id="mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Common Mistakes When Reciting Sayyidul Istighfar</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Rushing through the words.</strong>{` The hadith's condition is firm faith — `}<em>muqinan biha</em>{`. Say it slowly enough to mean each phrase.`}</li>
          <li>
            <strong>Mixing up the two <em>{"abu'u laka"}</em> phrases.</strong>
            {` The dua says `}
            <em>{"abu'u laka bini'matika 'alayya"}</em>
            {` (I acknowledge Your blessings upon me) and then `}
            <em>wa abu&apos;u laka bidhanbi</em>
            {` (and I confess my sin). Keep the order: blessings first, then sin.`}
          </li>
          <li>
            <strong>Running the syllables of <em>{"mastata'tu"}</em> together.</strong>
            {` Break it into syllables: `}
            <em>{"ma-sta-ta'-tu"}</em>
            {`.`}
          </li>
          <li><strong>Treating it as a magic formula.</strong>{` Reciting it once does not cancel the need for tawbah. If a sin is ongoing, stop it; if it involves another person's rights, make it right. The dua is the best wording for repentance, not a substitute for it.`}</li>
          <li><strong>Only reading the translation.</strong>{` The translation helps you understand, but the reward in the hadith is attached to reciting the dua itself. Learn the Arabic, even slowly, and use the transliteration as a bridge.`}</li>
        </ul>
      </section>

      <section id="all-sins" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Does Sayyidul Istighfar Forgive All Sins?</h2>
        <p>
          {`Allah says in the Quran, `}
          <em>{`"Indeed, Allah forgives all sins"`}</em>
          {` (Surah Az-Zumar 39:53). Sayyidul Istighfar is the best dua for forgiveness of all sins because it is the most complete form of asking — but forgiveness is tied to sincere tawbah: stopping the sin, regretting it, resolving not to return to it, and restoring people's rights where they were harmed. Major sins are forgiven through sincere repentance, not by words alone. That is why the hadith stresses firm faith: the dua works when the heart turns with the tongue.`}
        </p>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Frequently Asked Questions About Sayyidul Istighfar</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <FaqAnswer item={item} />
          </div>
        ))}
      </section>

      <section id="related" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Related Duas on TasbihHub</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong><TextLink href="/duas/dua-qunoot">Dua Qunoot</TextLink></strong>
            {` — the complete guide to the dua of Witr, with Arabic, transliteration, translation and FAQs: https://tasbihhub.com/duas/dua-qunoot`}
          </li>
          <li>
            <strong><TextLink href="/duas">All duas</TextLink></strong>
            {` — browse every dua guide on TasbihHub, including the daily adhkar and duas for protection, travel, success and forgiveness: https://tasbihhub.com/duas`}
          </li>
          <li>
            <strong><TextLink href="/">Tasbih counter</TextLink></strong>
            {` — use the free online tasbih counter to keep count of your daily istighfar, SubhanAllah, Alhamdulillah and Allahu Akbar: https://tasbihhub.com`}
          </li>
        </ul>
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sources</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Sahih al-Bukhari 6306 (Book of Invocations) — via Sunnah.com</li>
          <li>Sahih al-Bukhari 6307 — the Prophet (peace be upon him) seeking forgiveness more than seventy times a day</li>
          <li>Sahih Muslim 2702 — seeking forgiveness a hundred times a day</li>
          <li>Riyad as-Salihin 1875 — Sayyidul Istighfar</li>
          <li>Sunan Abi Dawud 1518 — the &quot;way out of every distress&quot; narration, graded Da&apos;if by Shaykh al-Albani (per Sunnah.com)</li>
          <li>Quran: Surah Nuh 71:10–12; Surah Az-Zumar 39:53; Surah An-Nisa 4:110; Surah Al-Anbiya 21:87</li>
        </ul>
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
