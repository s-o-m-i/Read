import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "../dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";
import { TRANSLATION, TRANSLITERATION, VERSE, glance, phrases, whenRows, words } from "./data";

const title = "Ayat al-Kursi (Quran 2:255) — Arabic, Meaning, Benefits";
const description =
  "Ayat al-Kursi (Quran 2:255) in Arabic, transliteration and English translation — the greatest verse, its meaning, benefits, and when to read it.";
const canonical = `${SITE_URL}/duas/ayat-al-kursi`;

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

const toc = [
  { id: "glance", label: "Ayat al-Kursi at a Glance" },
  { id: "powerful", label: "Why Is Ayat al-Kursi So Powerful?" },
  { id: "arabic", label: "Ayat al-Kursi in Arabic" },
  { id: "transliteration", label: "Ayat al-Kursi Transliteration" },
  { id: "translation", label: "Ayat al-Kursi English Translation" },
  { id: "phrase-by-phrase", label: "Ayat al-Kursi Phrase by Phrase" },
  { id: "word-by-word", label: "Ayat al-Kursi Word by Word" },
  { id: "kursi", label: "What Does \"Kursi\" Mean?" },
  { id: "affirmations", label: "The Ten Affirmations in One Verse" },
  { id: "benefits", label: "Benefits and Virtues of Ayat al-Kursi" },
  { id: "when", label: "When to Read Ayat al-Kursi" },
  { id: "memorize", label: "How to Memorize Ayat al-Kursi" },
  { id: "mistakes", label: "Common Mistakes About Ayat al-Kursi" },
  { id: "print", label: "Print or Save This Page as PDF" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "related", label: "Related Duas on TasbihHub" },
  { id: "sources", label: "Sources" },
] as const;

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is Ayat al-Kursi?",
    answer:
      "Ayat al-Kursi is verse 255 of Surah al-Baqarah, the second chapter of the Quran. Its name means \"the Verse of the Kursi\". The Prophet Muhammad (peace be upon him) called it the greatest verse in the Book of Allah (Sahih Muslim 810). It describes Allah's oneness, life, knowledge, power and dominion in fifty Arabic words.",
  },
  {
    question: "Which surah and verse is Ayat al-Kursi?",
    answer:
      "It is Surah al-Baqarah, verse 255 — written as Quran 2:255. Surah al-Baqarah is the longest surah in the Quran (286 verses), and Ayat al-Kursi sits in Juz 3, on page 42 of the Madani mushaf. It is a verse, not a surah of its own.",
  },
  {
    question: "Is Ayat al-Kursi a surah?",
    answer:
      "No. Ayat al-Kursi is one verse inside Surah al-Baqarah. There is no Surah al-Kursi in the Quran. The confusion comes from people searching \"surah ayatul kursi\", but the correct name is Ayat al-Kursi, verse 255 of Surah al-Baqarah.",
  },
  {
    question: "What is the meaning of Ayat al-Kursi in English?",
    answer:
      "In short: \"Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth...\" (Sahih International). The full translation is in the section above, along with a phrase-by-phrase and word-by-word breakdown.",
  },
  {
    question: "What does \"Kursi\" mean?",
    answer:
      "Kursi literally means a chair or seat. In this verse, the mainstream scholarly view is that it is Allah's Footstool — a real creation, distinct from and smaller than the Throne (Arsh). Ibn Abbas said it is \"the place where the two Feet (of Allah) rest\". A report attributed to him says it means \"His Knowledge\", but scholars say that is not what the verse means, because knowledge is an attribute of Allah, not a created thing.",
  },
  {
    question: "Why is Ayat al-Kursi so powerful?",
    answer:
      "Because of what it declares about Allah: His oneness, His ever-living nature, His complete knowledge, His ownership of the heavens and the earth, and His power that never tires. The Prophet (peace be upon him) called it the greatest verse (Sahih Muslim 810) and tied protection to it — a guardian through the night when read before sleeping (Sahih al-Bukhari 2311) and Paradise after every obligatory prayer (an-Nasa'i 9848).",
  },
  {
    question: "What are the benefits of reading Ayat al-Kursi?",
    answer:
      "The authentic benefits are: it is the greatest verse in the Quran (Muslim 810); reading it after every obligatory prayer leaves nothing between you and Paradise except death (an-Nasa'i 9848, sahih); reading it before sleeping brings a guardian from Allah and no devil approaches until morning (Bukhari 2311); and it is part of the morning and evening remembrance (reported by al-Hakim — scholars differ over that chain). No fixed count (7, 41, 100, 313) carries an authentic promise.",
  },
  {
    question: "When should I read Ayat al-Kursi?",
    answer:
      "The times with specific promises are after every obligatory prayer (once) and before sleeping (once). Morning and evening recitation is also recommended by scholars. Beyond those, you can read it at any time — after Fajr, when you feel fear, when leaving the home, or simply for reward and reflection. There is no wrong time to read Quran.",
  },
  {
    question: "Should I read Ayat al-Kursi before sleeping?",
    answer:
      "Yes. The Prophet (peace be upon him) confirmed that whoever recites Ayat al-Kursi when going to bed has a guardian from Allah who stays with them, and no devil comes near them until morning (Sahih al-Bukhari 2311). It is one of the Sunnah bedtime adhkar, along with the three Quls.",
  },
  {
    question: "Does Ayat al-Kursi protect the home?",
    answer:
      "The sahih hadith about a protected home is about Surah al-Baqarah as a whole: \"The devil does not enter the house in which Surah al-Baqarah is recited\" (Tirmidhi 2877, sahih). Ayat al-Kursi is the greatest verse of that surah, so it is part of that protection — but there is no sahih hadith that says reading the verse alone in a house drives the devil out. The wording that says so comes from a weak narration (Tirmidhi 2878).",
  },
  {
    question: "How many times should I read Ayat al-Kursi?",
    answer:
      "Once after each obligatory prayer, once before sleeping, and once in the morning and once in the evening — eight times a day in total, each taking less than a minute. Beyond that, read it as often as you like for reward. There is no authentic hadith that fixes a count like 7, 41, 100 or 313 times for a guaranteed result.",
  },
  {
    question: "How can I memorize Ayat al-Kursi?",
    answer:
      "Break it into its ten phrases and learn two or three phrases a day, repeating each one ten times out loud. Most people memorize it in three to seven days. Understand the meaning first — a phrase you understand sticks far better than a sound you repeat blindly — and attach your practice to a fixed time, like after Fajr and before sleeping.",
  },
  {
    question: "Can children read Ayat al-Kursi?",
    answer:
      "Yes. It is one of the first verses many Muslim children memorize, and its opening — \"Allahu la ilaha illa Huwa, al-Hayyul-Qayyum\" — is easy to learn. Teach it to them with the meaning, not just the sound, and let them hear it at bedtime. There is no age limit on reading Quran.",
  },
  {
    question: "Is there a difference between \"Ayat al-Kursi\", \"Ayatul Kursi\" and \"Ayat Kursi\"?",
    answer:
      "No — they are the same verse, written in different transliteration styles. \"Ayat al-Kursi\" is the most standard transliteration, \"Ayatul Kursi\" joins the words, and \"Ayat Kursi\" drops the \"al\". All three refer to Quran 2:255. The spelling \"Airtel Kursi\" that appears in search data is a misspelling — Airtel is a telecom company, not a verse.",
  },
  {
    question: "Does Ayat al-Kursi have a specific time it was revealed?",
    answer:
      "The verse is part of Surah al-Baqarah, which is a Madani surah (revealed in Madinah). Claims that it was revealed on a specific night or written down by a specific companion on a specific occasion are not established by authentic sources, so this guide does not repeat them.",
  },
  {
    question: "What is the difference between the Kursi and the Arsh?",
    answer:
      "The Kursi is the Footstool and the Arsh is the Throne. The Arsh is the greatest of all created things, above the Kursi, and Allah is above the Arsh in a manner that befits His majesty. The seven heavens compared to the Kursi are like a ring in a desert, and the Kursi compared to the Arsh is like a ring in a desert (reported from Abu Dharr, quoted in Tafsir Ibn Kathir).",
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

function InPageLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4">
      {children}
    </a>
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

function ArabicCell({ text }: { text: string }) {
  return (
    <span className="font-arabic inline-block text-xl leading-[2]" dir="rtl" lang="ar">
      {text}
    </span>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

export default function AyatAlKursiPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Ayat al-Kursi" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">
          Ayat al-Kursi (Quran 2:255): Arabic, Transliteration, Translation & Benefits
        </h1>
        <p>
          <strong>
            Ayat al-Kursi is verse 255 of Surah al-Baqarah, the second chapter of the Quran, and the Prophet Muhammad (peace be upon him) called it the greatest verse in the Book of Allah.
          </strong>
          {` In fifty Arabic words it describes who Allah is — the Ever-Living, the Sustainer of all that exists, whose knowledge covers everything and whose Kursi extends over the heavens and the earth. This guide gives you the full verse in Arabic, transliteration and English translation, a phrase-by-phrase and word-by-word breakdown, what "Kursi" means, the benefits reported in authentic hadith, and when to read it.`}
        </p>
      </header>

      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <InPageLink href={`#${item.id}`}>{item.label}</InPageLink>
            </li>
          ))}
        </ol>
      </nav>

      <section id="glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi at a Glance</h2>
        <ScrollTable label="Ayat al-Kursi at a glance" minClass="min-w-[36rem]">
          <tbody>
            {glance.map(([label, value]) => (
              <tr key={label}>
                <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>{label}</th>
                <td className={td}>{value}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="powerful" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Why Is Ayat al-Kursi So Powerful?</h2>
        <p>
          {`Ayat al-Kursi is powerful because of what it says about Allah, not because of any magic in the words themselves. The Prophet (peace be upon him) asked Ubayy ibn Ka'b which verse in the Book of Allah was the greatest, and when Ubayy answered with the opening of this verse, the Prophet (peace be upon him) struck him on the chest and said, "May knowledge be pleasant for you, O Abu'l-Mundhir" (Sahih Muslim 810). Three things make it stand apart.`}
        </p>
        <p>
          <strong>First, it is a complete statement of Tawhid.</strong>
          {` It opens by removing the right of worship from everything except Allah, then explains why: He alone is the Ever-Living, the Sustainer of all that exists, the Owner of the heavens and the earth, the One whose knowledge nothing escapes and whose permission alone allows intercession. No other single verse gathers so many of Allah's names and attributes in one continuous statement.`}
        </p>
        <p>
          <strong>Second, it removes every human weakness from Allah.</strong>
          {` Neither drowsiness nor sleep overtakes Him. Guarding the heavens and the earth does not tire Him. The verse describes a God who never weakens, never sleeps, and never stops sustaining His creation.`}
        </p>
        <p>
          <strong>Third, the Prophet (peace be upon him) tied real protection to it.</strong>
          {` Whoever recites it before sleeping has a guardian from Allah and no devil comes near him until morning (Sahih al-Bukhari 2311). Whoever recites it after every obligatory prayer has nothing standing between him and Paradise except death (an-Nasa'i, as-Sunan al-Kubra 9848, graded sahih by al-Albani). The power is in the meaning — so the benefits come from reciting it with understanding, not from counting it a fixed number of times. There is no authentic hadith that promises a result for reading it 7, 41, 100 or 313 times.`}
        </p>
      </section>

      <section id="arabic" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi in Arabic</h2>
        <ArabicBlock text={VERSE} />
      </section>

      <section id="transliteration" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi Transliteration</h2>
        <TransliterationBlock text={TRANSLITERATION} />
      </section>

      <section id="translation" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi English Translation</h2>
        <p>Translation: Sahih International.</p>
        <TranslationBlock text={TRANSLATION} />
        <h3 className="font-display text-2xl">A Note on the Translations You Will See</h3>
        <p>
          {`Three well-known translations render one phrase differently, and the difference matters for the "what does Kursi mean" question below:`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Sahih International:</strong>
            {` "His Kursi extends over the heavens and the earth" — it keeps the word Kursi untranslated.`}
          </li>
          <li>
            <strong>The Clear Quran (Mustafa Khattab):</strong>
            {` "His Seat encompasses the heavens and the earth" — it translates Kursi as "Seat".`}
          </li>
          <li>
            <strong>Pickthall:</strong>
            {` "His throne includeth the heavens and the earth" — it translates Kursi as "throne".`}
          </li>
        </ul>
        <p>
          {`None of these is wrong as a translation choice, but "throne" can mislead: in the Quran, the Throne (Arsh) and the Kursi are two different creations, and the Kursi is smaller than the Arsh. That is why this guide keeps the word Kursi and explains it in its own section.`}
        </p>
      </section>

      <section id="phrase-by-phrase" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi Phrase by Phrase</h2>
        <p>The verse breaks naturally into ten phrases. Learn it one phrase at a time — that is how most people memorize it in a few days.</p>
        <ScrollTable label="Ayat al-Kursi phrase by phrase" minClass="min-w-[64rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>#</th>
              <th scope="col" className={th}>Arabic</th>
              <th scope="col" className={th}>Transliteration</th>
              <th scope="col" className={th}>Translation</th>
              <th scope="col" className={th}>What it means</th>
            </tr>
          </thead>
          <tbody>
            {phrases.map(([number, arabic, transliteration, translation, meaning]) => (
              <tr key={number}>
                <td className={td}>{number}</td>
                <td className={td}><ArabicCell text={arabic} /></td>
                <td className={td}>{transliteration}</td>
                <td className={td}>{translation}</td>
                <td className={td}>{meaning}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="word-by-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Ayat al-Kursi Word by Word</h2>
        <p>All fifty words, in order. Use this table to memorize the verse and to check your pronunciation.</p>
        <ScrollTable label="Ayat al-Kursi word by word" minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>#</th>
              <th scope="col" className={th}>Arabic</th>
              <th scope="col" className={th}>Transliteration</th>
              <th scope="col" className={th}>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {words.map(([number, arabic, transliteration, meaning]) => (
              <tr key={number}>
                <td className={td}>{number}</td>
                <td className={td}><ArabicCell text={arabic} /></td>
                <td className={td}>{transliteration}</td>
                <td className={td}>{meaning}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="kursi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">What Does &quot;Kursi&quot; Mean?</h2>
        <p>
          {`Kursi literally means a chair or a seat. In this verse, the mainstream scholarly view — held by Ibn Abbas, Ibn Kathir, and the majority of the early scholars — is that the Kursi is a real creation of Allah: His Footstool, distinct from the Throne (Arsh) and smaller than it.`}
        </p>
        <p>
          {`Ibn Abbas (may Allah be pleased with him) said: "The Kursi is the place where the two Feet (of Allah) rest, and the Arsh — no one knows its extent except Allah" (quoted in Tafsir Ibn Kathir). A well-known narration from Abu Dharr (may Allah be pleased with him) gives the scale: the seven heavens and the seven earths compared to the Kursi are like a ring thrown into a desert, and the Kursi compared to the Arsh is like a ring thrown into a desert (quoted in Tafsir Ibn Kathir). The point is not the exact measurements — it is the vastness: the Kursi is so great that it covers the heavens and the earth, and the Arsh is greater still.`}
        </p>
        <p>
          <strong>Kursi vs Arsh — the difference in one line:</strong>
          {` the Kursi is the Footstool, the Arsh is the Throne. The Arsh is the greatest of all created things, above the Kursi, and Allah is above the Arsh in a manner that befits His majesty. That is why calling Ayat al-Kursi "the Throne Verse" is only a loose English nickname: the verse is named after the Kursi, not the Arsh.`}
        </p>
        <p>
          <strong>A view scholars mention but do not take as the meaning of the verse:</strong>
          {` a report attributed to Ibn Abbas says "His Kursi" means "His Knowledge". The scholars who discuss it say the meaning is true in itself — Allah's knowledge does cover the heavens and the earth — but it is not what the verse means, because knowledge is an attribute of Allah, not a created thing, and the verse speaks of the Kursi as something that "extends". This guide follows the mainstream view: the Kursi is a created Footstool, and its reality is known to Allah alone. We affirm what Allah affirmed about Himself without asking how.`}
        </p>
      </section>

      <section id="affirmations" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">The Ten Affirmations in One Verse</h2>
        <p>
          {`Scholars count ten distinct statements about Allah in this single verse. Reading them as a list shows why the Prophet (peace be upon him) called it the greatest verse:`}
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>He alone deserves worship</strong> — La ilaha illa Huwa.</li>
          <li><strong>He is the Ever-Living</strong> — al-Hayy, life with no beginning and no end.</li>
          <li><strong>He sustains all that exists</strong> — al-Qayyum, everything depends on Him, He depends on nothing.</li>
          <li><strong>He never sleeps or tires</strong> — no drowsiness, no sleep, no fatigue in guarding creation.</li>
          <li><strong>He owns the heavens and the earth</strong> — all of it belongs to Him.</li>
          <li><strong>No intercession without His permission</strong> — no one can plead before Him unless He allows it.</li>
          <li><strong>He knows all that is before and behind His creatures</strong> — past, present and future, completely.</li>
          <li><strong>No one grasps any of His knowledge except what He wills</strong> — our knowledge is a gift, not an achievement.</li>
          <li><strong>His Kursi extends over the heavens and the earth</strong> — His dominion covers everything.</li>
          <li><strong>He is the Most High, the Most Great</strong> — above all creation, greater than all creation.</li>
        </ol>
      </section>

      <section id="benefits" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Benefits and Virtues of Ayat al-Kursi</h2>
        <p>Every benefit below comes with its source and its grading. Where scholars differ, the draft says so. Nothing here is promised beyond what the sources say.</p>

        <h3 className="font-display text-2xl">1. It Is the Greatest Verse in the Quran</h3>
        <p>
          {`Ubayy ibn Ka'b (may Allah be pleased with him) reported that the Prophet (peace be upon him) asked him: "O Abu'l-Mundhir, do you know the verse from the Book of Allah which, according to you, is the greatest?" Ubayy answered by reciting the opening of Ayat al-Kursi. The Prophet (peace be upon him) struck him on the chest and said: "May knowledge be pleasant for you, O Abu'l-Mundhir!" (Sahih Muslim 810). This is the strongest evidence for the verse's status — the Prophet (peace be upon him) himself named it the greatest verse.`}
        </p>

        <h3 className="font-display text-2xl">2. After Every Obligatory Prayer — Nothing Between You and Paradise Except Death</h3>
        <p>
          {`Abu Umamah al-Bahili (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Whoever recites Ayat al-Kursi after every prescribed prayer, nothing prevents him from entering Paradise except that he dies" (an-Nasa'i, as-Sunan al-Kubra 9848; also recorded by at-Tabarani and Ibn Hibban). Note: some editions number this hadith 9928 — the numbering varies by edition, but it is the same narration.`}
        </p>
        <p>
          <strong>The grading history is worth knowing, because it shows how seriously the scholars took this promise.</strong>
          {` Ibn al-Jawzi listed the narration among the fabricated reports in al-Mawdu'at. Ibn Hajar answered that this was an oversight: the criticism was unexplained, the narrator was declared reliable by Yahya ibn Ma'in, and al-Bukhari includes him in his Sahih. Ibn Hajar called the chain sahih (Nata'ij al-Afkar 2/295). Ibn Hibban included the hadith in his Sahih. Al-Albani graded it sahih in as-Silsilah as-Sahihah (972). Ibn Taymiyyah is reported to have classed it weak early in his studies, but his student Ibn al-Qayyim records that Ibn Taymiyyah himself said, "I never relinquished reciting it after each obligatory prayer" (Zad al-Ma'ad). The specialists who examined it accept it.`}
        </p>
        <p>
          <strong>What the promise means:</strong>
          {` it does not mean the verse causes death. It means the only thing still standing between this person and Paradise is the fact that they are alive. Once they die, they reach it. It takes less than a minute — make it part of your adhkar after each fard prayer. See the full sequence in our `}
          <TextLink href="/duas/dua-after-salah">Dua After Salah guide</TextLink>
          .
        </p>
        <p>
          <strong>What is NOT authentic here:</strong>
          {` a longer wording of this hadith adds that "only a prophet, a truthful one, or a martyr keeps this up" — Ibn Hajar called that addition weak. Another wording from at-Tabarani says the reciter is "under Allah's care until the next prayer" — Ibn Hajar and al-Albani graded that wording weak (al-Albani because one narrator is unknown), though al-Mundhiri and al-Haythami had called it hasan. Stick to the wording from an-Nasa'i.`}
        </p>

        <h3 className="font-display text-2xl">3. Before Sleeping — A Guardian from Allah Until Morning</h3>
        <p>
          {`Abu Hurayrah (may Allah be pleased with him) was put in charge of guarding the zakat of Ramadan. A thief came three nights in a row, stealing handfuls of food. On the third night, the thief said: "When you go to bed, recite Ayat al-Kursi, and a guardian from Allah will stay with you, and no devil will come near you until morning." Abu Hurayrah told the Prophet (peace be upon him), who said: "He told you the truth, although he is an absolute liar. Do you know whom you were talking to, these three nights, O Abu Hurayrah?" Abu Hurayrah said: "No." He said: "It was Satan" (Sahih al-Bukhari 2311). This is why reciting Ayat al-Kursi at bedtime is part of the Sunnah bedtime routine. The advice came from a devil — but the Prophet (peace be upon him) confirmed it was true.`}
        </p>

        <h3 className="font-display text-2xl">4. Morning and Evening — Protection Until the Next End of the Day</h3>
        <p>
          {`A narration reported by al-Hakim (al-Mustadrak 1:562) and al-Nasa'i (Amal al-Yawm wa al-Laylah) says: "Whoever recites Ayat al-Kursi when he wakes in the morning will be under the protection of Allah until the evening, and whoever recites it in the evening will be under His protection until the morning." `}
          <strong>Be honest about the grading:</strong>
          {` scholars have differed over this narration's chain, and some strengthen it by supporting routes. What is beyond dispute is the sound hadith in Sahih al-Bukhari (2311) that whoever recites Ayat al-Kursi at night has a guardian from Allah until morning. A related narration — whoever recites Surah al-Mu'min (40:1-3) and Ayat al-Kursi in the morning is protected until evening, and in the evening until morning (Jami' at-Tirmidhi 2879) — is graded da'if by al-Albani. So: morning and evening recitation is a good practice supported by the general virtue of the verse and by the disputed narration, but the rock-solid protection promise is the bedtime one from al-Bukhari.`}
        </p>

        <h3 className="font-display text-2xl">5. Protection of the Home — Through Surah al-Baqarah</h3>
        <p>
          {`The Prophet (peace be upon him) said: "Do not turn your houses into graves. Indeed, the devil does not enter the house in which Surah al-Baqarah is recited" (Jami' at-Tirmidhi 2877, sahih). `}
          <strong>Be precise:</strong>
          {` this hadith is about the whole surah, not about Ayat al-Kursi alone. Ayat al-Kursi is the greatest verse of that surah, so it is part of what makes the surah a protection for the home — but there is no sahih hadith that says reading the verse alone in a house drives the devil out. The wording "it is never recited in a house but the Shaytan leaves — that is Ayatul Kursi" comes from Jami' at-Tirmidhi 2878, the same narration that calls the verse "the master of the ayat" — and that narration is graded da'if by al-Albani (Tirmidhi himself called it gharib and noted that Shu'bah weakened its narrator, Hakim ibn Jubayr). So the home-protection claim rests on the sahih surah hadith, not on the weak verse hadith. Do not mix the two.`}
        </p>
      </section>

      <section id="when" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">When to Read Ayat al-Kursi</h2>
        <ScrollTable label="When to read Ayat al-Kursi" minClass="min-w-[52rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>When</th>
              <th scope="col" className={th}>How many times</th>
              <th scope="col" className={th}>Source</th>
              <th scope="col" className={th}>Strength of evidence</th>
            </tr>
          </thead>
          <tbody>
            {whenRows.map(([when, count, source, strength]) => (
              <tr key={when}>
                <td className={td}>{when}</td>
                <td className={td}>{count}</td>
                <td className={td}>{source}</td>
                <td className={td}>{strength}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>The pattern is simple: five times after the five prayers, once at bedtime, and once morning and evening. That is eight times a day, and each one takes less than a minute.</p>
      </section>

      <section id="memorize" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">How to Memorize Ayat al-Kursi</h2>
        <p>The verse is fifty words, and most people memorize it in three to seven days with a simple method.</p>
        <p>
          <strong>Day 1–2: Phrases 1–3.</strong>
          {` "Allahu la ilaha illa Huwa, al-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard." Repeat each phrase ten times, then say all three together five times. These three phrases are the foundation — Tawhid, Allah's life, and His ownership.`}
        </p>
        <p>
          <strong>Day 3–4: Phrases 4–6.</strong>
          {` "Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay'im min 'ilmihi illa bima sha'." Then add them to the first three and recite phrases 1–6 together.`}
        </p>
        <p>
          <strong>Day 5–6: Phrases 7–8.</strong>
          {` "Wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifzuhuma, wa Huwal-'Aliyyul-'Azim." Now recite the whole verse from the beginning. If you forget a phrase, look at the phrase-by-phrase table above — do not guess.`}
        </p>
        <p>
          <strong>Day 7: Test yourself.</strong>
          {` Recite it after every prayer and before sleeping. If you can say it without looking, you have it. If you stumble, go back to the phrase where you stopped and repeat that phrase ten times.`}
        </p>
        <p>
          <strong>Three tips that actually work:</strong>
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Understand before you memorize.</strong>
            {` Read the phrase-by-phrase table first. A phrase you understand sticks far better than a sound you repeat blindly.`}
          </li>
          <li>
            <strong>Recite it out loud.</strong>
            {` The verse has a rhythm — the short phrases and the repeated "wa la" and "illa" sounds carry you forward. Silent reading is slower.`}
          </li>
          <li>
            <strong>Attach it to a fixed time.</strong>
            {` After Fajr and before sleeping are the two easiest anchors. Once it is part of those two moments, it stays.`}
          </li>
        </ul>
      </section>

      <section id="mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Common Mistakes About Ayat al-Kursi</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Calling it a surah.</strong>
            {` Ayat al-Kursi is NOT a surah. It is ONE verse — verse 255 of Surah al-Baqarah. People search for "surah ayatul kursi" and "surah al kursi" (about 1,000 searches a month combined), but there is no Surah al-Kursi in the Quran. If someone says "Surah Ayat al-Kursi", correct them gently: it is Ayat al-Kursi, a verse inside Surah al-Baqarah.`}
          </li>
          <li>
            <strong>Reading it a fixed number of times for a guaranteed result.</strong>
            {` No authentic hadith promises a result for reading it 7, 41, 100 or 313 times. The promises in the hadith are tied to times (after prayer, before sleep), not to counts. Read it as often as you like for reward — but do not teach a count the Prophet (peace be upon him) did not teach.`}
          </li>
          <li>
            <strong>Treating it as a magic formula.</strong>
            {` Ayat al-Kursi is not a charm for money, marriage, health or success. Its power is in what it declares about Allah and in the specific promises attached to specific times. Recite it, understand it, trust Allah — and take practical action for the things you want.`}
          </li>
          <li>
            <strong>Quoting weak narrations as if they were sahih.</strong>
            {` The most common ones: "the master of the ayat" (Tirmidhi 2878 — da'if), "Ayat al-Kursi has a tongue and two lips" (Tirmidhi 2884 — da'if), "the most magnificent thing Allah created" (Ibn Mas'ud, Tirmidhi 2884 — da'if), and the morning/evening protection with Surah al-Mu'min (Tirmidhi 2879 — da'if). These are widely shared online. They may be quoted as reports, but they must not be presented as authentic.`}
          </li>
          <li>
            <strong>Mispronouncing the opening.</strong>
            {` The most common slip is rushing "al-Hayyul-Qayyum" into one blurred word. Slow down on the two names: al-Hayy (the Ever-Living), al-Qayyum (the Sustainer). And "la ta'khudhuhu sinatun wa la nawm" — the word is sinatun (drowsiness), not sanatun.`}
          </li>
          <li>
            <strong>Confusing Kursi with Arsh.</strong>
            {` The Kursi (Footstool) and the Arsh (Throne) are two different creations. The Kursi is smaller; the Arsh is the greatest of all created things. Translating Kursi as "throne" hides this distinction.`}
          </li>
        </ul>
      </section>

      <section id="print" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Print or Save This Page as PDF</h2>
        <p>
          {`There is no PDF file to download. To keep a copy, use your browser: press Ctrl+P (Windows) or Cmd+P (Mac) and choose "Save as PDF". That saves the whole page — Arabic, transliteration, translation, and the tables — as a PDF you can read offline.`}
        </p>
        <PrintPdfButton />
      </section>

      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Frequently Asked Questions</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <section id="related" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Related Duas on TasbihHub</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <TextLink href="/duas/dua-after-salah">Dua After Salah</TextLink>
            {` — the complete post-prayer sequence, in which Ayat al-Kursi is recited once after every fard prayer.`}
          </li>
          <li>
            <TextLink href="/duas/sayyidul-istighfar">Sayyidul Istighfar</TextLink>
            {` — the master dua for forgiveness, also part of the morning and evening adhkar.`}
          </li>
          <li>
            <TextLink href="/duas/istikhara-dua">Dua Istikhara</TextLink>
            {` — how to pray Salat al-Istikhara when you need guidance.`}
          </li>
          <li>
            <TextLink href="/duas/dua-qunoot">Dua Qunoot</TextLink>
            {` — the dua of Witr, with both wordings, Arabic, transliteration and translation.`}
          </li>
          <li>
            <TextLink href="/duas">All Duas</TextLink>
            {` — the full hub of daily duas in Arabic, transliteration and English translation.`}
          </li>
        </ul>
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sources</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Quran 2:255 — Arabic text verified against quran.com; translation: Sahih International. Other translations compared: The Clear Quran (Mustafa Khattab), Pickthall.</li>
          <li>Sahih Muslim 810 — Ubayy ibn Ka&apos;b: the greatest verse in the Book of Allah.</li>
          <li>Sahih al-Bukhari 2311 — Abu Hurayrah: reciting Ayat al-Kursi before sleeping; a guardian from Allah until morning.</li>
          <li>An-Nasa&apos;i, as-Sunan al-Kubra 9848 (numbered 9928 in some editions) — Abu Umamah al-Bahili: after every obligatory prayer; graded sahih by Ibn Hibban and by al-Albani (as-Silsilah as-Sahihah 972); grading history: Ibn al-Jawzi (al-Mawdu&apos;at), Ibn Hajar (Nata&apos;ij al-Afkar 2/295), al-Mundhiri (at-Targhib), Ibn al-Qayyim (Zad al-Ma&apos;ad).</li>
          <li>Jami&apos; at-Tirmidhi 2877 — &quot;Do not turn your houses into graves...&quot; (sahih).</li>
          <li>Jami&apos; at-Tirmidhi 2878 — &quot;the master of the ayat&quot; (da&apos;if per al-Albani; Tirmidhi called it gharib).</li>
          <li>Jami&apos; at-Tirmidhi 2879 — Ha-Mim al-Mu&apos;min + Ayat al-Kursi, morning/evening (da&apos;if per al-Albani).</li>
          <li>Jami&apos; at-Tirmidhi 2884 — &quot;Allah has not created... more magnificent than Ayat al-Kursi&quot; (da&apos;if).</li>
          <li>Al-Hakim, al-Mustadrak 1:562 — morning/evening protection wording (scholars differ over its chain).</li>
          <li>Al-Nasa&apos;i, Amal al-Yawm wa al-Laylah — morning/evening protection wording (scholars differ over its chain).</li>
          <li>Tafsir Ibn Kathir (on 2:255) — the Kursi as the Footstool, Ibn Abbas&apos;s statement, the Abu Dharr ring analogy.</li>
          <li>IslamQA (fatwa 9566) — the difference between the Arsh and the Kursi.</li>
        </ul>
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
