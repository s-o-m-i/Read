import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Success: Exams, Studying & Results";
const description = "Duas for success in exams, studying and interviews — Arabic, transliteration and translation, with every source checked and graded.";
const canonical = `${SITE_URL}/duas/dua-for-success`;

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
    "question": "1. What is the best dua for exams?",
    "answer": "The best dua for exams is the dua of Musa: \"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli\" — \"My Lord, expand my chest for me, and ease my task for me, and untie the knot from my tongue, that they may understand my speech.\" (Quran 20:25-28) It asks for a calm chest, an eased task and clear speech — exactly what an exam needs. Add \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427) when a question feels too hard."
  },
  {
    "question": "2. What should I say before an exam?",
    "answer": "Before an exam, say \"Rabbish-rah li sadri, wa yassir li amri\" (Quran 20:25-28), then \"Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla\" (Ibn Hibban 2427). Say \"Bismillah\" as you open the paper. If nerves take over, say the hammi wal-hazan dua — \"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) — which is the Prophet's dua for worry. (See our dua for anxiety page for the full guide.)"
  },
  {
    "question": "3. What dua should I read before studying?",
    "answer": "Before studying, say \"Rabbi zidni 'ilma\" — \"My Lord, increase me in knowledge\" (Quran 20:114) — and then \"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma\" — \"O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.\" (Tirmidhi 3599; Ibn Majah 251) Start with Bismillah, and study with the intention that the knowledge benefits you and others."
  },
  {
    "question": "4. Is there a dua for memory?",
    "answer": "There is no hadith that gives a special dua for memory with a sound chain. The Quran gives you \"Subhanaka la 'ilma lana illa ma 'allamtana, innaka antal-'Alimul-Hakim\" (Quran 2:32) — \"Glory be to You; we have no knowledge except what You have taught us\" — and \"Rabbi zidni 'ilma\" (Quran 20:114). The popular \"Allahumma inni as'aluka fahman-nabiyyin\" is not a hadith; you may say it, but do not attribute it to the Prophet ﷺ. And the long 'Ali memorisation dua (Tirmidhi 3570) was graded fabricated by al-Albani."
  },
  {
    "question": "5. How many times should I read a dua for exams?",
    "answer": "There is no fixed number in the Sunnah. No hadith says to read an exam dua 3 times, 7 times or any other count. Say the duas as much as you need to — before studying, in the morning, before the exam, when worry rises. Sincerity matters more than the count. If a post tells you \"read it 7 times for exams\", ask for the source — there is none."
  },
  {
    "question": "6. What dua should I say when I forget an answer in the exam?",
    "answer": "Say \"Rabbana la tu'akhidhna in nasina aw akhta'na\" — \"Our Lord, do not hold us to account if we forget or make a mistake.\" (Quran 2:286) The Quran also says \"remember your Lord when you forget\" (Quran 18:24). Stop forcing it, take a breath, move to the next question — the answer often comes back when you stop gripping it."
  },
  {
    "question": "7. What is the dua for passing an exam?",
    "answer": "There is no single \"passing\" dua, and no dua guarantees a pass. The duas to say are the ones on this page: \"Rabbish-rah li sadri\" before the exam (Quran 20:25-28), \"Allahumma la sahla\" during it (Ibn Hibban 2427), and \"Hasbunallahu wa ni'mal-wakil\" after it (Quran 3:173). And study properly — the Prophet ﷺ said \"tie your camel, then trust in Allah\" (Tirmidhi 2517)."
  },
  {
    "question": "8. What dua should I say for good results?",
    "answer": "After the exam, say \"Hasbunallahu wa ni'mal-wakil\" (Quran 3:173) and \"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar\" (Quran 2:201) — \"Our Lord, give us good in this world and good in the Hereafter.\" It asks for good, not for a grade, which keeps the result in its place."
  },
  {
    "question": "9. Can I make dua in English for exams?",
    "answer": "Yes. You can make dua in any language, because Allah understands every language and knows what is in your heart. The best approach is to say the Arabic duas above, then make your own dua in your own words — for the subject you are weak in, for the interview you are nervous about, for the result you are waiting for. Sincerity matters more than language."
  },
  {
    "question": "10. What is the dua for success in an interview?",
    "answer": "For an interview, say the dua of Musa: \"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli\" (Quran 20:25-28) — it asks for a calm chest, an eased task and a tongue without knots, which is exactly what an interview needs. Add \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427) before you walk in. For a job itself, say Musa's dua \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (Quran 28:24)."
  },
  {
    "question": "11. What is the dua for success in business?",
    "answer": "For business and provision, say the morning dua: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Ibn Majah 925). For debt and tight provision, say the dua taught to 'Ali: \"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak\" (Tirmidhi 3563). It asks for sufficiency in the halal, not for riches."
  },
  {
    "question": "12. What is the dua for success in life?",
    "answer": "The dua for success in life is \"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar\" (Quran 2:201) — good in this world and good in the Hereafter. And Sulayman's dua: \"Rabbi awzi'ni an ashkura ni'matakallati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa adkhilni bi rahmatika fi 'ibadikas-salihin\" (Quran 27:19) — gratitude, good deeds Allah approves of, and a place among the righteous."
  },
  {
    "question": "13. Does making dua guarantee exam success?",
    "answer": "No. Dua is powerful, but Islam teaches both effort and trust. The Prophet ﷺ said \"tie your camel, then trust in Allah\" (Tirmidhi 2517). Study hard, sleep properly, make sincere dua, and trust Allah with the result. A dua said the night before, with no revision behind it, is not tawakkul — it is wishful thinking."
  },
  {
    "question": "14. What is the dua for knowledge?",
    "answer": "The dua for knowledge is \"Rabbi zidni 'ilma\" — \"My Lord, increase me in knowledge.\" (Quran 20:114) It is the one thing the Quran tells the Prophet ﷺ to ask for more of. For knowledge that benefits, say \"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma\" (Tirmidhi 3599; Ibn Majah 251), and every morning after Fajr say \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Ibn Majah 925)."
  },
  {
    "question": "15. When is the best time to make dua for success?",
    "answer": "The best times are the last third of the night (tahajjud — Bukhari 1145), in sujood (Muslim 482), after Fajr, between the adhan and the iqamah (Abu Dawud 521), and on Friday in the last hour before Maghrib (Bukhari 935). But the duas on this page work at any time — before studying, the night before the exam, the morning of, at the door, during the paper, and after it."
  }
];

const toc = [
  {
    "id": "the-dua-before-an-exam",
    "label": "The Dua Before an Exam"
  },
  {
    "id": "the-dua-for-knowledge",
    "label": "The Dua for Knowledge"
  },
  {
    "id": "the-dua-before-studying",
    "label": "The Dua Before Studying"
  },
  {
    "id": "the-dua-for-ease",
    "label": "The Dua for Ease"
  },
  {
    "id": "the-dua-for-memory-and-when-you-forget-an-answer",
    "label": "The Dua for Memory — and When You Forget an Answer"
  },
  {
    "id": "the-dua-for-results-after-the-exam",
    "label": "The Dua for Results — After the Exam"
  },
  {
    "id": "the-dua-for-an-interview-or-a-job",
    "label": "The Dua for an Interview or a Job"
  },
  {
    "id": "the-dua-for-business-and-provision",
    "label": "The Dua for Business and Provision"
  },
  {
    "id": "sulaymans-dua-for-success",
    "label": "Sulayman's Dua for Success"
  },
  {
    "id": "when-to-make-dua-for-success",
    "label": "When to Make Dua for Success"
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
    "id": "a-7-day-plan-for-exam-week",
    "label": "A 7-Day Plan for Exam Week"
  },
  {
    "id": "common-mistakes-about-exam-duas",
    "label": "Common Mistakes About Exam Duas"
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

export default function DuaForSuccessPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Success" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Success: The Complete Guide to Duas for Exams, Studying & Results"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The best dua for exams is the dua of Musa: "}<strong>{"\"Rabbish-rah li sadri, wa yassir li amri\""}</strong>{" — \"My Lord, expand my chest for me, and ease my task for me.\" (Quran 20:25-26) It is the one students have said for centuries before walking into an exam hall, and it is the dua most students mean when they look for a dua for exam success — because it asks for exactly what an exam needs: a calm chest, an eased task, and a tongue that finds its words. This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, and the other duas for studying, memory, results, interviews, jobs and business — plus what to say on the morning of the exam, what to say when you forget an answer, and an honest word about which popular exam duas are actually from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" and which are not."}</p>
        <p className="leading-[1.7]"><em>{"One thing to be clear about first: no dua guarantees a result. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah.\" (Tirmidhi 2517) Dua is half the answer; the other half is the studying. This page gives you both."}</em></p>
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
      <section id="the-dua-before-an-exam" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua Before an Exam"}</h2>
        <ArabicBlock text={"رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي"} />
        <TransliterationBlock text={"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli."} />
        <p>{"\"My Lord, expand my chest for me, and ease my task for me, and untie the knot from my tongue, that they may understand my speech.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 20:25-28 — the dua of Musa (peace be upon him), made before he went to face Pharaoh."}</p>
        <p>{"Musa was about to do the hardest thing of his life: stand in front of the most powerful ruler on earth and speak. He did not ask for Pharaoh to disappear. He asked for four things: an expanded chest (calm, not a tight chest), an eased task, a tongue without knots, and listeners who understand. That is exactly what an exam asks for. The chest is where the nerves live — "}<em>{"sharrah as-sadr"}</em>{", \"expand my chest\", is the opposite of the tight chest of anxiety. The task is the paper in front of you. The knot in the tongue is the answer you know but cannot find the words for. And \"that they may understand my speech\" is the examiner reading your answer and seeing what you meant. Say it before you walk in, and say it again when you sit down and open the paper."}</p>
        <h3 className="font-display text-2xl">{"The Dua Before an Exam — Word by Word"}</h3>
        <ScrollTable label={"The Dua Before an Exam"} minClass="min-w-[40rem]">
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
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اشْرَحْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لِي"}</span></td>
              <td className={td}>{"ishrah li"}</td>
              <td className={td}>{"expand for me"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"صَدْرِي"}</span></td>
              <td className={td}>{"sadri"}</td>
              <td className={td}>{"my chest"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَيَسِّرْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لِي"}</span></td>
              <td className={td}>{"wa yassir li"}</td>
              <td className={td}>{"and ease for me"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَمْرِي"}</span></td>
              <td className={td}>{"amri"}</td>
              <td className={td}>{"my task"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَاحْلُلْ"}</span></td>
              <td className={td}>{"wahlul"}</td>
              <td className={td}>{"and untie"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"عُقْدَةً"}</span></td>
              <td className={td}>{"'uqdatan"}</td>
              <td className={td}>{"the knot"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لِسَانِي"}</span></td>
              <td className={td}>{"min lisani"}</td>
              <td className={td}>{"from my tongue"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"يَفْقَهُوا"}</span></td>
              <td className={td}>{"yafqahu"}</td>
              <td className={td}>{"that they may understand"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"قَوْلِي"}</span></td>
              <td className={td}>{"qawli"}</td>
              <td className={td}>{"my speech"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-knowledge" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Knowledge"}</h2>
        <p>{"The Quran tells the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" to ask for more of only one thing:"}</p>
        <ArabicBlock text={"رَبِّ زِدْنِي عِلْمًا"} />
        <TransliterationBlock text={"Rabbi zidni 'ilma."} />
        <p>{"\"My Lord, increase me in knowledge.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 20:114."}</p>
        <p>{"It is the shortest dua on this page — four words — and it is the one to say every time you sit down to study. Knowledge is the one thing the Quran tells the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" to ask for more of, which tells you something about how Islam sees learning: it is not a chore before the exam, it is the thing worth asking for. Say it when you open the book, and say it again when you get stuck on a problem."}</p>
        <p>{"Every morning of exam season, add the dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said after Fajr:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا"} />
        <TransliterationBlock text={"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala."} />
        <p>{"\"O Allah, I ask You for knowledge that benefits, provision that is pure, and deeds that are accepted.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Ibn Majah 925 — sahih per al-Albani. Umm Salamah (may Allah be pleased with her) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said this after the Fajr prayer."}</p>
        <p>{"Notice the first word: "}<em>{"nafi'an"}</em>{" — knowledge that "}<em>{"benefits"}</em>{". Not knowledge that impresses, not knowledge that gets marks and is forgotten the next week, but knowledge that stays with you and does you good. That is the difference between studying for the exam and studying for real."}</p>
      </section>
      <section id="the-dua-before-studying" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua Before Studying"}</h2>
        <p>{"Before you open the book, there is a dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" himself used to say:"}</p>
        <ArabicBlock text={"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا"} />
        <TransliterationBlock text={"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma."} />
        <p>{"\"O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3599 and Sunan Ibn Majah 251, narrated by Abu Hurayrah. At-Tirmidhi called it hasan gharib; al-Albani graded it sahih (Silsilah as-Sahihah 3151)."}</p>
        <p>{"The full hadith adds two more lines: \"All praise is due to Allah in every condition, and I seek refuge in Allah from the condition of the people of the Fire.\" The dua makes three requests in one breath: let what I already know actually help me, teach me what will help me next, and give me more. It is the honest dua of a student — not \"make me pass\", but \"make what I learn stay with me and do me good\"."}</p>
      </section>
      <section id="the-dua-for-ease" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Ease"}</h2>
        <p>{"When the paper is harder than you expected, or the subject will not go into your head, say:"}</p>
        <ArabicBlock text={"اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا"} />
        <TransliterationBlock text={"Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla."} />
        <p>{"\"O Allah, there is no ease except what You have made easy, and You make the difficult easy if You wish.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih Ibn Hibban 2427 (also numbered 974 in some editions); Hisnul Muslim 139. Narrated by Anas ibn Malik. Graded sahih by Ibn Hajar and by al-Albani (Silsilah as-Sahihah 2886)."}</p>
        <p>{"Two things about this dua that most exam pages get wrong. First, it does not mention learning, memory or exams at all. It is often translated as \"make learning easy for me\" — that is not what the Arabic says. It says something harder and more useful: there is no such thing as ease except what Allah makes easy. Ease is not a property of the task; it is something granted. A person who understands that is saying something quite different from a person who thinks it is a study aid. Second, it is for any difficult task — an exam, an interview, a hard conversation — not only exams. Say it when a question defeats you, when the paper is harder than you practised for, or before you walk into the hall."}</p>
        <h3 className="font-display text-2xl">{"The Dua for Ease — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Ease"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span></td>
              <td className={td}>{"Allahumma"}</td>
              <td className={td}>{"O Allah"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَهْلَ"}</span></td>
              <td className={td}>{"la sahla"}</td>
              <td className={td}>{"there is no ease"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِلَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مَا"}</span></td>
              <td className={td}>{"illa ma"}</td>
              <td className={td}>{"except what"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"جَعَلْتَهُ"}</span></td>
              <td className={td}>{"ja'altahu"}</td>
              <td className={td}>{"You have made it"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سَهْلًا"}</span></td>
              <td className={td}>{"sahla"}</td>
              <td className={td}>{"easy"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَأَنْتَ"}</span></td>
              <td className={td}>{"wa anta"}</td>
              <td className={td}>{"and You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"تَجْعَلُ"}</span></td>
              <td className={td}>{"taj'alu"}</td>
              <td className={td}>{"make"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْحَزْنَ"}</span></td>
              <td className={td}>{"al-hazna"}</td>
              <td className={td}>{"the difficult"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِذَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"شِئْتَ"}</span></td>
              <td className={td}>{"idha shi'ta"}</td>
              <td className={td}>{"if You wish"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سَهْلًا"}</span></td>
              <td className={td}>{"sahla"}</td>
              <td className={td}>{"easy"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-memory-and-when-you-forget-an-answer" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Memory — and When You Forget an Answer"}</h2>
        <p>{"There is no hadith that gives a special dua for memory with a sound chain. That is worth saying plainly, because exam pages are full of them. What the Quran and Sunnah do give you is this:"}</p>
        <ArabicBlock text={"سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا، إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ"} />
        <TransliterationBlock text={"Subhanaka la 'ilma lana illa ma 'allamtana, innaka antal-'Alimul-Hakim."} />
        <p>{"\"Glory be to You; we have no knowledge except what You have taught us. Indeed, You are the All-Knowing, the Wise.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 2:32 — the words of the angels when Allah taught Adam the names of things."}</p>
        <p>{"And when you forget an answer in the middle of the paper, the Quran gives you the words for that exact moment:"}</p>
        <ArabicBlock text={"رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا"} />
        <TransliterationBlock text={"Rabbana la tu'akhidhna in nasina aw akhta'na."} />
        <p>{"\"Our Lord, do not hold us to account if we forget or make a mistake.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 2:286."}</p>
        <p>{"The Quran also says: \"And remember your Lord when you forget.\" (Quran 18:24) So the practice is simple: when the answer will not come, stop forcing it, say the words above, take a breath, and move to the next question. The answer often comes back when you stop gripping it."}</p>
        <h3 className="font-display text-2xl">{"The Popular \"Memory Dua\" — An Honest Note"}</h3>
        <p>{"The dua you will see on almost every exam page is this one:"}</p>
        <p><em>{"\"Allahumma inni as'aluka fahman-nabiyyin, wa hifzal-mursalin wal-mala'ikatil-muqarrabin\""}</em>{" — \"O Allah, I ask You for the understanding of the Prophets, the memory of the Messengers and the angels who are nearest to You.\""}</p>
        <p>{"It is a beautiful dua, and there is nothing wrong with the words. But it is "}<strong>{"not a hadith"}</strong>{". HadithAnswers was asked about it directly and said it seems to be from someone's experience, not a hadith. No hadith book records the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" saying it. You may say it — asking Allah for understanding and memory is always fine — but do not attribute it to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{", and do not treat it as more powerful than the duas that are actually from him."}</p>
        <p>{"The same honesty applies to a longer dua that circulates for memorising the Quran — the one in which the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" is said to have taught 'Ali a Friday-night prayer for memorising what he learned. It is in Jami at-Tirmidhi 3570, and "}<strong>{"al-Albani graded it fabricated (mawdu')"}</strong>{". Bashar 'Awwad rated it hasan, but the major graders reject it. Do not treat its promises as the Prophet's words."}</p>
      </section>
      <section id="the-dua-for-results-after-the-exam" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Results — After the Exam"}</h2>
        <p>{"Once the paper is over, the result is no longer in your hands. Say:"}</p>
        <ArabicBlock text={"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ"} />
        <TransliterationBlock text={"Hasbunallahu wa ni'mal-wakil."} />
        <p>{"\"Allah is sufficient for us, and He is the best Disposer of affairs.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 3:173."}</p>
        <p>{"And the most comprehensive dua for success in this life and the next:"}</p>
        <ArabicBlock text={"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"} />
        <TransliterationBlock text={"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar."} />
        <p>{"\"Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 2:201."}</p>
        <p>{"This is the dua to make the night before results come out. It does not ask for a grade. It asks for "}<em>{"hasanah"}</em>{" — good — in this world and the next, and protection from the Fire. That is the frame that keeps a result in its place: a good result is a good of this world, and it is worth asking for, but it is not the whole of success."}</p>
      </section>
      <section id="the-dua-for-an-interview-or-a-job" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for an Interview or a Job"}</h2>
        <p>{"An interview is an exam with a person on the other side of the desk, and the same dua fits it: "}<em>{"Rabbish-rah li sadri, wa yassir li amri"}</em>{" — \"expand my chest, ease my task, untie the knot from my tongue, that they may understand my speech.\" (Quran 20:25-28) It was made before facing Pharaoh; it works before facing an interview panel."}</p>
        <p>{"For a job itself — when you need work, and you need it soon — Musa's dua after he helped the two women at the well:"}</p>
        <ArabicBlock text={"رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ"} />
        <TransliterationBlock text={"Rabbi inni lima anzalta ilayya min khayrin faqir."} />
        <p>{"\"My Lord, indeed I am, for whatever good You would send down to me, in need.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 28:24."}</p>
        <p>{"Musa had nothing — no home, no food, no job — and he said this. Within hours, one of the women came back and invited him to her father's house, and he found work, shelter and a wife. The dua does not name the job. It names the need: \"I am in need of whatever good You send down.\" Say it when you are applying, when you are waiting to hear back, and when you are starting a new job."}</p>
      </section>
      <section id="the-dua-for-business-and-provision" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Business and Provision"}</h2>
        <p>{"For business, work and provision, the morning dua above (Ibn Majah 925) already covers it: \"knowledge that benefits, provision that is pure, and deeds that are accepted.\" And for debt and tight provision, the dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught 'Ali:"}</p>
        <ArabicBlock text={"اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ"} />
        <TransliterationBlock text={"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak."} />
        <p>{"\"O Allah, suffice me with what You have made lawful instead of what You have made unlawful, and enrich me by Your favour, independent of anyone besides You.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3563 — hasan per al-Albani."}</p>
        <p>{"It is a dua for sufficiency, not for riches: enough of the halal, so you do not need the haram, and enough of Allah's favour, so you do not need anyone else. That is the definition of success in business that the Sunnah gives you."}</p>
      </section>
      <section id="sulaymans-dua-for-success" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Sulayman's Dua for Success"}</h2>
        <p>{"When Sulayman (peace be upon him) was given a kingdom no one else would ever have, his first words were not a request for more. They were gratitude:"}</p>
        <ArabicBlock text={"رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ"} />
        <TransliterationBlock text={"Rabbi awzi'ni an ashkura ni'matakallati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa adkhilni bi rahmatika fi 'ibadikas-salihin."} />
        <p>{"\"My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents, and to do righteousness of which You approve, and admit me by Your mercy among Your righteous servants.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 27:19."}</p>
        <p>{"It is the dua for success in life as a whole, not for one exam or one deal: gratitude for what you have, good deeds that Allah approves of, and a place among the righteous. Say it when things go well — that is when it is hardest to remember."}</p>
      </section>
      <section id="when-to-make-dua-for-success" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When to Make Dua for Success"}</h2>
        <p>{"The duas above work at any time, but some times are better than others:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"In the last third of the night (tahajjud)."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said Allah descends to the lowest heaven in the last third of the night and says: \"Who is calling upon Me, that I may answer him?\" (Sahih al-Bukhari 1145; Sahih Muslim 758) If there is one night to stay up for, it is the night before the exam — not to cram, but to pray two rak'ahs and ask."}</li>
          <li><strong>{"In sujood."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The closest a servant is to his Lord is when he is prostrating, so make much dua in it.\" (Sahih Muslim 482)"}</li>
          <li><strong>{"After Fajr."}</strong>{" The morning dua (Ibn Majah 925) belongs here, and the morning is when the mind is freshest for revision."}</li>
          <li><strong>{"Between the adhan and the iqamah."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said dua made between the adhan and the iqamah is not rejected. (Sunan Abi Dawud 521; Jami at-Tirmidhi 212)"}</li>
          <li><strong>{"On Friday, in the last hour before Maghrib."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said there is an hour on Friday in which no Muslim stands and asks Allah for something but He gives it to him. (Sahih al-Bukhari 935; Sahih Muslim 852)"}</li>
        </ul>
      </section>
      <section id="dua-and-effort-tie-your-camel" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua and Effort — Tie Your Camel"}</h2>
        <p>{"A man asked the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{": \"Should I tie my camel and trust in Allah, or leave it untied and trust in Allah?\" He said: \"Tie your camel, then trust in Allah.\" (Jami at-Tirmidhi 2517 — hasan)"}</p>
        <p>{"That is the whole of this page in one sentence. The dua does not replace the studying. The studying does not replace the dua. Revise properly, sleep properly, eat properly, and then make dua and trust Allah with the result. A student who prays for success and does not open the book is not trusting Allah — he is testing Him. And a student who studies all night and never asks Allah has left out the part that makes the studying blessed."}</p>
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
              <td className={td}>{"Rabbish-rah li sadri, wa yassir li amri..."}</td>
              <td className={td}>{"Before an exam, an interview, any hard task"}</td>
              <td className={td}>{"Quran 20:25-28"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi zidni 'ilma"}</td>
              <td className={td}>{"When you sit down to study"}</td>
              <td className={td}>{"Quran 20:114"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma infa'ni bima 'allamtani..."}</td>
              <td className={td}>{"Before studying"}</td>
              <td className={td}>{"Tirmidhi 3599; Ibn Majah 251"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma la sahla illa ma ja'altahu sahla..."}</td>
              <td className={td}>{"When a question or a subject feels too hard"}</td>
              <td className={td}>{"Ibn Hibban 2427"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma inni as'aluka 'ilman nafi'an..."}</td>
              <td className={td}>{"Every morning, after Fajr"}</td>
              <td className={td}>{"Ibn Majah 925"}</td>
            </tr>
            <tr>
              <td className={td}>{"Subhanaka la 'ilma lana illa ma 'allamtana..."}</td>
              <td className={td}>{"For memory, before and after studying"}</td>
              <td className={td}>{"Quran 2:32"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbana la tu'akhidhna in nasina aw akhta'na"}</td>
              <td className={td}>{"When you forget an answer"}</td>
              <td className={td}>{"Quran 2:286"}</td>
            </tr>
            <tr>
              <td className={td}>{"Hasbunallahu wa ni'mal-wakil"}</td>
              <td className={td}>{"After the exam, while waiting for results"}</td>
              <td className={td}>{"Quran 3:173"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbana atina fid-dunya hasanatan..."}</td>
              <td className={td}>{"For success in this life and the next"}</td>
              <td className={td}>{"Quran 2:201"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi inni lima anzalta ilayya min khayrin faqir"}</td>
              <td className={td}>{"When you need a job"}</td>
              <td className={td}>{"Quran 28:24"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahummak-fini bi halalika 'an haramika..."}</td>
              <td className={td}>{"For business, debt and provision"}</td>
              <td className={td}>{"Tirmidhi 3563"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi awzi'ni an ashkura ni'matak..."}</td>
              <td className={td}>{"Sulayman's dua — for success in life"}</td>
              <td className={td}>{"Quran 27:19"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="a-7-day-plan-for-exam-week" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"A 7-Day Plan for Exam Week"}</h2>
        <p>{"One dua a day, built slowly, so it stays. Do not try to memorise everything at once."}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Day 1 — The exam dua."}</strong>{" Memorise \"Rabbish-rah li sadri, wa yassir li amri\" (Quran 20:25-26). Say it before every study session this week."}</li>
          <li><strong>{"Day 2 — The knowledge dua."}</strong>{" Add \"Rabbi zidni 'ilma\" (Quran 20:114) when you open the book, and the morning dua after Fajr (Ibn Majah 925)."}</li>
          <li><strong>{"Day 3 — The studying dua."}</strong>{" Memorise \"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma\" (Tirmidhi 3599). Say it before you start revising."}</li>
          <li><strong>{"Day 4 — The ease dua."}</strong>{" Memorise \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427). Say it when a topic will not go in."}</li>
          <li><strong>{"Day 5 — The memory duas."}</strong>{" Learn \"Subhanaka la 'ilma lana illa ma 'allamtana\" (Quran 2:32) and \"Rabbana la tu'akhidhna in nasina aw akhta'na\" (Quran 2:286) for the moment you forget."}</li>
          <li><strong>{"Day 6 — The night before."}</strong>{" Pray two rak'ahs in the last third of the night if you can, and make dua in sujood. Sleep properly — a rested mind remembers more than a tired one."}</li>
          <li><strong>{"Day 7 — Exam day."}</strong>{" After Fajr, say the morning dua. Before you walk in, say \"Rabbish-rah li sadri\". When you sit down, say \"Bismillah\" and \"Allahumma la sahla\". When you forget an answer, say \"Rabbana la tu'akhidhna in nasina aw akhta'na\", breathe, and move on. When you finish, say \"Hasbunallahu wa ni'mal-wakil\" and leave the result to Allah."}</li>
        </ul>
      </section>
      <section id="common-mistakes-about-exam-duas" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes About Exam Duas"}</h2>
        <p><strong>{"1. Treating the \"memory dua\" as a hadith."}</strong>{" \"Allahumma inni as'aluka fahman-nabiyyin, wa hifzal-mursalin\" is a beautiful dua, but it is not from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". HadithAnswers says it seems to be from someone's experience. Say it if you like it — but say it as your own words, not as his."}</p>
        <p><strong>{"2. The 'Ali memorisation dua."}</strong>{" The long Friday-night prayer for memorising the Quran (Tirmidhi 3570) was graded fabricated by al-Albani. Do not treat its promises as the Prophet's words, and do not build your exam preparation on it."}</p>
        <p><strong>{"3. \"Read it 7 times.\""}</strong>{" There is no fixed count for any exam dua in the Sunnah. The popular instruction to recite \"Subhanaka la 'ilma lana\" seven times before and after studying has no source, and the same goes for \"read this dua 7 times for exams\". Say the duas as much as you need to — morning and evening, before studying, when worry rises. If a post gives you a number, ask for the source. There is none."}</p>
        <p><strong>{"4. The mosque dua as an exam dua."}</strong>{" \"Allahumma iftah li abwaba rahmatika\" — \"O Allah, open the doors of Your mercy for me\" — is the dua for entering the mosque (Sahih Muslim 713). It appears on exam pages, including the biggest one, as a dua for exams. It is not one. Say it when you enter the mosque."}</p>
        <p><strong>{"5. \"Rabbi yassir wala tu'assir wa tammim bil khair.\""}</strong>{" \"O my Lord, make it easy, and do not make it difficult, and complete it with goodness.\" It is a fine supplication in your own words, and many people say it before exams. But it is not from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". The authentic dua for ease is \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427)."}</p>
        <p><strong>{"6. Dua instead of studying."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah\" (Tirmidhi 2517). A dua said the night before, with no revision behind it, is not tawakkul — it is wishful thinking. Study properly, then make dua."}</p>
        <p><strong>{"7. \"Dua for good luck.\""}</strong>{" Luck is not an Islamic concept. Success comes from Allah, through effort and dua — not from luck, and not from a lucky dua. If a page promises a \"lucky\" dua, it is selling you something the religion does not teach."}</p>
      </section>
      <section id="authenticity-grading-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity & Grading — What Is Sound and What Is Not"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Quran (certain):"}</strong>{" Rabbish-rah li sadri (20:25-28); Rabbi zidni 'ilma (20:114); Subhanaka la 'ilma lana (2:32); Rabbana la tu'akhidhna (2:286); Rabbana atina (2:201); Hasbunallahu (3:173); Rabbi inni lima anzalta (28:24); Rabbi awzi'ni (27:19); \"remember your Lord when you forget\" (18:24); \"with hardship comes ease\" (94:5-6)."}</li>
          <li><strong>{"Sahih (authentic):"}</strong>{" Allahumma la sahla (Sahih Ibn Hibban 2427; Hisnul Muslim 139 — sahih per Ibn Hajar and al-Albani); Allahumma inni as'aluka 'ilman nafi'an (Sunan Ibn Majah 925 — sahih per al-Albani); Allahumma infa'ni bima 'allamtani (Tirmidhi 3599 — sahih per al-Albani, Silsilah 3151); the hammi wal-hazan dua for exam nerves (Sahih al-Bukhari 6369); \"tie your camel\" (Tirmidhi 2517 — hasan); the tahajjud hadith (Bukhari 1145; Muslim 758); dua in sujood (Muslim 482); dua between adhan and iqamah (Abu Dawud 521; Tirmidhi 212)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" Allahummak-fini bi halalika (Tirmidhi 3563 — hasan per al-Albani); Allahumma infa'ni (Tirmidhi 3599 — hasan gharib per at-Tirmidhi himself)."}</li>
          <li><strong>{"Fabricated (mawdu'):"}</strong>{" the 'Ali memorisation dua and Friday-night prayer (Tirmidhi 3570 — fabricated per al-Albani; hasan per Bashar 'Awwad, but the major graders reject it)."}</li>
          <li><strong>{"No source:"}</strong>{" \"Allahumma inni as'aluka fahman-nabiyyin, wa hifzal-mursalin\" — from someone's experience, not a hadith (HadithAnswers); \"Rabbi yassir wala tu'assir wa tammim bil khair\" — a general supplication, not the Prophet's words; any fixed count (7 times, 313 times) for an exam dua."}</li>
          <li><strong>{"Misapplied:"}</strong>{" \"Allahumma iftah li abwaba rahmatika\" is the mosque-entering dua (Muslim 713), not an exam dua."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the best dua for exams?"}</h3>
        <p>{"The best dua for exams is the dua of Musa: \"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli\" — \"My Lord, expand my chest for me, and ease my task for me, and untie the knot from my tongue, that they may understand my speech.\" (Quran 20:25-28) It asks for a calm chest, an eased task and clear speech — exactly what an exam needs. Add \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427) when a question feels too hard."}</p>
        <h3 className="font-display text-2xl">{"2. What should I say before an exam?"}</h3>
        <p>{"Before an exam, say \"Rabbish-rah li sadri, wa yassir li amri\" (Quran 20:25-28), then \"Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idha shi'ta sahla\" (Ibn Hibban 2427). Say \"Bismillah\" as you open the paper. If nerves take over, say the hammi wal-hazan dua — \"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) — which is the Prophet's dua for worry. (See our "}<TextLink href="/duas/dua-for-anxiety">{"dua for anxiety"}</TextLink>{" page for the full guide.)"}</p>
        <h3 className="font-display text-2xl">{"3. What dua should I read before studying?"}</h3>
        <p>{"Before studying, say \"Rabbi zidni 'ilma\" — \"My Lord, increase me in knowledge\" (Quran 20:114) — and then \"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma\" — \"O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.\" (Tirmidhi 3599; Ibn Majah 251) Start with Bismillah, and study with the intention that the knowledge benefits you and others."}</p>
        <h3 className="font-display text-2xl">{"4. Is there a dua for memory?"}</h3>
        <p>{"There is no hadith that gives a special dua for memory with a sound chain. The Quran gives you \"Subhanaka la 'ilma lana illa ma 'allamtana, innaka antal-'Alimul-Hakim\" (Quran 2:32) — \"Glory be to You; we have no knowledge except what You have taught us\" — and \"Rabbi zidni 'ilma\" (Quran 20:114). The popular \"Allahumma inni as'aluka fahman-nabiyyin\" is not a hadith; you may say it, but do not attribute it to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". And the long 'Ali memorisation dua (Tirmidhi 3570) was graded fabricated by al-Albani."}</p>
        <h3 className="font-display text-2xl">{"5. How many times should I read a dua for exams?"}</h3>
        <p>{"There is no fixed number in the Sunnah. No hadith says to read an exam dua 3 times, 7 times or any other count. Say the duas as much as you need to — before studying, in the morning, before the exam, when worry rises. Sincerity matters more than the count. If a post tells you \"read it 7 times for exams\", ask for the source — there is none."}</p>
        <h3 className="font-display text-2xl">{"6. What dua should I say when I forget an answer in the exam?"}</h3>
        <p>{"Say \"Rabbana la tu'akhidhna in nasina aw akhta'na\" — \"Our Lord, do not hold us to account if we forget or make a mistake.\" (Quran 2:286) The Quran also says \"remember your Lord when you forget\" (Quran 18:24). Stop forcing it, take a breath, move to the next question — the answer often comes back when you stop gripping it."}</p>
        <h3 className="font-display text-2xl">{"7. What is the dua for passing an exam?"}</h3>
        <p>{"There is no single \"passing\" dua, and no dua guarantees a pass. The duas to say are the ones on this page: \"Rabbish-rah li sadri\" before the exam (Quran 20:25-28), \"Allahumma la sahla\" during it (Ibn Hibban 2427), and \"Hasbunallahu wa ni'mal-wakil\" after it (Quran 3:173). And study properly — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah\" (Tirmidhi 2517)."}</p>
        <h3 className="font-display text-2xl">{"8. What dua should I say for good results?"}</h3>
        <p>{"After the exam, say \"Hasbunallahu wa ni'mal-wakil\" (Quran 3:173) and \"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar\" (Quran 2:201) — \"Our Lord, give us good in this world and good in the Hereafter.\" It asks for good, not for a grade, which keeps the result in its place."}</p>
        <h3 className="font-display text-2xl">{"9. Can I make dua in English for exams?"}</h3>
        <p>{"Yes. You can make dua in any language, because Allah understands every language and knows what is in your heart. The best approach is to say the Arabic duas above, then make your own dua in your own words — for the subject you are weak in, for the interview you are nervous about, for the result you are waiting for. Sincerity matters more than language."}</p>
        <h3 className="font-display text-2xl">{"10. What is the dua for success in an interview?"}</h3>
        <p>{"For an interview, say the dua of Musa: \"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli\" (Quran 20:25-28) — it asks for a calm chest, an eased task and a tongue without knots, which is exactly what an interview needs. Add \"Allahumma la sahla illa ma ja'altahu sahla\" (Ibn Hibban 2427) before you walk in. For a job itself, say Musa's dua \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (Quran 28:24)."}</p>
        <h3 className="font-display text-2xl">{"11. What is the dua for success in business?"}</h3>
        <p>{"For business and provision, say the morning dua: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Ibn Majah 925). For debt and tight provision, say the dua taught to 'Ali: \"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak\" (Tirmidhi 3563). It asks for sufficiency in the halal, not for riches."}</p>
        <h3 className="font-display text-2xl">{"12. What is the dua for success in life?"}</h3>
        <p>{"The dua for success in life is \"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar\" (Quran 2:201) — good in this world and good in the Hereafter. And Sulayman's dua: \"Rabbi awzi'ni an ashkura ni'matakallati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa adkhilni bi rahmatika fi 'ibadikas-salihin\" (Quran 27:19) — gratitude, good deeds Allah approves of, and a place among the righteous."}</p>
        <h3 className="font-display text-2xl">{"13. Does making dua guarantee exam success?"}</h3>
        <p>{"No. Dua is powerful, but Islam teaches both effort and trust. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah\" (Tirmidhi 2517). Study hard, sleep properly, make sincere dua, and trust Allah with the result. A dua said the night before, with no revision behind it, is not tawakkul — it is wishful thinking."}</p>
        <h3 className="font-display text-2xl">{"14. What is the dua for knowledge?"}</h3>
        <p>{"The dua for knowledge is \"Rabbi zidni 'ilma\" — \"My Lord, increase me in knowledge.\" (Quran 20:114) It is the one thing the Quran tells the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" to ask for more of. For knowledge that benefits, say \"Allahumma infa'ni bima 'allamtani, wa 'allimni ma yanfa'uni, wa zidni 'ilma\" (Tirmidhi 3599; Ibn Majah 251), and every morning after Fajr say \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Ibn Majah 925)."}</p>
        <h3 className="font-display text-2xl">{"15. When is the best time to make dua for success?"}</h3>
        <p>{"The best times are the last third of the night (tahajjud — Bukhari 1145), in sujood (Muslim 482), after Fajr, between the adhan and the iqamah (Abu Dawud 521), and on Friday in the last hour before Maghrib (Bukhari 935). But the duas on this page work at any time — before studying, the night before the exam, the morning of, at the door, during the paper, and after it."}</p>
        <p>{"Start with one dua: \"Rabbish-rah li sadri, wa yassir li amri.\" Say it before your next study session, and say it again before your next exam. Then add the others, one at a time, until the set is yours. And remember the camel: study properly, sleep properly, make dua — and leave the result to Allah. "}<TextLink href="/duas">{"← All Duas"}</TextLink></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
