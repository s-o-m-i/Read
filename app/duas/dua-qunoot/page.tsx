import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton, PrintPdfButton } from "./CopyButton";

const title = "Dua Qunoot in Arabic, Transliteration and English Translation (Witr & Hanafi)";
const metaTitle = "Dua Qunoot: Arabic, Transliteration & Translation";
const description =
  "Dua Qunoot in Arabic, simple Roman English transliteration and English translation. Both wordings — Allahumma ihdini (al-Hasan) and the Hanafi Allahumma inna nasta'inuka — with when to recite it in Witr, step-by-step method, and PDF.";
const canonical = `${SITE_URL}/duas/dua-qunoot`;

export const metadata: Metadata = {
  title: metaTitle,
  description:
    "Dua Qunoot in Arabic, transliteration and English translation — both wordings (al-Hasan and Hanafi), with Witr method, when to recite it, and FAQs.",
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

const HASAN_ARABIC = "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ";
const HANAFI_ARABIC = "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ، وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ، وَنُثْنِي عَلَيْكَ الْخَيْرَ، وَنَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ، اللَّهُمَّ إِيَّاكَ نَعْبُدُ، وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ، وَنَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ";
const HASAN_ACCURATE = "Allāhumma ihdinī fīman hadayta, wa ʿāfinī fīman ʿāfayta, wa tawallanī fīman tawallayta, wa bārik lī fīmā aʿṭayta, wa qinī sharra mā qaḍayta, fa innaka taqḍī wa lā yuqḍā ʿalayk, wa innahu lā yadhillu man wālayta, wa lā yaʿizzu man ʿādayta, tabārakta Rabbanā wa taʿālayt.";
const HASAN_SIMPLE = "Allahumma ihdini feeman hadayt, wa afini feeman afayt, wa tawallani feeman tawallayt, wa barik li feema atayt, wa qini sharra ma qadayt, fa innaka taqdi wa la yuqda alayk, wa innahu la yadhillu man walayt, wa la yaizzu man adayta, tabarakta Rabbana wa ta'alayt.";
const HANAFI_ACCURATE = "Allāhumma innā nastaʿīnuka wa nastaghfiruk, wa nuʾminu bika wa natawakkalu ʿalayk, wa nuthnī ʿalaykal-khayr, wa nashkuruka wa lā nakfuruk, wa nakhlaʿu wa natruku man yafjuruk. Allāhumma iyyāka naʿbud, wa laka nuṣallī wa nasjud, wa ilayka nasʿā wa naḥfid, wa narjū raḥmataka wa nakhshā ʿadhābak, inna ʿadhābaka bil-kuffāri mulḥiq.";
const HANAFI_SIMPLE = "Allahumma inna nasta'inuka wa nastaghfiruka, wa nu'minu bika wa natawakkalu alayk, wa nuthni alaykal-khayr, wa nashkuruka wa la nakfuruka, wa nakhla'u wa natruku man yafjuruk. Allahumma iyyaka na'budu, wa laka nusalli wa nasjudu, wa ilayka nas'a wa nahfid, wa narju rahmataka wa nakhsha adhabaka, inna adhabaka bil-kuffari mulhiq.";

const HASAN_ENGLISH =
  "O Allah, guide me among those You have guided, grant me well-being among those You have granted well-being, take me into Your care among those You have taken into Your care, bless me in what You have given me, and protect me from the evil of what You have decreed. For You decree, and none can decree over You. Indeed, the one You befriend is never humbled, and the one You take as an enemy is never honoured. Blessed are You, our Lord, and Exalted.";

const HANAFI_ENGLISH =
  "O Allah, we seek Your help and ask Your forgiveness. We believe in You and rely on You. We praise You with all good. We thank You and are not ungrateful to You. We cast off and leave whoever disobeys You. O Allah, You alone we worship. To You we pray and prostrate. Toward You we strive and hurry. We hope for Your mercy and fear Your punishment. Your punishment will surely reach the disbelievers.";

const toc = [
  { id: "arabic", label: "Dua Qunoot in Arabic" },
  { id: "transliteration", label: "Dua Qunoot transliteration — accurate and simple Roman English" },
  { id: "english-translation", label: "Dua Qunoot English translation — full and line by line" },
  { id: "two-wordings", label: "Are there 2 Dua Qunoot?" },
  { id: "hanafi", label: "Dua Qunoot Hanafi — the Allahumma inna nasta'inuka wording" },
  { id: "when-recited", label: "When is Dua Qunoot recited? Witr, Fajr, Ramadan and Qunut al-Nazilah" },
  { id: "how-to-pray", label: "How to pray Witr with Dua Qunoot — step by step" },
  { id: "if-you-dont-know", label: "What if you don't know Dua Qunoot yet?" },
  { id: "fajr", label: "Dua Qunoot in Fajr prayer" },
  { id: "pronunciation", label: "Common pronunciation mistakes" },
  { id: "memorise", label: "How to memorise Dua Qunoot in 7 days" },
  { id: "pdf", label: "Dua Qunoot PDF download" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "sources", label: "Sources" },
] as const;

const lineByLine: [string, string][] = [
  ["Allahumma ihdini feeman hadayt", "O Allah, guide me among those You have guided"],
  ["Wa 'afini feeman 'afayt", "Grant me well-being among those You have granted well-being"],
  ["Wa tawallani feeman tawallayt", "Take me into Your care among those You have taken into Your care"],
  ["Wa barik li feema a'tayt", "Bless me in what You have given me"],
  ["Wa qini sharra ma qadayt", "Protect me from the evil of what You have decreed"],
  ["Fa innaka taqdi wa la yuqda 'alayk", "For You decree, and none can decree over You"],
  [
    "Wa innahu la yadhillu man walayt, wa la ya'izzu man 'adayt",
    "Indeed, the one You befriend is never humbled, and the one You take as an enemy is never honoured",
  ],
  ["Tabarakta Rabbana wa ta'alayt", "Blessed are You, our Lord, and Exalted"],
];

const schools: [string, string, string, string, string][] = [
  ["Hanafi", "Every night", "Not a regular practice", "Before ruku, after a takbir with raised hands", "Wajib (Abu Hanifa); Sunnah (his two students)"],
  ["Shafi'i", "Second half of Ramadan", "Sunnah in the second rak'ah", "After rising from ruku", "Sunnah"],
  ["Hanbali", "All year", "Disliked, except in hardship", "After rising from ruku", "Sunnah"],
  ["Maliki", "Not recited in Witr", "Recommended, said silently", "Before ruku", "Not part of Witr"],
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is Dua Qunoot?",
    answer:
      "Dua Qunoot is a short supplication recited while standing in prayer, most often in the last rak'ah of Witr. The Prophet ﷺ taught it to his grandson al-Hasan ibn Ali. It asks Allah for guidance, well-being, care, blessing and protection.",
  },
  {
    question: "Is Dua Qunoot mandatory in Witr?",
    answer:
      "No, not in most schools. In the Shafi'i, Hanbali and Maliki schools it is Sunnah, so Witr is valid without it. In the Hanafi school it is wajib (necessary) in Witr; if a Hanafi forgets it, he makes Sajda Sahw at the end of the prayer.",
  },
  {
    question: "Is Dua Qunoot in the Quran?",
    answer:
      "No. Dua Qunoot is not mentioned in the Quran. It comes from the Sunnah of the Prophet ﷺ. The word qunoot itself appears in the Quran in the sense of devout obedience (Quran 2:238), but the dua text is from hadith.",
  },
  {
    question: "When is Dua Qunoot recited?",
    answer:
      "Dua Qunoot is recited in the last rak'ah of Witr prayer. Hanafis recite it before ruku; Shafi'is and Hanbalis recite it after rising from ruku. It is also recited in Fajr in the Shafi'i school, and in times of calamity as Qunut al-Nazilah.",
  },
  {
    question: "Are there 2 Dua Qunoot?",
    answer:
      "Yes. There are two well-known wordings: Allahumma ihdini feeman hadayt, taught by the Prophet ﷺ, and Allahumma inna nasta'inuka, reported from Umar ibn al-Khattab and used by Hanafis. Both are correct.",
  },
  {
    question: "Can I recite Dua Qunoot in English during the prayer?",
    answer:
      "No — inside the prayer, recite it in Arabic. Use the English translation outside the prayer to understand what you are saying. Until you learn the Arabic, use a short Arabic dua such as Allahumma-ghfir li.",
  },
  {
    question: "Can I pray Witr without Dua Qunoot?",
    answer:
      "Yes. In the Shafi'i, Hanbali and Maliki schools, Qunoot is not a condition of Witr, so the prayer is valid without it. In the Hanafi school it is wajib; if you forget it, make Sajda Sahw.",
  },
  {
    question: "What should I read in the 3 rak'ahs of Witr?",
    answer:
      "The Sunnah is Surah Al-A'la in the first rak'ah, Surah Al-Kafirun in the second, and Surah Al-Ikhlas in the third (Sunan Abi Dawud 1423). Any surah you know is also acceptable.",
  },
  {
    question: "Do I raise my hands for Dua Qunoot?",
    answer:
      "It depends on the school. In the Hanafi school, you raise your hands for the takbir before Qunoot and then fold them. In the Shafi'i and Hanbali schools, you raise your hands in front of you while making the dua, the way you raise them for any dua.",
  },
  {
    question: "What if I forget Dua Qunoot?",
    answer:
      "Your prayer is still valid. In the Shafi'i school, a prostration of forgetfulness is recommended if Qunoot is forgotten in Fajr. In the Hanafi school, Sajda Sahw is made if Qunoot is forgotten in Witr. Do not return to standing once you are already in sujud — continue the prayer and make the prostration before salam.",
  },
  {
    question: "Is Dua Qunoot a surah?",
    answer: "No. Dua Qunoot is a dua, not a surah. There is no Surah Qunoot in the Quran.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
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
        <p className="ink min-w-0 flex-1 text-lg leading-relaxed">{text}</p>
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

function FaqAnswer({ item }: { item: (typeof faqs)[number] }) {
  if (item.question === "Is Dua Qunoot in the Quran?") {
    return (
      <p>
        {`No. Dua Qunoot is not mentioned in the Quran. It comes from the Sunnah of the Prophet ﷺ. The word `}
        <em>qunoot</em>
        {` itself appears in the Quran in the sense of devout obedience (Quran 2:238), but the dua text is from hadith.`}
      </p>
    );
  }
  if (item.question === "Are there 2 Dua Qunoot?") {
    return (
      <p>
        {`Yes. There are two well-known wordings: `}
        <em>Allahumma ihdini feeman hadayt</em>
        {`, taught by the Prophet ﷺ, and `}
        <em>{"Allahumma inna nasta'inuka"}</em>
        {`, reported from Umar ibn al-Khattab and used by Hanafis. Both are correct.`}
      </p>
    );
  }
  if (item.question === "Can I recite Dua Qunoot in English during the prayer?") {
    return (
      <p>
        {`No — inside the prayer, recite it in Arabic. Use the English translation outside the prayer to understand what you are saying. Until you learn the Arabic, use a short Arabic dua such as `}
        <em>Allahumma-ghfir li</em>
        {`.`}
      </p>
    );
  }
  return <p>{item.answer}</p>;
}

export default function DuaQunootPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Dua Qunoot" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header>
        <div className="mb-4">
          <PrintPdfButton />
        </div>
        <p className="mb-4">
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm">
          <strong>Last updated:</strong>
          {` 1 December 2026 | `}
          <strong>Reviewed against:</strong>
          {` Sunan Abi Dawud 1425, Jami at-Tirmidhi 464, Sunan an-Nasa'i 1745`}
        </p>
      </header>

      <section id="key-takeaways" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Key takeaways</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Dua Qunoot is a short supplication recited while standing in prayer, most often in the last rak&apos;ah of Witr.</strong>
            {` It is Sunnah, not a verse of the Quran.`}
          </li>
          <li>
            <strong>There are two well-known wordings.</strong>
            {` The Prophet ﷺ taught al-Hasan ibn Ali the wording beginning `}
            <em>Allahumma ihdini feeman hadayt</em>
            {`. Hanafis commonly recite the wording beginning `}
            <em>Allahumma inna nasta&apos;inuka</em>
            {`, reported from Umar ibn al-Khattab.`}
          </li>
          <li>
            <strong>Both wordings are accepted.</strong>
            {` Choose the one your mosque or school uses, learn its meaning, and recite it in Arabic inside the prayer.`}
          </li>
          <li>
            <strong>In Witr, Hanafis recite Qunoot before ruku, Shafi&apos;is and Hanbalis after rising from ruku.</strong>
            {` The words stay the same; the placement differs by school.`}
          </li>
        </ul>
      </section>

      <section id="quick-answer" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Quick answer: What is Dua Qunoot?</h2>
        <p>
          {`Dua Qunoot (also spelled Dua-e-Qunoot, Qunut Dua, Dua Kunoot) is a supplication made while standing in prayer. It is most closely connected with Witr prayer, the odd-numbered prayer after Isha and before Fajr, and it is also recited in Fajr prayer by the Shafi'i school and in times of calamity as Qunut al-Nazilah.`}
        </p>
        <p>
          {`The word `}
          <em>qunoot</em>
          {` means devotion and standing in humble obedience. In the Quran, Allah says "stand before Allah, devoutly obedient" (Quran 2:238, Sahih International) — the word used there is `}
          <em>qaniteen</em>
          {`, from the same root. Dua Qunoot itself is not a surah and is not in the Quran; it comes from the Sunnah of the Prophet ﷺ.`}
        </p>
        <p>
          {`In a few lines it asks Allah for guidance, well-being, care, blessing and protection — a complete summary of what a believer needs.`}
        </p>
      </section>

      <section id="table-of-contents" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Table of contents</h2>
        <nav aria-label="Table of contents">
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
      </section>

      <section id="arabic" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">1. Dua Qunoot in Arabic</h2>
        <h3 className="font-display text-2xl">The wording taught to al-Hasan ibn Ali</h3>
        <p>
          {`This is the wording the Prophet ﷺ taught his grandson al-Hasan ibn Ali to say in Witr. It is recorded in Sunan Abi Dawud 1425 and Jami at-Tirmidhi 464.`}
        </p>
        <ArabicBlock text={HASAN_ARABIC} />
        <p>
          {`Some narrations add the phrase `}
          <em>wa la ya&apos;izzu man &apos;adayt</em>
          {` — "and the one You take as an enemy is never honoured" — which is included above. Some teachers also add after it: `}
          <em>fa lakal-hamdu &apos;ala ma qadayt, wa nastaghfiruka wa natubu ilayk, wa sallallahu &apos;ala nabiyyina Muhammad</em>
          {` — praise, seeking forgiveness, and blessings on the Prophet ﷺ. Those additions are not in the wording of at-Tirmidhi and Abu Dawud, but many imams recite them.`}
        </p>
        <h3 className="font-display text-2xl">The Hanafi wording — Allahumma inna nasta&apos;inuka</h3>
        <p>
          {`This is the wording commonly recited by Hanafis in Witr. It is reported from Umar ibn al-Khattab in the Musannaf of Ibn Abi Shaybah and the Musannaf of Abd al-Razzaq, and in al-Bayhaqi's Sunan al-Kubra. It is not a Prophetic hadith wording; it is a Companion's supplication that the Hanafi school adopted.`}
        </p>
        <ArabicBlock text={HANAFI_ARABIC} />
        <p>
          {`Some Hanafi manuals add `}
          <em>wa nastahdika</em>
          {` ("and we ask Your guidance") and `}
          <em>wa natubu ilayk</em>
          {` ("and we turn to You in repentance"). Both the shorter and the fuller forms have a basis in the school.`}
        </p>
      </section>

      <section id="transliteration" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">2. Dua Qunoot transliteration</h2>
        <p>
          {`Transliteration cannot show every Arabic sound. Learn the Arabic with a teacher if you can, and use the transliteration only to help you memorise.`}
        </p>
        <h3 className="font-display text-2xl">Accurate transliteration — al-Hasan version</h3>
        <TransliterationBlock text={HASAN_ACCURATE} />
        <h3 className="font-display text-2xl">Dua e Qunoot in Roman English — simple version, no difficult marks</h3>
        <p>{`This is the same dua, written so anyone who reads English can say it aloud without learning diacritics first.`}</p>
        <TransliterationBlock text={HASAN_SIMPLE} />
        <h3 className="font-display text-2xl">Accurate transliteration — Hanafi version</h3>
        <TransliterationBlock text={HANAFI_ACCURATE} />
        <h3 className="font-display text-2xl">Hanafi version in Roman English — simple version</h3>
        <TransliterationBlock text={HANAFI_SIMPLE} />
      </section>

      <section id="english-translation" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">3. Dua Qunoot English translation</h2>
        <h3 className="font-display text-2xl">Full English translation — al-Hasan version</h3>
        <TranslationBlock text={HASAN_ENGLISH} />
        <h3 className="font-display text-2xl">Dua Qunoot meaning line by line</h3>
        <ScrollTable label="Line by line translation" minClass="min-w-[36rem]">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[var(--band)]">
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">Transliteration</th>
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">English translation</th>
            </tr>
          </thead>
          <tbody>
            {lineByLine.map(([transliteration, english]) => (
              <tr key={transliteration} className="border-b border-[var(--line)]">
                <td className="px-3 py-3 align-top whitespace-normal">{transliteration}</td>
                <td className="px-3 py-3 align-top whitespace-normal">{english}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          {`The first five lines are requests. The lines after them are praise of Allah. Understanding that shape — ask, then praise — makes the dua easier to remember and to pray with focus.`}
        </p>
        <h3 className="font-display text-2xl">Full English translation — Hanafi version</h3>
        <TranslationBlock text={HANAFI_ENGLISH} />
      </section>

      <section id="two-wordings" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">4. Are there 2 Dua Qunoot?</h2>
        <p>{`Yes — there are two well-known wordings, and that is why people get confused.`}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Allahumma ihdini feeman hadayt</strong>
            {` — taught by the Prophet ﷺ to al-Hasan ibn Ali. Recorded in Sunan Abi Dawud 1425 and Jami at-Tirmidhi 464. Imam at-Tirmidhi said he knew nothing better from the Prophet ﷺ about Qunoot in Witr than this wording.`}
          </li>
          <li>
            <strong>Allahumma inna nasta&apos;inuka</strong>
            {` — reported from Umar ibn al-Khattab. Adopted by the Hanafi school as its standard Qunoot in Witr.`}
          </li>
        </ol>
        <p>
          {`Both are correct. Neither is a mistake. The Hanbali scholar Ibn 'Uqayl said the Prophetic wording is preferred as the regular wording, and adding the wording of Umar is also fine. In Ramadan, many imams recite both, one after the other, and then add general duas for the Ummah.`}
        </p>
        <p>
          {`For your own Witr at home, pick the version your family or local mosque uses. Sticking to one makes it far easier to memorise.`}
        </p>
        <p>
          <strong>Dua Qunoot is not a surah.</strong>
          {` People also search "qunoot surah" — there is no Surah Qunoot. Dua Qunoot is a dua, not a chapter of the Quran.`}
        </p>
      </section>

      <section id="hanafi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">5. Dua Qunoot Hanafi — when and how</h2>
        <p>
          {`Hanafis recite Dua Qunoot in Witr every night of the year. In the Hanafi school it is `}
          <em>wajib</em>
          {` (necessary) in Witr according to Imam Abu Hanifa; his two students, Abu Yusuf and Muhammad, held it to be Sunnah. If a Hanafi forgets Qunoot in Witr, he makes `}
          <em>Sajda Sahw</em>
          {` (prostration of forgetfulness) at the end of the prayer.`}
        </p>
        <p>
          <strong>Hanafi method in Witr:</strong>
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            {`In the third rak'ah of Witr, after reciting Al-Fatihah and a surah, say `}
            <em>Allahu Akbar</em>
            {` while raising your hands to your ears, then fold them again.`}
          </li>
          <li>
            {`Recite the Hanafi Dua Qunoot — `}
            <em>Allahumma inna nasta&apos;inuka</em>
            {` — silently.`}
          </li>
          <li>{`Go into ruku, then complete the prayer as normal.`}</li>
        </ol>
        <p>{`Hanafis do not recite Qunoot regularly in Fajr prayer.`}</p>
      </section>

      <section id="when-recited" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">6. When is Dua Qunoot recited?</h2>
        <p>
          <strong>Short answer:</strong>
          {` Dua Qunoot is recited in the last rak'ah of Witr prayer. It is also recited in Fajr prayer in the Shafi'i school, in the second half of Ramadan in Witr in the Shafi'i school, and in any obligatory prayer in times of calamity as Qunut al-Nazilah.`}
        </p>
        <ScrollTable label="Four school comparison" minClass="min-w-[48rem]">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[var(--band)]">
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">School</th>
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">Witr</th>
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">Fajr</th>
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">Place in the rak&apos;ah</th>
              <th scope="col" className="px-3 py-3 font-medium text-[var(--ink)]">Ruling in Witr</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((row) => (
              <tr key={row[0]} className="border-b border-[var(--line)]">
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`} className="px-3 py-3 align-top whitespace-normal">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          {`The dua itself is agreed upon. The placement and frequency are matters of scholarly difference. Do not let that difference divide Muslims — follow the school you were taught, or the imam you pray behind. Behind an imam, you simply say `}
          <em>Ameen</em>
          {` to his dua.`}
        </p>
        <h3 className="font-display text-2xl">Dua Qunoot in Ramadan</h3>
        <p>
          {`In Ramadan, Witr is prayed in congregation after Taraweeh, and the imam often recites Qunoot aloud in the last rak'ah. Many imams recite both well-known wordings in Ramadan and then add duas for the Ummah. The Shafi'i school places special emphasis on Qunoot in Witr during the second half of Ramadan.`}
        </p>
        <h3 className="font-display text-2xl">Qunut al-Nazilah — Qunoot in times of calamity</h3>
        <p>
          {`Qunut al-Nazilah is a supplication added to prayer when Muslims face a calamity, such as war, famine or oppression. Its basis is the Prophet's ﷺ month of Qunoot after about seventy reciters were killed at Bi'r Ma'unah (Sahih al-Bukhari 4088, 1003). In that Qunoot the Prophet ﷺ prayed for the believers and against the aggressors. The Shafi'i view is Qunoot in all obligatory prayers during a calamity; the Hanbali view is that the imam makes it in obligatory prayers except Jumu'ah; the Hanafi view is that the imam makes it in the audible prayers. The wording is not fixed — any authentic supplication for the situation can be said.`}
        </p>
      </section>

      <section id="how-to-pray" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">7. How to pray Witr with Dua Qunoot — step by step</h2>
        <p>
          {`Witr is the odd-numbered prayer after Isha and before Fajr. It can be 1, 3, 5 or more rak'ahs. The most common form is 3 rak'ahs.`}
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            {`Make the intention for Witr and begin with `}
            <em>Allahu Akbar</em>
            {`.`}
          </li>
          <li>
            {`Pray 2 rak'ahs, reciting Al-Fatihah and a surah in each, then sit for the first tashahhud. The Sunnah is Surah Al-A'la in the first rak'ah, Surah Al-Kafirun in the second, and Surah Al-Ikhlas in the third (Sunan Abi Dawud 1423).`}
          </li>
          <li>{`Stand for the third rak'ah and recite Al-Fatihah and a surah.`}</li>
          <li>
            <strong>Hanafi:</strong>
            {` say `}
            <em>Allahu Akbar</em>
            {` while raising your hands, fold them again, and recite Dua Qunoot, then go into ruku.`}
          </li>
          <li>
            <strong>Shafi&apos;i and Hanbali:</strong>
            {` go into ruku, rise saying `}
            <em>Sami&apos; Allahu liman hamidah</em>
            {`, and recite Dua Qunoot with your hands raised in front of you.`}
          </li>
          <li>{`Complete the 2 sujood, sit for the final tashahhud, and end with salam.`}</li>
        </ol>
        <p>
          {`After Witr, it is Sunnah to say `}
          <em>Subhanal-Malikil-Quddus</em>
          {` (Glory be to the Sovereign, the Most Holy) three times, elongating the words the last time (Sunan an-Nasa'i 1699).`}
        </p>
      </section>

      <section id="if-you-dont-know" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{`8. What if you don't know Dua Qunoot yet?`}</h2>
        <p>
          {`Do not skip Witr because you have not memorised Dua Qunoot. Your prayer still counts. Until you learn the full dua, use a short Arabic dua in its place:`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>{`"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar"`}</strong>
            {` — "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire" (Quran 2:201).`}
          </li>
          <li>
            <strong>{`"Allahumma-ghfir li"`}</strong>
            {` — "O Allah, forgive me" — repeated 3 times, which Hanafi scholars mention for someone who does not know Qunoot.`}
          </li>
        </ul>
        <p>
          {`A Hanafi answer approved by Shaykh Faraz Rabbani says the necessary Qunoot in Witr is fulfilled by any supplication, though the Sunnah wording is far better. In the Shafi'i school, any Qunoot containing praise of Allah, a supplication and blessings on the Prophet ﷺ fulfils the basic Sunnah.`}
        </p>
        <p>
          {`Learn one line at a time with its meaning, recite it outside prayer, and ask a teacher to check your pronunciation. Transliteration cannot show every sound.`}
        </p>
      </section>

      <section id="fajr" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">9. Dua Qunoot in Fajr prayer</h2>
        <p>
          {`In the Shafi'i school, Dua Qunoot is a Sunnah in Fajr prayer, recited in the second rak'ah after rising from ruku and before going into sujud. It is a highly emphasised Sunnah (`}
          <em>sunnah ab&apos;ad</em>
          {`) — if it is forgotten, a prostration of forgetfulness is made. The wording is the same al-Hasan wording, with the closing praise and blessings on the Prophet ﷺ.`}
        </p>
        <p>
          {`The imam uses the plural wording — `}
          <em>ihdina</em>
          {` (guide us), not `}
          <em>ihdini</em>
          {` (guide me) — so the dua includes all the followers. The follower says `}
          <em>Ameen</em>
          {` aloud to the dua part, and recites the praise part quietly along with the imam.`}
        </p>
        <p>
          {`The Maliki school recites Qunoot in Fajr silently before ruku. The Hanafi and Hanbali schools do not make it a regular Fajr practice. In Masjid al-Haram and Masjid al-Nabawi, the imam usually does not recite Qunoot in Fajr — your prayer is still valid, and you follow the imam.`}
        </p>
      </section>

      <section id="pronunciation" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">10. Common pronunciation mistakes</h2>
        <p>
          {`A few letters in this dua have no English equivalent, and they change the meaning when they are said wrongly. Watch these spots:`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>
              {`Qaf (`}
              <span className="font-arabic" dir="rtl" lang="ar">ق</span>
              {`) in `}
              <em>qini</em>
              {` and `}
              <em>qadayt</em>
              {`: `}
            </strong>
            {`pronounce it from the back of the tongue, deeper than an English "k".`}
          </li>
          <li>
            <strong>
              {`Dad (`}
              <span className="font-arabic" dir="rtl" lang="ar">ض</span>
              {`) in `}
              <em>qadayt</em>
              {` and `}
              <em>yuqda</em>
              {`: `}
            </strong>
            {`a heavy letter from the side of the tongue. Saying it as a light "d" is the most common error.`}
          </li>
          <li>
            <strong>
              {`Ayn (`}
              <span className="font-arabic" dir="rtl" lang="ar">ع</span>
              {`) in `}
              <em>&apos;afini</em>
              {` and `}
              <em>ta&apos;alayt</em>
              {`: `}
            </strong>
            {`a sound from the middle of the throat. Do not drop it or turn it into "a".`}
          </li>
          <li>
            <strong>
              {`Dhal (`}
              <span className="font-arabic" dir="rtl" lang="ar">ذ</span>
              {`) in `}
              <em>yadhillu</em>
              {`: `}
            </strong>
            {`say it like the "th" in "this". Saying "z" changes the word.`}
          </li>
        </ul>
        <p>
          {`If these letters are hard for you, listen to a reputable reciter first, then read along slowly. Ask a teacher to listen to you, especially on `}
          <em>yuqda</em>
          {`, `}
          <em>yadhillu</em>
          {` and `}
          <em>ta&apos;alayt</em>
          {`.`}
        </p>
      </section>

      <section id="memorise" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">11. How to memorise Dua Qunoot in 7 days</h2>
        <p>
          {`The al-Hasan version is under 40 Arabic words. A few minutes of daily practice is enough to learn it from memory.`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Day 1–2:</strong>
            {` Learn the first two lines only — `}
            <em>Allahumma ihdini feeman hadayt, wa &apos;afini feeman &apos;afayt</em>
            {` — with their meaning. Repeat each line 10 times on the `}
            <TextLink href="/">TasbihHub counter</TextLink>
            {`.`}
          </li>
          <li>
            <strong>Day 3–4:</strong>
            {` Add the next two lines — `}
            <em>wa tawallani feeman tawallayt, wa barik li feema a&apos;tayt</em>
            {`.`}
          </li>
          <li>
            <strong>Day 5:</strong>
            {` Add `}
            <em>wa qini sharra ma qadayt, fa innaka taqdi wa la yuqda &apos;alayk</em>
            {`.`}
          </li>
          <li>
            <strong>Day 6:</strong>
            {` Add the closing lines — `}
            <em>wa innahu la yadhillu man walayt, wa la ya&apos;izzu man &apos;adayt, tabarakta Rabbana wa ta&apos;alayt</em>
            {`.`}
          </li>
          <li>
            <strong>Day 7:</strong>
            {` Recite the whole dua from memory in Witr, slowly, thinking of the meaning of each line.`}
          </li>
        </ul>
        <p>
          {`Practice outside prayer first, then use it in Witr. Children learn fastest when they hear it every night — pray Witr next to them, recite one line at a time aloud, and let them repeat after you.`}
        </p>
        <p>
          <TextLink href="/dhikr-after-salah">Dhikr after Salah</TextLink>
        </p>
      </section>

      <section id="pdf" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">12. Dua Qunoot PDF download</h2>
        <p>{`Many readers search for "dua qunoot pdf" because they want to print it or read it offline.`}</p>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">13. Frequently asked questions</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <FaqAnswer item={item} />
          </div>
        ))}
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">14. Sources</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Sunan Abi Dawud 1425</strong>
            {` — Al-Hasan ibn Ali: the Prophet ﷺ taught me words to say in Witr. Graded sahih by al-Albani.`}
          </li>
          <li>
            <strong>Jami at-Tirmidhi 464</strong>
            {` — The same wording. Graded hasan; al-Tirmidhi said he knew nothing better from the Prophet ﷺ on Qunoot in Witr.`}
          </li>
          <li>
            <strong>Sunan an-Nasa&apos;i 1745</strong>
            {` — The al-Hasan wording in Witr.`}
          </li>
          <li>
            <strong>Sunan an-Nasa&apos;i 1699</strong>
            {` — Witr with three rak'ahs and `}
            <em>Subhanal-Malikil-Quddus</em>
            {` after it.`}
          </li>
          <li>
            <strong>Sunan Abi Dawud 1423</strong>
            {` — Surahs recited in the three rak'ahs of Witr.`}
          </li>
          <li>
            <strong>Musannaf Ibn Abi Shaybah and Musannaf Abd al-Razzaq; al-Bayhaqi, Sunan al-Kubra</strong>
            {` — The Hanafi wording `}
            <em>Allahumma inna nasta&apos;inuka</em>
            {`, reported from Umar ibn al-Khattab and Abdullah ibn Masud.`}
          </li>
          <li>
            <strong>Sahih al-Bukhari 1002, 1003, 4088</strong>
            {` — Qunoot before and after ruku; the month of Qunoot after Bi'r Ma'unah.`}
          </li>
          <li>
            <strong>Jami at-Tirmidhi 401, 402</strong>
            {` — Qunoot in Fajr and Maghrib; the discussion of Fajr Qunoot.`}
          </li>
          <li>
            <strong>Quran 2:238</strong>
            {` — "Stand before Allah, devoutly obedient" (Sahih International). `}
            <strong>Quran 2:201</strong>
            {` — `}
            <em>Rabbana atina fid-dunya hasanatan…</em>
            {`, the short dua for those still learning Qunoot.`}
          </li>
        </ol>
        <p>
          <em>
            {`About this page: TasbihHub is a free online Tasbih counter and dhikr guide. This page was written from the hadith sources listed above and checked against the wording used in Hanafi, Shafi'i, Hanbali and Maliki teaching. For a ruling on your own situation, please ask your local imam or scholar.`}
          </em>
        </p>
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
