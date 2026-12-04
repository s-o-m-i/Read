import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Marriage: Spouse, Nikkah & Happy Marriage";
const description = "Duas for marriage and a righteous spouse — Arabic, transliteration and translation, with every source checked and graded.";
const canonical = `${SITE_URL}/duas/dua-for-marriage`;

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
    "question": "1. What is the best dua for marriage?",
    "answer": "The best dua for marriage is the one Allah taught in the Quran: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama\" — \"Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.\" (Quran 25:74) Say it after every prayer. Musa's dua (Quran 28:24) is the other one to know: \"Rabbi inni lima anzalta ilayya min khayrin faqir.\""
  },
  {
    "question": "2. Is there a dua for a good spouse?",
    "answer": "Yes — Quran 25:74 is the dua for a righteous spouse: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama.\" It is the same dua for men and for women, because the word azwaj (spouses) is gender-neutral in Arabic. There is no separate \"dua for a good husband\" and \"dua for a good wife\" in the Quran."
  },
  {
    "question": "3. What is the dua to get married soon?",
    "answer": "There is no dua that guarantees speed. The dua people use when they want to get married soon is Musa's dua (Quran 28:24): \"Rabbi inni lima anzalta ilayya min khayrin faqir\" — \"My Lord, indeed I am, for whatever good You would send down to me, in need.\" Musa said it without naming what he needed, and Allah answered with a home, a job and a wife. The timing was Allah's, not Musa's."
  },
  {
    "question": "4. Is there a dua for love marriage?",
    "answer": "There is no separate \"love marriage\" dua in Islam. The duas are for a righteous spouse — and love follows the marriage: \"He placed between you affection and mercy.\" (Quran 30:21) If you love someone, do Istikhara, involve your families, and marry properly. A dua does not make a haram relationship halal."
  },
  {
    "question": "5. What dua do you say to someone getting married?",
    "answer": "Say: \"Barakallahu lak, wa baraka 'alayk, wa jama'a baynakuma fi khayr\" — \"May Allah bless you, and shower His blessings upon you, and bring you both together in goodness.\" (Sunan Abi Dawud 2130; Jami at-Tirmidhi 1091 — sahih per al-Albani) It is what the Prophet ﷺ said when he congratulated someone on their marriage."
  },
  {
    "question": "6. What is the dua for a happy marriage?",
    "answer": "For a happy marriage, say Quran 25:74 every day — \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun\" — and remember Quran 30:21: sakinah, mawaddah, rahmah — tranquility, affection, mercy. And the Prophet ﷺ said: \"The best of you are the best to their wives, and I am the best of you to my wives.\" (Tirmidhi 3895) The dua for a happy marriage is half a dua — the other half is how you treat your spouse."
  },
  {
    "question": "7. What is dua for naseeb?",
    "answer": "\"Naseeb\" means what is written for you — your share, your destiny. The duas for naseeb are the same as the duas for marriage: Quran 25:74 for a righteous spouse, Musa's dua (28:24) for whatever good Allah sends, and Istikhara (Bukhari 1166) to ask whether a particular person is the right one for you. There is no separate \"dua for naseeb\" in the Quran or Sunnah."
  },
  {
    "question": "8. Should I do Istikhara before marriage?",
    "answer": "Yes. Istikhara is the dua for the decision — not for \"making the marriage happen\", but for asking Allah whether this person is right for you. Pray two rak'ahs and say the Istikhara dua (Sahih al-Bukhari 1166). If the person is good for you, Allah will make it easy. If not, He will turn it away. Do it before you say yes, and before you say no. (See our full Dua Istikhara guide.)"
  },
  {
    "question": "9. What is the dua on the wedding night?",
    "answer": "When one of you marries, the Prophet ﷺ taught him to take hold of his wife's forelock and say: \"Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh, wa a'udhu bika min sharriha wa sharri ma jabaltaha 'alayh\" — \"O Allah, I ask You for her good and the good of the nature You have given her, and I seek refuge in You from her harm and the harm of the nature You have given her.\" (Sunan Abi Dawud 2160 — hasan per al-Albani)"
  },
  {
    "question": "10. What should I look for in a spouse?",
    "answer": "The Prophet ﷺ said a woman is married for four things — wealth, family status, beauty and religion — and then: \"Choose the one with religion.\" (Sahih al-Bukhari 5090; Sahih Muslim 1466) And: \"If a man whose religion and character you are pleased with comes to you, marry him.\" (Tirmidhi 1084) Religion and character are the two things to check. Not wealth, not looks, not family name."
  },
  {
    "question": "11. I have been making dua for marriage for years. Why is it not answered?",
    "answer": "The delay is not a rejection. The Prophet ﷺ said: \"The dua of a servant is answered so long as he does not become impatient, saying: I made dua and I was not answered.\" (Sahih al-Bukhari 6340; Sahih Muslim 2735) A dua is answered in one of three ways — it is given as asked, or something better is given, or a harm is turned away (Musnad Ahmad 11133). The person you did not marry may have been the harm turned away. Keep calling: \"Call upon Me; I will respond to you.\" (Quran 40:60)"
  },
  {
    "question": "12. Is there a dua for a marriage proposal?",
    "answer": "There is no separate \"proposal dua\". For a proposal, do Istikhara (Bukhari 1166) and say the spouse dua (Quran 25:74) and Musa's dua (Quran 28:24). And involve your parents and family — a proposal is a family matter, and the Prophet ﷺ taught that a marriage is announced and witnessed, not done in secret. (See our dua for parents page for the duas for parents.)"
  },
  {
    "question": "13. What is the dua for a good husband?",
    "answer": "There is no gender-specific dua for a husband in the Quran. The dua for a righteous spouse is Quran 25:74, and it is the same for men and for women: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun.\" The \"give me the best husband\" dua that circulates online (\"Rabbi hablee min ladunka zaujan tayyiban...\") has NO SOURCE — it is not a hadith. Use the Quranic dua instead."
  },
  {
    "question": "14. Does dua replace looking for a spouse?",
    "answer": "No. The Prophet ﷺ said: \"Tie your camel, then trust in Allah.\" (Tirmidhi 2517) Tell your parents you are ready, ask trustworthy people to look, meet the person, check their religion and character (Tirmidhi 1084), do Istikhara (Bukhari 1166). Sitting at home making dua and refusing every proposal is not tawakkul."
  },
  {
    "question": "15. What is the dua for early marriage?",
    "answer": "There is no separate \"early marriage\" dua. The duas are the same: Quran 25:74 for a righteous spouse, Musa's dua (28:24) for whatever good Allah sends, and the Prophet's advice — \"O young men, whoever among you can afford it, let him marry.\" (Sahih al-Bukhari 5065; Sahih Muslim 1400) If you can afford it and you are ready, do not delay — and make dua while you take the steps."
  }
];

const toc = [
  {
    "id": "the-dua-for-a-righteous-spouse",
    "label": "The Dua for a Righteous Spouse"
  },
  {
    "id": "musas-dua-the-dua-for-marriage-soon",
    "label": "Musa's Dua — The Dua for Marriage Soon"
  },
  {
    "id": "the-dua-for-all-good",
    "label": "The Dua for All Good"
  },
  {
    "id": "the-duas-of-the-prophets-for-family",
    "label": "The Duas of the Prophets for Family"
  },
  {
    "id": "choosing-a-spouse-what-the-prophet-taught",
    "label": "Choosing a Spouse — What the Prophet ﷺ Taught"
  },
  {
    "id": "istikhara-before-you-say-yes",
    "label": "Istikhara — Before You Say Yes"
  },
  {
    "id": "the-dua-for-newlyweds",
    "label": "The Dua for Newlyweds"
  },
  {
    "id": "the-wedding-night-dua",
    "label": "The Wedding-Night Dua"
  },
  {
    "id": "the-dua-for-a-happy-marriage",
    "label": "The Dua for a Happy Marriage"
  },
  {
    "id": "when-the-wait-is-long",
    "label": "When the Wait Is Long"
  },
  {
    "id": "dua-and-effort-tie-your-camel",
    "label": "Dua and Effort — Tie Your Camel"
  },
  {
    "id": "all-the-duas-at-a-glance",
    "label": "All the Duas at a Glance"
  },
  {
    "id": "a-7-day-plan-for-marriage-dua",
    "label": "A 7-Day Plan for Marriage Dua"
  },
  {
    "id": "common-mistakes-about-marriage-duas",
    "label": "Common Mistakes About Marriage Duas"
  },
  {
    "id": "authenticity-grading-what-is-sound-and-what-is-not",
    "label": "Authenticity & Grading — What Is Sound and What Is Not"
  },
  {
    "id": "frequently-asked-questions",
    "label": "Frequently Asked Questions"
  }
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

function ScrollTable({ label, minClass, children }: { label: string; minClass: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label={label}>
      <table className={`w-full border-collapse text-left text-sm ${minClass}`}>{children}</table>
    </div>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

export default function DuaForMarriagePage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Marriage" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Marriage: The Complete Guide to a Righteous Spouse, Nikkah & a Happy Marriage"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The best dua for marriage is the one Allah taught the believers in the Quran: "}<strong>{"\"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama\""}</strong>{" — \"Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.\" (Quran 25:74) This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, and the other duas that fit marriage — Musa's dua before he was given a wife, the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" guidance on choosing a spouse, the blessing for newlyweds, and the wedding-night dua — plus an honest word about which \"marriage duas\" are actually from the Quran and Sunnah and which are not."}</p>
        <p className="leading-[1.7]"><em>{"One honest point first, because it matters: there is no single dua in the Sunnah taught by the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" with the explicit framing \"to find a spouse\". What the Quran and Sunnah give us instead are duas that fit marriage perfectly — the ones on this page — and clear guidance on what to look for in a spouse. Anyone who gives you a \"special marriage dua\" with a fixed number of repetitions and a guaranteed result is selling you something the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" never taught."}</em></p>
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
      <section id="the-dua-for-a-righteous-spouse" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for a Righteous Spouse"}</h2>
        <ArabicBlock text={"رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا"} />
        <TransliterationBlock text={"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama."} />
        <p>{"\"Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 25:74."}</p>
        <p>{"This is the dua the servants of the Most Merciful say — it comes at the end of Surah al-Furqan, in the passage describing the righteous. It does not ask for a spouse only. It asks for a spouse and children who are "}<em>{"qurrata a'yun"}</em>{" — a \"coolness of the eyes\", the classical Arabic expression for the deepest joy and peace: the sight that cools your heart when you look at it. And it asks for something more: that your household becomes an example for the righteous."}</p>
        <p>{"It is the same dua for men and for women. The word "}<em>{"azwaj"}</em>{" (spouses) is gender-neutral in Arabic — there is no separate \"dua for a good husband\" and \"dua for a good wife\" in the Quran. Say it after every prayer, and say it for years if you need to. It is the most direct dua for marriage in the Quran, and it works after the marriage too — for a happy marriage, not only for finding one."}</p>
        <p>{"Al-Hasan al-Basri was asked about \"qurrata a'yun\" — is it in this world or the next? He said: \"In this world, by Allah. There is nothing more comforting to a believer than seeing his beloved in obedience to Allah.\" (Reported by Ibn Hajar in Fath al-Bari) That is what you are asking for: not a beautiful face, not wealth, not status — a person whose obedience to Allah cools your eyes."}</p>
        <h3 className="font-display text-2xl">{"The Dua for a Righteous Spouse — Word by Word"}</h3>
        <ScrollTable label={"The Dua for a Righteous Spouse"} minClass="min-w-[40rem]">
        <thead>
        <tr>
        <th scope="col" className={th}>{"Arabic"}</th>
        <th scope="col" className={th}>{"Transliteration"}</th>
        <th scope="col" className={th}>{"Meaning"}</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"رَبَّنَا"}</span></td>
        <td className={td}>{"Rabbana"}</td>
        <td className={td}>{"Our Lord"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"هَبْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَنَا"}</span></td>
        <td className={td}>{"hab lana"}</td>
        <td className={td}>{"grant us"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span></td>
        <td className={td}>{"min"}</td>
        <td className={td}>{"from among"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَزْوَاجِنَا"}</span></td>
        <td className={td}>{"azwajina"}</td>
        <td className={td}>{"our spouses"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَذُرِّيَّاتِنَا"}</span></td>
        <td className={td}>{"wa dhurriyyatina"}</td>
        <td className={td}>{"and our offspring"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"قُرَّةَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"أَعْيُنٍ"}</span></td>
        <td className={td}>{"qurrata a'yun"}</td>
        <td className={td}>{"comfort to our eyes"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَاجْعَلْنَا"}</span></td>
        <td className={td}>{"waj'alna"}</td>
        <td className={td}>{"and make us"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لِلْمُتَّقِينَ"}</span></td>
        <td className={td}>{"lil-muttaqina"}</td>
        <td className={td}>{"for the righteous"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِمَامًا"}</span></td>
        <td className={td}>{"imama"}</td>
        <td className={td}>{"an example"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="musas-dua-the-dua-for-marriage-soon" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Musa's Dua — The Dua for Marriage Soon"}</h2>
        <p>{"Musa (peace be upon him) had fled Egypt with nothing. He arrived in Madyan alone, helped two women water their flock, then went back to the shade and said:"}</p>
        <ArabicBlock text={"رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ"} />
        <TransliterationBlock text={"Rabbi inni lima anzalta ilayya min khayrin faqir."} />
        <p>{"\"My Lord, indeed I am, for whatever good You would send down to me, in need.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 28:24."}</p>
        <p>{"He did not name what he needed. He did not say \"give me a wife\" or \"give me a job\" or \"give me a home\". He said only: I am in need of whatever good You send down. And in the verses that follow (28:25–27), one of the women returns to invite him, and her father offers Musa marriage to one of his daughters. A home, a job and a wife — from one short, humble dua that named nothing."}</p>
        <p>{"That is why this is the dua people use when they want to get married soon. Not because it is a \"marriage dua\" — it is a dua for "}<em>{"any"}</em>{" good — but because Musa's story shows how Allah can answer a humble dua with a family the person had not even asked for by name. Say it when you feel the weight of waiting. Say it without naming the answer. Leave the form of the answer to Allah."}</p>
        <h3 className="font-display text-2xl">{"Musa's Dua — Word by Word"}</h3>
        <ScrollTable label={"Musa's Dua — The Dua for Marriage Soon"} minClass="min-w-[40rem]">
        <thead>
        <tr>
        <th scope="col" className={th}>{"Arabic"}</th>
        <th scope="col" className={th}>{"Transliteration"}</th>
        <th scope="col" className={th}>{"Meaning"}</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"رَبِّ"}</span></td>
        <td className={td}>{"Rabbi"}</td>
        <td className={td}>{"My Lord"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِنِّي"}</span></td>
        <td className={td}>{"inni"}</td>
        <td className={td}>{"indeed, I"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لِمَا"}</span></td>
        <td className={td}>{"lima"}</td>
        <td className={td}>{"for whatever"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَنْزَلْتَ"}</span></td>
        <td className={td}>{"anzalta"}</td>
        <td className={td}>{"You send down"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِلَيَّ"}</span></td>
        <td className={td}>{"ilayya"}</td>
        <td className={td}>{"to me"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"خَيْرٍ"}</span></td>
        <td className={td}>{"min khayrin"}</td>
        <td className={td}>{"of good"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"فَقِيرٌ"}</span></td>
        <td className={td}>{"faqir"}</td>
        <td className={td}>{"in need"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-all-good" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for All Good"}</h2>
        <p>{"The Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" most frequent dua was:"}</p>
        <ArabicBlock text={"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"} />
        <TransliterationBlock text={"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar."} />
        <p>{"\"Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 2:201. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would say this dua most frequently. (Sahih al-Bukhari 6389) Muhammad ibn Ka'b al-Qurazi said about this verse: \"Good in this world\" includes a righteous wife."}</p>
        <p>{"Say it after every prayer, and say it in your own words too: \"O Allah, give me a righteous spouse, a happy marriage, and a home that brings me closer to You.\" There is no rule that dua must be in Arabic. The duas on this page are the ones with sources — but your own words, in your own language, are also dua, and Allah hears them."}</p>
      </section>
      <section id="the-duas-of-the-prophets-for-family" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Duas of the Prophets for Family"}</h2>
        <p><strong>{"Ibrahim's dua for a righteous household:"}</strong></p>
        <ArabicBlock text={"رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ"} />
        <TransliterationBlock text={"Rabbi ij'alni muqimas-salati wa min dhurriyyati, rabbana wa taqabbal du'a."} />
        <p>{"\"My Lord, make me an establisher of prayer, and from my descendants. Our Lord, and accept my supplication.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 14:40. Ibrahim was asking for continuity of righteousness — not just a spouse, but a family that would establish prayer for generations. For those seeking marriage with the intention of building a righteous household, this dua orients the request toward its highest purpose."}</p>
        <p><strong>{"Zakariyya's dua — for the long wait:"}</strong></p>
        <ArabicBlock text={"رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ"} />
        <TransliterationBlock text={"Rabbi la tadharni fardan wa anta khayrul-warithin."} />
        <p>{"\"My Lord, do not leave me alone, and You are the best of inheritors.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 21:89. Zakariyya was old, his wife was barren, and his longing seemed impossible. Yet he turned to Allah with these words: \"Do not leave me alone.\" It is raw and human — "}<em>{"la tadharni fardan"}</em>{". Say it when the wait feels endless, when everyone around you is married and you are not, when you are tired of being asked \"when will you marry?\" Say it exactly as it is: do not leave me alone."}</p>
        <p><strong>{"The dua for a steadfast heart:"}</strong></p>
        <ArabicBlock text={"رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ"} />
        <TransliterationBlock text={"Rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-Wahhab."} />
        <p>{"\"Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself. Indeed, You are the Bestower.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 3:8. A good spouse is not only about finding the right person — it is about keeping your own heart right while you wait, so that loneliness does not rush you into the wrong marriage."}</p>
        <p><strong>{"Ibrahim's dua for righteous offspring — an honest note:"}</strong></p>
        <ArabicBlock text={"رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ"} />
        <TransliterationBlock text={"Rabbi hab li minas-salihin."} />
        <p>{"\"My Lord, grant me "}{"["}{"a child] from among the righteous.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 37:100. This is Ibrahim's dua for a righteous "}<em>{"child"}</em>{", not a spouse — it is listed on some marriage pages as a \"spouse dua\", and that is a mislabel. It still belongs on this page, because the person seeking marriage is seeking a family, and a righteous spouse and righteous children are one request. But say it for what it is: a dua for righteous offspring."}</p>
      </section>
      <section id="choosing-a-spouse-what-the-prophet-taught" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Choosing a Spouse — What the Prophet ﷺ Taught"}</h2>
        <p>{"Dua goes together with choosing well. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said:"}</p>
        <p>{"\"A woman is married for four things: her wealth, her family status, her beauty and her religion. So choose the one with religion, may your hands be covered in dust (you will prosper).\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 5090; Sahih Muslim 1466."}</p>
        <p>{"The hadith names the four things people usually look at, then points to the one that matters: religion. And for the one receiving a proposal:"}</p>
        <p>{"\"If a man whose religion and character you are pleased with comes to you, marry him. If you do not, there will be corruption in the land and widespread evil.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 1084 — hasan per al-Albani."}</p>
        <p>{"Religion and character — those are the two things to check. Not wealth, not looks, not family name, not the size of the wedding. And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Marriage is my Sunnah. Whoever turns away from my Sunnah is not from me.\" (Sahih al-Bukhari 5063; Sahih Muslim 1401) And: \"O young men, whoever among you can afford it, let him marry, for it lowers the gaze and guards chastity.\" (Sahih al-Bukhari 5065; Sahih Muslim 1400) And: \"When a man marries, he has completed half of his religion, so let him fear Allah in the other half.\" (al-Bayhaqi, Shu'ab al-Iman — hasan per al-Albani)"}</p>
        <p>{"And Allah describes what marriage is for:"}</p>
        <p>{"\"And among His signs is that He created for you spouses from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 30:21."}</p>
        <p><em>{"Sakinah"}</em>{" — tranquility. "}<em>{"Mawaddah"}</em>{" — affection. "}<em>{"Rahmah"}</em>{" — mercy. That is the marriage you are asking for. Not a wedding, not a status, not a person who looks right in photographs — a home where you find peace, a person who shows you affection, and mercy when you fail each other. \"They are clothing for you and you are clothing for them.\" (Quran 2:187) Clothing covers, protects, and is closest to the skin. That is the standard."}</p>
      </section>
      <section id="istikhara-before-you-say-yes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Istikhara — Before You Say Yes"}</h2>
        <p>{"When a proposal comes, do Istikhara. It is the dua for the decision itself — not for \"making the marriage happen\", but for asking Allah whether "}<em>{"this"}</em>{" person is right for you. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught it as a prayer of two rak'ahs followed by the Istikhara dua (Sahih al-Bukhari 1166). If the person is good for you — in your religion, your livelihood and your future — Allah will make it easy. If not, He will turn it away. Do it before you say yes, and do it before you say no. (See our full "}<TextLink href="/duas/istikhara-dua">{"Dua Istikhara"}</TextLink>{" guide for the Arabic, the steps, and the dreams question.)"}</p>
      </section>
      <section id="the-dua-for-newlyweds" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Newlyweds"}</h2>
        <p>{"When the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" congratulated a man on his marriage, he said:"}</p>
        <ArabicBlock text={"بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ"} />
        <TransliterationBlock text={"Barakallahu lak, wa baraka 'alayk, wa jama'a baynakuma fi khayr."} />
        <p>{"\"May Allah bless you, and shower His blessings upon you, and bring you both together in goodness.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 2130; Jami at-Tirmidhi 1091; Sunan Ibn Majah 1905 — sahih per al-Albani. (Hisnul Muslim 190)"}</p>
        <p>{"Say it to every couple you congratulate — at the nikkah, at the walima, in a message, on the phone. It replaced the pre-Islamic congratulation "}<em>{"\"bil-rafa'i wal-banin\""}</em>{" (\"with well-being and sons\"), which made offspring the blessing. The Prophet's dua is broader and better: it asks for blessing on the couple and for goodness between them — not only children, but the whole marriage."}</p>
      </section>
      <section id="the-wedding-night-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Wedding-Night Dua"}</h2>
        <p>{"When one of you marries, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught him to take hold of his wife's forelock and say:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ"} />
        <TransliterationBlock text={"Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh, wa a'udhu bika min sharriha wa sharri ma jabaltaha 'alayh."} />
        <p>{"\"O Allah, I ask You for her good and the good of the nature You have given her, and I seek refuge in You from her harm and the harm of the nature You have given her.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 2160 — hasan per al-Albani."}</p>
        <p>{"It is a dua of honesty: you are asking Allah for the good in this person and protection from the harm — because every person has both. Say it on the wedding night, and say the same idea in your own words throughout the marriage: \"O Allah, show me the good in my spouse, and protect us from the harm in us.\""}</p>
      </section>
      <section id="the-dua-for-a-happy-marriage" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for a Happy Marriage"}</h2>
        <p>{"Already married? The same duas work — they are for the marriage, not only for finding it."}</p>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"Quran 25:74"}</strong>{" every day: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun\" — for a spouse and children who are a coolness to your eyes."}</li>
        <li><strong>{"Quran 30:21"}</strong>{" as a reminder: sakinah, mawaddah, rahmah — tranquility, affection, mercy. When the marriage is hard, ask yourself which of the three is missing, and make dua for it by name."}</li>
        <li><strong>{"\"The best of you are the best to their wives, and I am the best of you to my wives.\""}</strong>{" (Jami at-Tirmidhi 3895 — sahih per al-Albani) The dua for a happy marriage is half a dua — the other half is how you treat your spouse."}</li>
        <li><strong>{"Quran 2:201"}</strong>{" — \"Rabbana atina fid-dunya hasanah\" — good in this world includes a happy marriage, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said it most frequently (Bukhari 6389)."}</li>
        </ul>
        <p>{"And when there is a problem in the marriage, the Quran's answer is not a \"fix my marriage\" dua with a fixed count. It is the same duas, plus the Sunnah of talking, of patience, of involving the family if needed (Quran 4:35), and of remembering that \"they are clothing for you and you are clothing for them\" (Quran 2:187)."}</p>
      </section>
      <section id="when-the-wait-is-long" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When the Wait Is Long"}</h2>
        <p>{"If you have been making dua for marriage for months or years without an answer, this section is for you."}</p>
        <p>{"First: the delay is not a rejection. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The dua of a servant is answered so long as he does not become impatient, saying: I made dua and I was not answered.\" (Sahih al-Bukhari 6340; Sahih Muslim 2735) Impatience is the thing that breaks the dua — not the waiting."}</p>
        <p>{"Second: a dua is answered in one of three ways — it is given as asked, or something better is given, or a harm is turned away from you. (Musnad Ahmad 11133 — hasan per al-Albani) The person you did not marry may have been the harm turned away. The delay may be the better thing being prepared. You cannot see the whole picture from inside the wait."}</p>
        <p>{"Third: use the wait. Zakariyya's dua (21:89) is for the long wait — \"do not leave me alone.\" Musa's dua (28:24) is for the humble wait — \"I am in need of whatever good You send.\" And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Call upon Me; I will respond to you.\" (Quran 40:60) Keep calling. And while you wait, become the spouse you are asking for: the righteous spouse you want is looking for a righteous spouse too."}</p>
      </section>
      <section id="dua-and-effort-tie-your-camel" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua and Effort — Tie Your Camel"}</h2>
        <p>{"Dua does not replace effort. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Tie your camel, then trust in Allah.\" (Jami at-Tirmidhi 2517) For marriage, the effort is: tell your parents and family that you are ready, ask trustworthy people to look, meet the person, check their religion and character (Tirmidhi 1084), do Istikhara (Bukhari 1166), and then decide. Sitting at home making dua and refusing every proposal is not tawakkul — it is the opposite of what he taught. And refusing a good proposal for the wrong reasons — wealth, looks, family name — is the thing the hadith warns against: \"If you do not "}{"["}{"marry them], there will be corruption in the land.\" (Tirmidhi 1084)"}</p>
      </section>
      <section id="all-the-duas-at-a-glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"All the Duas at a Glance"}</h2>
        <ScrollTable label={"All the Duas at a Glance"} minClass="min-w-[40rem]">
        <thead>
        <tr>
        <th scope="col" className={th}>{"Dua"}</th>
        <th scope="col" className={th}>{"When to say it"}</th>
        <th scope="col" className={th}>{"Source"}</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td className={td}>{"Rabbana hab lana min azwajina... qurrata a'yun"}</td>
        <td className={td}>{"After every prayer — for a righteous spouse"}</td>
        <td className={td}>{"Quran 25:74"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbi inni lima anzalta ilayya min khayrin faqir"}</td>
        <td className={td}>{"When you feel the weight of waiting"}</td>
        <td className={td}>{"Quran 28:24"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbana atina fid-dunya hasanatan..."}</td>
        <td className={td}>{"The Prophet's most frequent dua — for all good"}</td>
        <td className={td}>{"Quran 2:201; Bukhari 6389"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbi la tadharni fardan wa anta khayrul-warithin"}</td>
        <td className={td}>{"When the wait feels endless"}</td>
        <td className={td}>{"Quran 21:89"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbi ij'alni muqimas-salati wa min dhurriyyati"}</td>
        <td className={td}>{"For a righteous household"}</td>
        <td className={td}>{"Quran 14:40"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbana la tuzigh qulubana..."}</td>
        <td className={td}>{"To keep your heart right while waiting"}</td>
        <td className={td}>{"Quran 3:8"}</td>
        </tr>
        <tr>
        <td className={td}>{"Rabbi hab li minas-salihin"}</td>
        <td className={td}>{"For righteous offspring"}</td>
        <td className={td}>{"Quran 37:100"}</td>
        </tr>
        <tr>
        <td className={td}>{"Barakallahu lak, wa baraka 'alayk, wa jama'a baynakuma fi khayr"}</td>
        <td className={td}>{"To congratulate newlyweds"}</td>
        <td className={td}>{"Abu Dawud 2130; Tirmidhi 1091"}</td>
        </tr>
        <tr>
        <td className={td}>{"Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh..."}</td>
        <td className={td}>{"On the wedding night"}</td>
        <td className={td}>{"Abu Dawud 2160"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="a-7-day-plan-for-marriage-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"A 7-Day Plan for Marriage Dua"}</h2>
        <p>{"One dua a day, built slowly, so it stays. Do not try to memorise everything at once."}</p>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"Day 1 — The spouse dua."}</strong>{" Memorise \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama\" (Quran 25:74). Say it after every prayer from today."}</li>
        <li><strong>{"Day 2 — Musa's dua."}</strong>{" Memorise \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (Quran 28:24). Say it when you feel the weight of waiting."}</li>
        <li><strong>{"Day 3 — The dua for all good."}</strong>{" Add \"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar\" (Quran 2:201) after your prayers — the Prophet's most frequent dua."}</li>
        <li><strong>{"Day 4 — The long-wait dua."}</strong>{" Memorise \"Rabbi la tadharni fardan wa anta khayrul-warithin\" (Quran 21:89). Say it when the wait feels endless."}</li>
        <li><strong>{"Day 5 — The household dua."}</strong>{" Memorise \"Rabbi ij'alni muqimas-salati wa min dhurriyyati, rabbana wa taqabbal du'a\" (Quran 14:40)."}</li>
        <li><strong>{"Day 6 — Istikhara."}</strong>{" Read our "}<TextLink href="/duas/istikhara-dua">{"Dua Istikhara"}</TextLink>{" guide and learn the two rak'ahs and the dua, so you are ready when a proposal comes."}</li>
        <li><strong>{"Day 7 — The whole set + the effort."}</strong>{" Review the week's duas. And do the effort: tell your parents you are ready, ask a trustworthy person to look, and check the religion and character of anyone proposed to you (Tirmidhi 1084)."}</li>
        </ul>
      </section>
      <section id="common-mistakes-about-marriage-duas" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes About Marriage Duas"}</h2>
        <p><strong>{"1. \"Rabbi hablee min ladunka zaujan tayyiban...\" as a hadith."}</strong>{" The \"give me the best husband\" dua that circulates on marriage pages has NO SOURCE. It is not a hadith, and it is not from the Quran. It is a made-up dua presented as if it were from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". Do not teach it as one. The authentic duas are on this page — use them."}</p>
        <p><strong>{"2. \"Recite Surah Taha 20 times and Allah will grant her the right husband.\""}</strong>{" NO SOURCE. No hadith says this. Surah Taha is a beautiful surah — read it for its own sake, not as a formula for a husband. Anyone who gives you a surah, a number and a guaranteed result is inventing a practice."}</p>
        <p><strong>{"3. Salawat Nariya for marriage."}</strong>{" Salawat Nariya (the \"Salat al-Nariya\" / \"Salat al-Tafrijiyya\") is a later invention — a form of salawat composed centuries after the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{", with no basis in the Sunnah. It is not a means to get married, and it is not a means to anything else. The salawat the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught is the one in the tashahhud — use that."}</p>
        <p><strong>{"4. The long \"I want to marry\" dua."}</strong>{" \"Allaahumma inni ureedu an atazawwaja, allaahumma faqaddir li minar-rijali ahsanahum khalqan...\" — the long dua asking for the most handsome, most righteous, most blessed man — has NO SOURCE. It is not a hadith. Ask Allah for a righteous spouse in your own words instead."}</p>
        <p><strong>{"5. Ibrahim 37:100 as a \"spouse dua\"."}</strong>{" \"Rabbi hab li minas-salihin\" is Ibrahim's dua for a righteous "}<em>{"child"}</em>{", not a spouse. Listing it as a spouse dua is a mislabel. It belongs on this page because the person seeking marriage is seeking a family — but say it for what it is."}</p>
        <p><strong>{"6. Fixed-count formulas."}</strong>{" \"Read Surah al-Furqan 25:74 41 times\" or \"read Musa's dua 100 times\" — no number is given in any hadith for these duas. A fixed count with a promised result is an invention. Read the dua as often as you like, with sincerity — the number is not the point."}</p>
        <p><strong>{"7. \"Dua for love marriage\" as a separate thing."}</strong>{" There is no separate \"love marriage\" dua in Islam. The duas are for a righteous spouse — and love follows the marriage, not the other way round: \"He placed between you affection and mercy.\" (Quran 30:21) If you love someone, do Istikhara, involve your families, and marry properly. A dua does not make a haram relationship halal."}</p>
        <p><strong>{"8. Dua instead of effort."}</strong>{" \"Tie your camel, then trust in Allah.\" (Tirmidhi 2517) Tell your parents you are ready, ask trustworthy people to look, meet the person, check their religion and character (Tirmidhi 1084), do Istikhara (Bukhari 1166). Sitting at home making dua and refusing every proposal is not tawakkul."}</p>
        <p><strong>{"9. Refusing a good proposal for the wrong reasons."}</strong>{" \"If a man whose religion and character you are pleased with comes to you, marry him. If you do not, there will be corruption in the land.\" (Tirmidhi 1084) Wealth, looks, family name and the size of the wedding are not the criteria — religion and character are."}</p>
        <p><strong>{"10. Impatience."}</strong>{" \"The dua of a servant is answered so long as he does not become impatient, saying: I made dua and I was not answered.\" (Bukhari 6340; Muslim 2735) The delay is not a rejection — the answer is given, or something better is given, or a harm is turned away (Musnad Ahmad 11133)."}</p>
      </section>
      <section id="authenticity-grading-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity & Grading — What Is Sound and What Is Not"}</h2>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"Quran (certain):"}</strong>{" the spouse dua (25:74); Musa's dua (28:24); the dua for all good (2:201); Zakariyya's dua (21:89); Ibrahim's household dua (14:40); Ibrahim's offspring dua (37:100); the steadfast-heart dua (3:8); sakinah, mawaddah, rahmah (30:21); \"they are clothing for you\" (2:187); \"Call upon Me; I will respond to you\" (40:60); the family arbiters verse (4:35)."}</li>
        <li><strong>{"Sahih (authentic):"}</strong>{" the Prophet's most frequent dua (Bukhari 6389); \"a woman is married for four things\" (Bukhari 5090; Muslim 1466); \"marriage is my Sunnah\" (Bukhari 5063; Muslim 1401); \"O young men, let him marry\" (Bukhari 5065; Muslim 1400); the newlywed blessing (Abu Dawud 2130; Tirmidhi 1091; Ibn Majah 1905 — sahih per al-Albani); \"the best of you are the best to their wives\" (Tirmidhi 3895 — sahih per al-Albani); Istikhara (Bukhari 1166); \"the dua of a servant is answered so long as he does not become impatient\" (Bukhari 6340; Muslim 2735); \"tie your camel\" (Tirmidhi 2517 — sahih per al-Albani)."}</li>
        <li><strong>{"Hasan (good):"}</strong>{" \"if a man whose religion and character please you comes, marry him\" (Tirmidhi 1084 — hasan per al-Albani); the wedding-night dua (Abu Dawud 2160 — hasan per al-Albani); \"when a man marries he has completed half of his religion\" (al-Bayhaqi, Shu'ab al-Iman — hasan per al-Albani); the three answers of dua (Musnad Ahmad 11133 — hasan per al-Albani)."}</li>
        <li><strong>{"No source:"}</strong>{" \"Rabbi hablee min ladunka zaujan tayyiban...\"; \"recite Surah Taha 20 times for a husband\"; the long \"Allaahumma inni ureedu an atazawwaja...\" dua; any fixed-count formula for 25:74 or 28:24; any \"special marriage dua\" with a guaranteed result."}</li>
        <li><strong>{"Later invention, not Sunnah:"}</strong>{" Salawat Nariya / Salat al-Tafrijiyya."}</li>
        <li><strong>{"Misapplied:"}</strong>{" Ibrahim 37:100 is for righteous offspring, not a spouse; the pre-Islamic congratulation \"bil-rafa'i wal-banin\" was replaced by the Prophet's blessing (Abu Dawud 2130); \"Rabbana atina\" is a dua for all good, not a marriage-specific dua — though \"good in this world\" includes a righteous spouse (Muhammad ibn Ka'b al-Qurazi)."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the best dua for marriage?"}</h3>
        <p>{"The best dua for marriage is the one Allah taught in the Quran: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama\" — \"Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.\" (Quran 25:74) Say it after every prayer. Musa's dua (Quran 28:24) is the other one to know: \"Rabbi inni lima anzalta ilayya min khayrin faqir.\""}</p>
        <h3 className="font-display text-2xl">{"2. Is there a dua for a good spouse?"}</h3>
        <p>{"Yes — Quran 25:74 is the dua for a righteous spouse: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama.\" It is the same dua for men and for women, because the word "}<em>{"azwaj"}</em>{" (spouses) is gender-neutral in Arabic. There is no separate \"dua for a good husband\" and \"dua for a good wife\" in the Quran."}</p>
        <h3 className="font-display text-2xl">{"3. What is the dua to get married soon?"}</h3>
        <p>{"There is no dua that guarantees speed. The dua people use when they want to get married soon is Musa's dua (Quran 28:24): \"Rabbi inni lima anzalta ilayya min khayrin faqir\" — \"My Lord, indeed I am, for whatever good You would send down to me, in need.\" Musa said it without naming what he needed, and Allah answered with a home, a job and a wife. The timing was Allah's, not Musa's."}</p>
        <h3 className="font-display text-2xl">{"4. Is there a dua for love marriage?"}</h3>
        <p>{"There is no separate \"love marriage\" dua in Islam. The duas are for a righteous spouse — and love follows the marriage: \"He placed between you affection and mercy.\" (Quran 30:21) If you love someone, do Istikhara, involve your families, and marry properly. A dua does not make a haram relationship halal."}</p>
        <h3 className="font-display text-2xl">{"5. What dua do you say to someone getting married?"}</h3>
        <p>{"Say: \"Barakallahu lak, wa baraka 'alayk, wa jama'a baynakuma fi khayr\" — \"May Allah bless you, and shower His blessings upon you, and bring you both together in goodness.\" (Sunan Abi Dawud 2130; Jami at-Tirmidhi 1091 — sahih per al-Albani) It is what the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said when he congratulated someone on their marriage."}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for a happy marriage?"}</h3>
        <p>{"For a happy marriage, say Quran 25:74 every day — \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun\" — and remember Quran 30:21: sakinah, mawaddah, rahmah — tranquility, affection, mercy. And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The best of you are the best to their wives, and I am the best of you to my wives.\" (Tirmidhi 3895) The dua for a happy marriage is half a dua — the other half is how you treat your spouse."}</p>
        <h3 className="font-display text-2xl">{"7. What is dua for naseeb?"}</h3>
        <p>{"\"Naseeb\" means what is written for you — your share, your destiny. The duas for naseeb are the same as the duas for marriage: Quran 25:74 for a righteous spouse, Musa's dua (28:24) for whatever good Allah sends, and Istikhara (Bukhari 1166) to ask whether a particular person is the right one for you. There is no separate \"dua for naseeb\" in the Quran or Sunnah."}</p>
        <h3 className="font-display text-2xl">{"8. Should I do Istikhara before marriage?"}</h3>
        <p>{"Yes. Istikhara is the dua for the decision — not for \"making the marriage happen\", but for asking Allah whether "}<em>{"this"}</em>{" person is right for you. Pray two rak'ahs and say the Istikhara dua (Sahih al-Bukhari 1166). If the person is good for you, Allah will make it easy. If not, He will turn it away. Do it before you say yes, and before you say no. (See our full "}<TextLink href="/duas/istikhara-dua">{"Dua Istikhara"}</TextLink>{" guide.)"}</p>
        <h3 className="font-display text-2xl">{"9. What is the dua on the wedding night?"}</h3>
        <p>{"When one of you marries, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught him to take hold of his wife's forelock and say: \"Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh, wa a'udhu bika min sharriha wa sharri ma jabaltaha 'alayh\" — \"O Allah, I ask You for her good and the good of the nature You have given her, and I seek refuge in You from her harm and the harm of the nature You have given her.\" (Sunan Abi Dawud 2160 — hasan per al-Albani)"}</p>
        <h3 className="font-display text-2xl">{"10. What should I look for in a spouse?"}</h3>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said a woman is married for four things — wealth, family status, beauty and religion — and then: \"Choose the one with religion.\" (Sahih al-Bukhari 5090; Sahih Muslim 1466) And: \"If a man whose religion and character you are pleased with comes to you, marry him.\" (Tirmidhi 1084) Religion and character are the two things to check. Not wealth, not looks, not family name."}</p>
        <h3 className="font-display text-2xl">{"11. I have been making dua for marriage for years. Why is it not answered?"}</h3>
        <p>{"The delay is not a rejection. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The dua of a servant is answered so long as he does not become impatient, saying: I made dua and I was not answered.\" (Sahih al-Bukhari 6340; Sahih Muslim 2735) A dua is answered in one of three ways — it is given as asked, or something better is given, or a harm is turned away (Musnad Ahmad 11133). The person you did not marry may have been the harm turned away. Keep calling: \"Call upon Me; I will respond to you.\" (Quran 40:60)"}</p>
        <h3 className="font-display text-2xl">{"12. Is there a dua for a marriage proposal?"}</h3>
        <p>{"There is no separate \"proposal dua\". For a proposal, do Istikhara (Bukhari 1166) and say the spouse dua (Quran 25:74) and Musa's dua (Quran 28:24). And involve your parents and family — a proposal is a family matter, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught that a marriage is announced and witnessed, not done in secret. (See our "}<TextLink href="/duas/dua-for-parents">{"dua for parents"}</TextLink>{" page for the duas for parents.)"}</p>
        <h3 className="font-display text-2xl">{"13. What is the dua for a good husband?"}</h3>
        <p>{"There is no gender-specific dua for a husband in the Quran. The dua for a righteous spouse is Quran 25:74, and it is the same for men and for women: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun.\" The \"give me the best husband\" dua that circulates online (\"Rabbi hablee min ladunka zaujan tayyiban...\") has NO SOURCE — it is not a hadith. Use the Quranic dua instead."}</p>
        <h3 className="font-display text-2xl">{"14. Does dua replace looking for a spouse?"}</h3>
        <p>{"No. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Tie your camel, then trust in Allah.\" (Tirmidhi 2517) Tell your parents you are ready, ask trustworthy people to look, meet the person, check their religion and character (Tirmidhi 1084), do Istikhara (Bukhari 1166). Sitting at home making dua and refusing every proposal is not tawakkul."}</p>
        <h3 className="font-display text-2xl">{"15. What is the dua for early marriage?"}</h3>
        <p>{"There is no separate \"early marriage\" dua. The duas are the same: Quran 25:74 for a righteous spouse, Musa's dua (28:24) for whatever good Allah sends, and the Prophet's advice — \"O young men, whoever among you can afford it, let him marry.\" (Sahih al-Bukhari 5065; Sahih Muslim 1400) If you can afford it and you are ready, do not delay — and make dua while you take the steps."}</p>
        <p>{"Start with one dua: \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun.\" Say it after every prayer, and say it for years if you need to. And while you wait, become the spouse you are asking for — the righteous spouse you want is looking for a righteous spouse too. "}<TextLink href="/duas">{"← All Duas"}</TextLink></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
