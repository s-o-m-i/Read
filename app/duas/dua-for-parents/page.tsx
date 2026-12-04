import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Parents: Arabic, Transliteration & Meaning";
const description = "Dua for parents in Arabic, transliteration and English translation — Rabbir hamhuma, duas for deceased parents, health, and visiting the grave.";
const canonical = `${SITE_URL}/duas/dua-for-parents`;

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
    "question": "1. What is the dua for parents?",
    "answer": "The dua for parents is \"Rabbir hamhuma kama rabbayani saghira\" — \"My Lord, have mercy upon them both, as they brought me up when I was small.\" (Quran 17:24) It is the one Allah Himself teaches, and it covers both your mother and your father, living or dead. Say it after every prayer."
  },
  {
    "question": "2. What is the dua for deceased parents?",
    "answer": "Say \"Rabbir hamhuma kama rabbayani saghira\" (Quran 17:24) for mercy, \"Rabbanaghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab\" (Quran 14:41) for forgiveness, and the funeral dua — \"Allahumma ighfir lahu warhamhu...\" (Sahih Muslim 963). Your dua still reaches them after death: the Prophet ﷺ said a righteous child's prayer is one of the three deeds that continue after a person dies (Sahih Muslim 1631)."
  },
  {
    "question": "3. What does \"Rabbir hamhuma kama rabbayani sagheera\" mean?",
    "answer": "It means \"My Lord, have mercy upon them both, as they brought me up when I was small.\" Rabbi is \"my Lord\", irhamhuma is \"have mercy on them both\", kama is \"as\", rabbayani is \"they raised me\", and saghira is \"when I was small\". It is the last part of Quran 17:24, and the full verse adds: \"And lower to them the wing of humility out of mercy, and say...\" — the humility comes first, then the dua."
  },
  {
    "question": "4. What dua should I read for my parents' health?",
    "answer": "Say the Prophet's ﷺ dua for healing: \"Allahumma Rabban-nas, adhhibil-ba's, ishfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" — \"O Allah, Lord of mankind, remove the harm and heal, for You are the Healer.\" (Sahih al-Bukhari 5743; Sahih Muslim 2191) And say seven times: \"As'alullahal-'Azim Rabbal-'Arshil-'Azim an yashfiyak\" — \"I ask Allah the Great, Lord of the Great Throne, to heal you.\" (Jami at-Tirmidhi 2083) Then take them to the doctor — dua and treatment go together."
  },
  {
    "question": "5. What is the dua for mother?",
    "answer": "The same duas as for both parents — Rabbir hamhuma covers your mother, and so do the duas of Ibrahim (14:41) and Nuh (71:28). Your mother has a special status: the Prophet ﷺ named her three times when asked who most deserves good company — \"Your mother, your mother, your mother, then your father.\" (Sahih al-Bukhari 5971; Sahih Muslim 2548) And he said: \"Stay with her, for Paradise is beneath her feet.\" (Sunan an-Nasa'i 3104)"
  },
  {
    "question": "6. What is the dua for father?",
    "answer": "The same duas — Rabbir hamhuma, Ibrahim's dua and Nuh's dua all include your father. His own status is stated plainly: \"The father is the middle gate of Paradise. So if you wish, lose that gate, or keep it.\" (Jami at-Tirmidhi 1900) And his dua for you is answered — ask him to make dua for you while he is alive. (Jami at-Tirmidhi 1905)"
  },
  {
    "question": "7. Can I make dua for my dead parents?",
    "answer": "Yes — and it is one of the best things you can do for them. The Prophet ﷺ said that when a person dies, his deeds end except for three: ongoing charity, beneficial knowledge, and a righteous child who prays for him. (Sahih Muslim 1631) Your dua raises their rank in Paradise: a man will be raised in status and told it is \"by virtue of your son asking forgiveness for you.\" (Sunan Ibn Majah 3664)"
  },
  {
    "question": "8. What can I do for my parents after they die?",
    "answer": "Five things: pray for them, seek forgiveness for them, carry out their final instructions, maintain the ties of kinship that exist only through them, and honour their friends. (Sunan Abi Dawud 5142 — scholars differ on its grading: da'if per al-Albani, hasan per Ibn al-'Arabi, sahih per Ibn Baz; each deed is supported by other evidence.) Add charity on their behalf, as Sa'd did with a well for his mother. (Sahih al-Bukhari 1388)"
  },
  {
    "question": "9. What is the dua for visiting parents' grave?",
    "answer": "Greet the people of the graves: \"As-salamu 'alaykum ahlad-diyar minal-mu'minina wal-muslimin, wa inna in sha' Allahu bikum lahiqun, as'alullaha lana wa lakumul-'afiyah\" — \"Peace be upon you, O people of these abodes... We will, if Allah wills, join you. I ask Allah for well-being for us and for you.\" (Sahih Muslim 975) Then make dua for them — Rabbir hamhuma and the funeral dua — asking Allah to forgive them and admit them to Paradise. Do not ask the dead for anything; dua is made to Allah alone."
  },
  {
    "question": "10. What does the Quran say about parents?",
    "answer": "The Quran places kindness to parents immediately after the command to worship Allah alone: \"And your Lord has decreed that you worship none but Him, and to parents, good treatment.\" (Quran 17:23) It forbids even a sigh of irritation (\"uff\") to them, commands noble speech and humility, and then teaches the dua Rabbir hamhuma (17:24). The same pairing appears in 4:36, 29:8, 31:14–15 and 46:15."
  },
  {
    "question": "11. Is \"Paradise lies under the feet of mothers\" a hadith?",
    "answer": "Not with those exact words. The sentence \"Paradise lies at the feet of mothers\" (al-jannatu tahta aqdam al-ummahat) has a weak chain and is not established as the Prophet's ﷺ words. The authentic version is: a man came asking to go out to fight, and the Prophet ﷺ told him, \"Stay with her, for Paradise is beneath her feet.\" (Sunan an-Nasa'i 3104 — hasan sahih) The meaning is true; quote the authentic wording."
  },
  {
    "question": "12. How many times should I say Rabbir hamhuma?",
    "answer": "The Quran gives no fixed number, and no hadith fixes one either. The established practice is to say it after every prayer — five times a day — which is how it becomes a habit rather than an occasional thought. Say it once after each prayer, slowly, thinking of them. More is better; the point is regularity, not a count."
  },
  {
    "question": "13. Can I make dua for non-Muslim parents?",
    "answer": "For their guidance, health and well-being in this world — yes, and you must still treat them with kindness: \"accompany them in this world with appropriate kindness.\" (Quran 31:15) For forgiveness after their death, no: \"It is not for the Prophet and those who believe to ask forgiveness for the polytheists, even if they are relatives, after it has become clear to them that they are companions of Hellfire.\" (Quran 9:113) Ibrahim (peace be upon him) sought forgiveness for his father only because of a promise he had made, and stopped when it became clear. (Quran 9:114)"
  },
  {
    "question": "14. What is the best dua for parents in the Quran?",
    "answer": "The best-known is Rabbir hamhuma (Quran 17:24) — the one Allah commands directly. The most comprehensive for forgiveness is Ibrahim's dua (Quran 14:41), which covers you, your parents and the believers on the Day of Reckoning. Together with Nuh's dua (71:28), the dua at forty (46:15) and Sulayman's dua (27:19), they are the five Quranic duas for parents — all five are given in full on this page."
  },
  {
    "question": "15. Does the dua of parents get answered?",
    "answer": "Yes. The Prophet ﷺ said: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — hasan) So ask your parents to make dua for you while they are alive — and know that your dua for them is answered too, in the way Allah knows is best for them."
  }
];

const toc = [
  {
    "id": "the-dua-for-parents-full-text",
    "label": "The Dua for Parents (Full Text)"
  },
  {
    "id": "dua-for-parents-word-by-word",
    "label": "Dua for Parents — Word by Word"
  },
  {
    "id": "the-5-duas-for-parents-in-the-quran",
    "label": "The 5 Duas for Parents in the Quran"
  },
  {
    "id": "dua-for-deceased-parents",
    "label": "Dua for Deceased Parents"
  },
  {
    "id": "dua-for-parents-health",
    "label": "Dua for Parents' Health"
  },
  {
    "id": "dua-for-mother",
    "label": "Dua for Mother"
  },
  {
    "id": "dua-for-father",
    "label": "Dua for Father"
  },
  {
    "id": "dua-for-visiting-parents-grave",
    "label": "Dua for Visiting Parents' Grave"
  },
  {
    "id": "what-the-quran-says-about-parents",
    "label": "What the Quran Says About Parents"
  },
  {
    "id": "common-mistakes-when-making-dua-for-parents",
    "label": "Common Mistakes When Making Dua for Parents"
  },
  {
    "id": "authenticity-and-grading-what-is-certain-what-is-disputed",
    "label": "Authenticity and Grading — What Is Certain, What Is Disputed"
  },
  {
    "id": "7-day-plan-make-dua-for-your-parents-a-habit",
    "label": "7-Day Plan: Make Dua for Your Parents a Habit"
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

function ScrollTable({ label, minClass, children }: { label: string; minClass: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label={label}>
      <table className={`w-full border-collapse text-left text-sm ${minClass}`}>{children}</table>
    </div>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

export default function DuaForParentsPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Parents" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Parents: The Complete Guide to Praying for Your Mother and Father"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The dua for parents is "}<strong>{"Rabbir hamhuma kama rabbayani saghira"}</strong>{" — \"My Lord, have mercy upon them both, as they brought me up when I was small.\" Allah Himself teaches it in the Quran (Surah al-Isra 17:24), right after commanding kindness to parents. It is the one dua every Muslim should know, and it works for parents who are alive and for parents who have died."}</p>
        <p>{"This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, the four other Quranic duas for parents, the duas for deceased parents, for parents' health, and for visiting their grave — plus what the Sunnah says about what still reaches them after they die."}</p>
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
      <section id="the-dua-for-parents-full-text" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Parents (Full Text)"}</h2>
        <ArabicBlock text={"رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"} />
        <TransliterationBlock text={"Rabbir hamhuma kama rabbayani saghira."} />
        <p>{"\"My Lord, have mercy upon them both, as they brought me up when I was small.\""}</p>
        <p><strong>{"Source:"}</strong>{" Surah al-Isra (17:24). The full verse says: \"And lower to them the wing of humility out of mercy, and say: My Lord, have mercy upon them both, as they brought me up when I was small.\""}</p>
        <p>{"The verse before it (17:23) is the command that frames the dua: \"And your Lord has decreed that you worship none but Him, and to parents, good treatment. Whether one or both of them reach old age with you, do not say to them even 'uff' — a sigh of irritation — and do not rebuke them, but speak to them a noble word.\""}</p>
        <p>{"The order matters. First the behaviour — humility, gentle words, no sigh of irritation — then the dua. The dua does not replace kindness to your parents; it follows it. And the reason the dua gives is their care for you when you could do nothing for yourself: you ask Allah to give them mercy "}<em>{"as"}</em>{" they once gave it to you. The Arabic pronoun "}<em>{"huma"}</em>{" is dual — \"the two of them\" — so one short line covers both your mother and your father, living or dead. The Quran gives it no fixed time or number, which is why the common practice is to say it after every prayer."}</p>
      </section>
      <section id="dua-for-parents-word-by-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Parents — Word by Word"}</h2>
        <ScrollTable label={"Dua for Parents — Word by Word"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَاخْفِضْ"}</span></td>
              <td className={td}>{"Wakhfid"}</td>
              <td className={td}>{"And lower"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَهُمَا"}</span></td>
              <td className={td}>{"lahuma"}</td>
              <td className={td}>{"to them both"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"جَنَاحَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الذُّلِّ"}</span></td>
              <td className={td}>{"janahadh-dhulli"}</td>
              <td className={td}>{"the wing of humility"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الرَّحْمَةِ"}</span></td>
              <td className={td}>{"minar-rahmati"}</td>
              <td className={td}>{"out of mercy"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَقُل"}</span></td>
              <td className={td}>{"wa qul"}</td>
              <td className={td}>{"and say"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"رَبِّ"}</span></td>
              <td className={td}>{"Rabbi"}</td>
              <td className={td}>{"My Lord"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"ارْحَمْهُمَا"}</span></td>
              <td className={td}>{"irhamhuma"}</td>
              <td className={td}>{"have mercy on them both"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"كَمَا"}</span></td>
              <td className={td}>{"kama"}</td>
              <td className={td}>{"as / just as"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"رَبَّيَانِي"}</span></td>
              <td className={td}>{"rabbayani"}</td>
              <td className={td}>{"they raised me / brought me up"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"صَغِيرًا"}</span></td>
              <td className={td}>{"saghira"}</td>
              <td className={td}>{"when I was small"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"\"Lower the wing of humility\" is a picture, not just a phrase: a bird lowers its wing over its young to shelter them. Allah asks you to do the same for your parents in their old age — to make yourself small and gentle before them — and then to say the dua. Humility first, words second. That is the whole teaching of 17:23–24 in one image."}</p>
      </section>
      <section id="the-5-duas-for-parents-in-the-quran" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The 5 Duas for Parents in the Quran"}</h2>
        <p>{"There is no dua from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" worded specifically for parents — the duas for parents are all in the Quran. Five of them name your parents directly. Learn the first one by heart; keep the other four for the moments they fit."}</p>
        <h3 className="font-display text-2xl">{"1. Mercy for both parents — Surah al-Isra 17:24"}</h3>
        <ArabicBlock text={"رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"} />
        <TransliterationBlock text={"Rabbir hamhuma kama rabbayani saghira."} />
        <p>{"\"My Lord, have mercy upon them both, as they brought me up when I was small.\""}</p>
        <p><strong>{"When:"}</strong>{" every day, after every prayer, for parents living or dead. This is the main dua for parents."}</p>
        <h3 className="font-display text-2xl">{"2. Forgiveness for you, your parents and the believers — Surah Ibrahim 14:41"}</h3>
        <ArabicBlock text={"رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ"} />
        <TransliterationBlock text={"Rabbanaghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab."} />
        <p>{"\"Our Lord, forgive me and my parents and the believers on the Day the account is established.\""}</p>
        <p><strong>{"When:"}</strong>{" when you ask forgiveness — after prayers, in sujood, in the last third of the night. Ibrahim (peace be upon him) said it at the end of a series of duas in Makkah, after settling his family by the Sacred House. It is the best dua for parents when you want forgiveness, not just mercy."}</p>
        <h3 className="font-display text-2xl">{"3. Forgiveness for your parents and your household — Surah Nuh 71:28"}</h3>
        <ArabicBlock text={"رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَلَا تَزِدِ الظَّالِمِينَ إِلَّا تَبَارًا"} />
        <TransliterationBlock text={"Rabbi ighfir li wa liwalidayya wa liman dakhala baytiya mu'minan wa lil-mu'minina wal-mu'minat, wa la tazidiz-zalimina illa tabara."} />
        <p>{"\"My Lord, forgive me and my parents, and whoever enters my house as a believer, and the believing men and the believing women. And do not increase the wrongdoers except in destruction.\""}</p>
        <p><strong>{"When:"}</strong>{" when you want the dua to cover everyone — your parents, your household, and the believers. Nuh (peace be upon him) said it after 950 years of calling his people, and still his heart opened to forgiveness for his parents first."}</p>
        <h3 className="font-display text-2xl">{"4. Gratitude at forty — Surah al-Ahqaf 46:15"}</h3>
        <ArabicBlock text={"رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ"} />
        <TransliterationBlock text={"Rabbi awzi'ni an ashkura ni'mataka allati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa aslih li fi dhurriyyati, inni tubtu ilayka wa inni minal-muslimin."} />
        <p>{"\"My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents, and to do righteousness that You approve of, and make righteous for me my offspring. Indeed, I have repented to You, and indeed, I am of the Muslims.\""}</p>
        <p><strong>{"When:"}</strong>{" the Quran places this dua at the age of forty, when a person reaches full strength — but its words fit any age. It connects three generations in one dua: the favours on you, the favours on your parents, and righteousness for your children. It is the dua for parents for someone who has become a parent themselves."}</p>
        <h3 className="font-display text-2xl">{"5. Gratitude like Sulayman — Surah an-Naml 27:19"}</h3>
        <ArabicBlock text={"رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ"} />
        <TransliterationBlock text={"Rabbi awzi'ni an ashkura ni'mataka allati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa adkhilni birahmatika fi 'ibadikas-salihin."} />
        <p>{"\"My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents, and to do righteousness that You approve of, and admit me by Your mercy into the ranks of Your righteous servants.\""}</p>
        <p><strong>{"When:"}</strong>{" Sulayman (peace be upon him) said it when he smiled at the ant's words and remembered how much Allah had given him — a kingdom, understanding, and parents who raised him to it. It is the dua for parents for moments of success: when you achieve something, remember who raised you to it, and ask Allah to count you among His righteous servants."}</p>
        <h3 className="font-display text-2xl">{"The 5 duas at a glance"}</h3>
        <ScrollTable label={"The 5 Duas for Parents in the Quran"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Dua"}</th>
              <th scope="col" className={th}>{"Reference"}</th>
              <th scope="col" className={th}>{"Asks for"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Rabbir hamhuma kama rabbayani saghira"}</td>
              <td className={td}>{"Quran 17:24"}</td>
              <td className={td}>{"Mercy for both parents"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbanaghfir li wa liwalidayya..."}</td>
              <td className={td}>{"Quran 14:41"}</td>
              <td className={td}>{"Forgiveness for you, your parents and the believers"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi ighfir li wa liwalidayya..."}</td>
              <td className={td}>{"Quran 71:28"}</td>
              <td className={td}>{"Forgiveness for you, your parents, your household and the believers"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi awzi'ni an ashkura... (46:15)"}</td>
              <td className={td}>{"Quran 46:15"}</td>
              <td className={td}>{"Gratitude, righteous deeds, righteous children"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi awzi'ni an ashkura... (27:19)"}</td>
              <td className={td}>{"Quran 27:19"}</td>
              <td className={td}>{"Gratitude, righteous deeds, entry among the righteous"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="dua-for-deceased-parents" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Deceased Parents"}</h2>
        <p>{"Dua for parents does not stop when they die — it becomes more important. Abu Hurayrah (may Allah be pleased with him) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"When a person dies, his deeds come to an end except for three: ongoing charity, knowledge from which benefit is derived, and a righteous child who prays for him.\" (Sahih Muslim 1631)"}</p>
        <p>{"Your dua is one of the three things that still reaches them. And it raises them: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said that a man will be raised in status in Paradise and will ask, \"How did this happen?\" — and it will be said to him, \"By virtue of your son asking forgiveness for you.\" (Sunan Ibn Majah 3664 — graded sahih by al-Busiri)"}</p>
        <p>{"For deceased parents, say all three of these:"}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Rabbir hamhuma kama rabbayani saghira"}</strong>{" (Quran 17:24) — mercy for them both. The verse was revealed without any condition about them being alive. Say it every day."}</li>
          <li><strong>{"Rabbanaghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab"}</strong>{" (Quran 14:41) — forgiveness for them on the Day of Reckoning."}</li>
          <li><strong>{"The funeral dua"}</strong>{" — the dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said in the funeral prayer, which you can repeat for them afterwards:"}</li>
        </ol>
        <ArabicBlock text={"اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ وَأَدْخِلْهُ الْجَنَّةَ وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَمِنْ عَذَابِ النَّارِ"} />
        <TransliterationBlock text={"Allahumma ighfir lahu warhamhu wa 'afihi wa'fu 'anhu wa akrim nuzulahu wa wassi' mudkhalahu waghsilhu bil-ma'i wath-thalji wal-barad, wa naqqihi minal-khataya kama naqqaytath-thawbal-abyada minad-danas, wa abdilhu daran khayran min darihi wa ahlan khayran min ahlihi wa zawjan khayran min zawjihi, wa adkhilhul-jannata wa a'idh-hu min 'adhabil-qabri wa min 'adhabin-nar."} />
        <p>{"\"O Allah, forgive him and have mercy on him, grant him safety and pardon him, make his resting place noble and widen his entrance, wash him with water, snow and hail, purify him from sins as a white garment is purified of dirt, give him a home better than his home, a family better than his family, and a spouse better than his spouse, admit him to Paradise, and protect him from the punishment of the grave and the punishment of the Fire.\""}</p>
        <p><strong>{"Source:"}</strong>{" 'Awf ibn Malik al-Ashja'i (may Allah be pleased with him) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed the funeral prayer and said this dua. (Sahih Muslim 963) For a mother, say "}<em>{"laha"}</em>{" (her) in place of "}<em>{"lahu"}</em>{" (him) — \"Allahumma ighfir laha warhamha...\" — the meaning is the same."}</p>
        <h3 className="font-display text-2xl">{"What else still reaches them after death"}</h3>
        <p>{"A man from Banu Salimah came to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" and asked: \"Messenger of Allah, is there any kindness left that I can do to my parents after their death?\" He replied: \"Yes: praying for them, seeking forgiveness for them, carrying out their final instructions after their death, joining ties of relationship which are dependent on them, and honouring their friends.\" (Sunan Abi Dawud 5142)"}</p>
        <p><strong>{"A note on grading:"}</strong>{" scholars differ on this narration. Al-Albani graded it weak (da'if); Ibn al-'Arabi graded it hasan; Ibn Baz graded it sahih. We mention it because every deed it lists is supported by other evidence — the dua and istighfar by Sahih Muslim 1631, charity on their behalf by the hadith of Sa'd ibn 'Ubada (Bukhari 1388), and honouring their friends by the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" own practice (Muslim 2552: \"The noblest deed is that a person should be benevolent towards his father's friends after his death\")."}</p>
        <p>{"So after they die, your kindness to them becomes five things: dua for them, istighfar for them, charity given on their behalf, their promises and debts fulfilled, their relatives visited, and their friends honoured. The dua is the first of the five — and the only one that costs nothing but a minute after each prayer."}</p>
      </section>
      <section id="dua-for-parents-health" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Parents' Health"}</h2>
        <p>{"There is no fixed dua worded specifically for a parent's health — but the Sunnah's duas for the sick cover them completely. When your mother or father is ill, say the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" own dua for healing over them, and put your hand where it hurts if they allow it:"}</p>
        <ArabicBlock text={"اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا"} />
        <TransliterationBlock text={"Allahumma Rabban-nas, adhhibil-ba's, ishfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama."} />
        <p>{"\"O Allah, Lord of mankind, remove the harm, heal — for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 5743; Sahih Muslim 2191."}</p>
        <p>{"And say seven times, as the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught:"}</p>
        <ArabicBlock text={"أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ"} />
        <TransliterationBlock text={"As'alullahal-'Azim Rabbal-'Arshil-'Azim an yashfiyak."} />
        <p>{"\"I ask Allah the Great, Lord of the Great Throne, to heal you.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 2083; Sunan Abi Dawud 3106. Say it seven times; the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said that whoever says it seven times for a sick person whose time has not yet come, Allah will heal him."}</p>
        <p>{"Add to the duas the actions: visit them, sit with them, take them to the doctor, and pay for their treatment if you can. Dua for a parent's health is not a substitute for care — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" sent the sick to treatment and made dua alongside it. And if the illness is long, remember the other side of the same teaching: illness expiates sins, and your patience with an ill parent is itself one of the greatest forms of kindness to them."}</p>
      </section>
      <section id="dua-for-mother" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Mother"}</h2>
        <p>{"Your mother has a status no one else has. A man asked the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{": \"Who most deserves my good company?\" He said: \"Your mother.\" The man asked: \"Then who?\" He said: \"Your mother.\" \"Then who?\" \"Your mother.\" \"Then who?\" \"Then your father.\" (Sahih al-Bukhari 5971; Sahih Muslim 2548)"}</p>
        <p>{"The Quran gives the reason: \"We have enjoined upon man care for his parents. His mother carried him in weakness upon weakness, and his weaning is in two years.\" (Quran 31:14) And: \"His mother carried him with hardship and gave birth to him with hardship.\" (Quran 46:15) The mother carries, gives birth, nurses and raises — three acts of the body that no one else performs — which is why the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" named her three times."}</p>
        <p>{"The same duas apply for your mother — Rabbir hamhuma covers her, and so do Ibrahim's and Nuh's duas. But there is one hadith about mothers that needs to be quoted correctly. Jahimah came to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" wanting to go out to fight, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" asked him: \"Do you have a mother?\" He said: \"Yes.\" He said: "}<strong>{"\"Then stay with her, for Paradise is beneath her feet.\""}</strong>{" (Sunan an-Nasa'i 3104 — graded hasan sahih by al-Albani; Sunan Ibn Majah 2781)"}</p>
        <p>{"That is the authentic version. The famous line \"Paradise lies at the feet of mothers\" ("}<em>{"al-jannatu tahta aqdam al-ummahat"}</em>{") is "}<strong>{"not"}</strong>{" established with that wording — its chain is weak, and the scholars of hadith did not accept it as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" words. The meaning is true, and the authentic hadith says it better: staying with your mother and serving her is itself the road to Paradise. Quote the authentic version, not the poster version."}</p>
        <p>{"For a deceased mother, say Rabbir hamhuma and the funeral dua with "}<em>{"laha"}</em>{" (her) — \"Allahumma ighfir laha warhamha...\" — and give charity on her behalf. Sa'd ibn 'Ubada (may Allah be pleased with him) asked the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" whether charity on behalf of his mother, whose soul had departed suddenly, would benefit her; the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said yes, and Sa'd dug a well for people to drink from and said: \"This is on behalf of Sa'd's mother.\" (Sahih al-Bukhari 1388)"}</p>
      </section>
      <section id="dua-for-father" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Father"}</h2>
        <p>{"The father has his own status, stated just as plainly. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The father is the middle gate of Paradise. So if you wish, lose that gate, or keep it.\" (Jami at-Tirmidhi 1900; Sunan Ibn Majah 2089 — sahih) The \"middle gate\" is the best and widest gate — and keeping it means obedience and kindness to him while he lives, and dua for him after he dies."}</p>
        <p>{"The father's dua for his child is also one of the three answered duas: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — hasan) Ask your father to make dua for you while he is alive — his dua for you is answered. And when he is gone, your dua for him is what reaches him: Rabbir hamhuma, Ibrahim's dua (14:41), and the funeral dua. We cover the traveller's side of that hadith in our guide to "}<TextLink href="/duas/dua-for-travelling">{"Dua for Travelling"}</TextLink>{"; the parent's side is here."}</p>
        <p>{"If your father was harsh, distant or absent, the command still stands — the Quran's command to be good to parents has no exception for imperfect parents — but so does your right to ask Allah for your own healing. Say the dua for him, and make your own dua for yourself in the same sitting. Both are heard."}</p>
      </section>
      <section id="dua-for-visiting-parents-grave" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Visiting Parents' Grave"}</h2>
        <p>{"When you visit your parents' grave, greet the people of the graves first, as the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught 'A'ishah (may Allah be pleased with her) to say:"}</p>
        <ArabicBlock text={"السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ"} />
        <TransliterationBlock text={"As-salamu 'alaykum ahlad-diyar minal-mu'minina wal-muslimin, wa inna in sha' Allahu bikum lahiqun, as'alullaha lana wa lakumul-'afiyah."} />
        <p>{"\"Peace be upon you, O people of these abodes, from among the believers and the Muslims. We will, if Allah wills, join you. I ask Allah for well-being for us and for you.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih Muslim 975."}</p>
        <p>{"Then stand at the grave and make dua "}<em>{"for"}</em>{" them — Rabbir hamhuma, the funeral dua, and your own words asking Allah to forgive them, widen their grave, and admit them to Paradise. Three things to remember at a grave: you make dua to Allah for the dead, not to the dead; you do not ask them for anything; and you do not raise your voice or wail. The visit is for you to remember death and for them to receive your dua — that is the whole purpose of it."}</p>
      </section>
      <section id="what-the-quran-says-about-parents" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"What the Quran Says About Parents"}</h2>
        <p>{"The command to be good to parents comes immediately after the command to worship Allah alone — in four separate passages:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Surah al-Isra 17:23–24:"}</strong>{" worship none but Him, be good to parents, never say \"uff\" to them, speak noble words, lower the wing of humility, and say Rabbir hamhuma."}</li>
          <li><strong>{"Surah an-Nisa 4:36:"}</strong>{" \"Worship Allah and associate nothing with Him, and to parents, good treatment.\""}</li>
          <li><strong>{"Surah Luqman 31:14–15:"}</strong>{" be grateful to Allah and to your parents; if they strive to make you associate partners with Allah, do not obey them in that — \"but accompany them in this world with appropriate kindness.\""}</li>
          <li><strong>{"Surah al-Ankabut 29:8:"}</strong>{" the same command, with the same exception — disobedience to Allah is the only limit on obedience to parents."}</li>
        </ul>
        <p>{"That last point matters for the hardest question in this topic, answered in the FAQs below: even parents who are not Muslim are owed kindness in this world. The line is drawn only at obeying them in disobedience to Allah — never at cutting them off."}</p>
      </section>
      <section id="common-mistakes-when-making-dua-for-parents" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes When Making Dua for Parents"}</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Saying the dua but not being kind to them."}</strong>{" The dua sits at the end of 17:23–24, after the commands about humility and gentle words. The words do not replace the behaviour — they complete it. Call them, visit them, speak gently, and then say the dua."}</li>
          <li><strong>{"Quoting the weak \"Paradise under mothers' feet\" wording as a hadith."}</strong>{" The meaning is true; the wording is not established. Use the authentic version: \"Stay with her, for Paradise is beneath her feet.\" (an-Nasa'i 3104)"}</li>
          <li><strong>{"Thinking dua stops helping after death."}</strong>{" It is the opposite — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said the righteous child's dua is one of the three things that continue to reach a person after death (Muslim 1631). Your dua for a deceased parent is not symbolic; it raises their rank."}</li>
          <li><strong>{"Asking the dead for things at the grave."}</strong>{" Dua is made to Allah, for the dead — never to the dead. Stand at the grave, greet them, and ask Allah for them."}</li>
          <li><strong>{"Using the wrong dua for the wrong purpose."}</strong>{" One popular page tells people to say \"Allahumma ajirni fi musibati\" when giving charity for parents — but that is the dua for "}<em>{"your own"}</em>{" calamity (\"O Allah, reward me in my affliction\"), not a dua for giving charity on someone's behalf. For charity, just give it and say it is on their behalf, as Sa'd did with the well."}</li>
          <li><strong>{"Only making dua for them when they are ill or gone."}</strong>{" The Quran's dua has no occasion attached to it. Say it after every prayer while they are alive and well — that is when it is easiest to forget, and when it matters most."}</li>
        </ol>
      </section>
      <section id="authenticity-and-grading-what-is-certain-what-is-disputed" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity and Grading — What Is Certain, What Is Disputed"}</h2>
        <p>{"This page keeps the gradings honest, because a dua page that hides its weak points is not trustworthy:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Quran (no grading question):"}</strong>{" all five duas for parents — 17:24, 14:41, 71:28, 46:15, 27:19 — are verses of the Quran. Their authenticity is not a matter of hadith grading at all."}</li>
          <li><strong>{"Sahih (authentic), no dispute:"}</strong>{" the three continuing deeds (Sahih Muslim 1631); the funeral dua (Sahih Muslim 963); the grave greeting (Sahih Muslim 975); the mother three times (Sahih al-Bukhari 5971; Sahih Muslim 2548); the shifa dua (Sahih al-Bukhari 5743; Sahih Muslim 2191); charity on a deceased parent's behalf — the well of Sa'd's mother (Sahih al-Bukhari 1388); honouring a father's friends (Sahih Muslim 2552)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" \"Paradise is beneath her feet\" (Sunan an-Nasa'i 3104 — hasan sahih per al-Albani); the father as the middle gate (Jami at-Tirmidhi 1900 — sahih); the parent's dua being answered (Jami at-Tirmidhi 1905 — hasan); the seven-times healing dua (Jami at-Tirmidhi 2083 — hasan gharib per at-Tirmidhi); the child raising the parent's rank (Sunan Ibn Majah 3664 — sahih per al-Busiri)."}</li>
          <li><strong>{"Differed upon:"}</strong>{" the five deeds after death (Sunan Abi Dawud 5142) — da'if per al-Albani, hasan per Ibn al-'Arabi, sahih per Ibn Baz. Every deed it lists is supported by other evidence, so we include it with the difference stated."}</li>
          <li><strong>{"Weak — do not quote as a hadith:"}</strong>{" \"Paradise lies at the feet of mothers\" ("}<em>{"al-jannatu tahta aqdam al-ummahat"}</em>{"). Its chain is weak; use the an-Nasa'i 3104 version instead."}</li>
          <li><strong>{"Not from the Sunnah as a parents' dua:"}</strong>{" there is no Prophetic dua worded specifically for parents. The duas are Quranic; what the Sunnah adds is "}<em>{"why"}</em>{" they matter — above all after a parent has died."}</li>
        </ul>
      </section>
      <section id="7-day-plan-make-dua-for-your-parents-a-habit" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"7-Day Plan: Make Dua for Your Parents a Habit"}</h2>
        <p>{"The dua is one line. The habit is the work. A week is enough to fix it:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Day 1:"}</strong>{" Memorise Rabbir hamhuma kama rabbayani saghira. Say it ten times after Fajr, looking at the translation while you do."}</li>
          <li><strong>{"Day 2:"}</strong>{" Say it after every one of the five prayers today. Five times, same words, after the prayer ends. For the habit, attach it to the prayer — that is how it survives."}</li>
          <li><strong>{"Day 3:"}</strong>{" Add Ibrahim's dua (14:41) after Isha. Two duas now: mercy after every prayer, forgiveness at night."}</li>
          <li><strong>{"Day 4:"}</strong>{" Call your parents — or visit them — and say the dua for them while you are with them. If they have died, visit their grave and say the grave greeting, then the duas."}</li>
          <li><strong>{"Day 5:"}</strong>{" Add Nuh's dua (71:28) after Fajr. Now you have three Quranic duas, and you know which one is for mercy and which are for forgiveness."}</li>
          <li><strong>{"Day 6:"}</strong>{" Give charity on their behalf — even a small amount, even a bottle of water for someone thirsty, as Sa'd did with the well. Say: \"This is on behalf of my parents.\""}</li>
          <li><strong>{"Day 7:"}</strong>{" Say the full set after Fajr — Rabbir hamhuma, Ibrahim's dua, Nuh's dua — then teach Rabbir hamhuma to one person: your child, your sibling, your spouse. A dua you teach is a dua that keeps being said after you."}</li>
        </ul>
        <p>{"From Day 8 on, the rule is simple: Rabbir hamhuma after every prayer, the other duas when the moment fits. That is the whole practice — one line, five times a day, for the rest of your life and theirs."}</p>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the dua for parents?"}</h3>
        <p>{"The dua for parents is \"Rabbir hamhuma kama rabbayani saghira\" — \"My Lord, have mercy upon them both, as they brought me up when I was small.\" (Quran 17:24) It is the one Allah Himself teaches, and it covers both your mother and your father, living or dead. Say it after every prayer."}</p>
        <h3 className="font-display text-2xl">{"2. What is the dua for deceased parents?"}</h3>
        <p>{"Say \"Rabbir hamhuma kama rabbayani saghira\" (Quran 17:24) for mercy, \"Rabbanaghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab\" (Quran 14:41) for forgiveness, and the funeral dua — \"Allahumma ighfir lahu warhamhu...\" (Sahih Muslim 963). Your dua still reaches them after death: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said a righteous child's prayer is one of the three deeds that continue after a person dies (Sahih Muslim 1631)."}</p>
        <h3 className="font-display text-2xl">{"3. What does \"Rabbir hamhuma kama rabbayani sagheera\" mean?"}</h3>
        <p>{"It means \"My Lord, have mercy upon them both, as they brought me up when I was small.\" "}<em>{"Rabbi"}</em>{" is \"my Lord\", "}<em>{"irhamhuma"}</em>{" is \"have mercy on them both\", "}<em>{"kama"}</em>{" is \"as\", "}<em>{"rabbayani"}</em>{" is \"they raised me\", and "}<em>{"saghira"}</em>{" is \"when I was small\". It is the last part of Quran 17:24, and the full verse adds: \"And lower to them the wing of humility out of mercy, and say...\" — the humility comes first, then the dua."}</p>
        <h3 className="font-display text-2xl">{"4. What dua should I read for my parents' health?"}</h3>
        <p>{"Say the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" dua for healing: \"Allahumma Rabban-nas, adhhibil-ba's, ishfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" — \"O Allah, Lord of mankind, remove the harm and heal, for You are the Healer.\" (Sahih al-Bukhari 5743; Sahih Muslim 2191) And say seven times: \"As'alullahal-'Azim Rabbal-'Arshil-'Azim an yashfiyak\" — \"I ask Allah the Great, Lord of the Great Throne, to heal you.\" (Jami at-Tirmidhi 2083) Then take them to the doctor — dua and treatment go together."}</p>
        <h3 className="font-display text-2xl">{"5. What is the dua for mother?"}</h3>
        <p>{"The same duas as for both parents — Rabbir hamhuma covers your mother, and so do the duas of Ibrahim (14:41) and Nuh (71:28). Your mother has a special status: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" named her three times when asked who most deserves good company — \"Your mother, your mother, your mother, then your father.\" (Sahih al-Bukhari 5971; Sahih Muslim 2548) And he said: \"Stay with her, for Paradise is beneath her feet.\" (Sunan an-Nasa'i 3104)"}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for father?"}</h3>
        <p>{"The same duas — Rabbir hamhuma, Ibrahim's dua and Nuh's dua all include your father. His own status is stated plainly: \"The father is the middle gate of Paradise. So if you wish, lose that gate, or keep it.\" (Jami at-Tirmidhi 1900) And his dua for you is answered — ask him to make dua for you while he is alive. (Jami at-Tirmidhi 1905)"}</p>
        <h3 className="font-display text-2xl">{"7. Can I make dua for my dead parents?"}</h3>
        <p>{"Yes — and it is one of the best things you can do for them. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said that when a person dies, his deeds end except for three: ongoing charity, beneficial knowledge, and a righteous child who prays for him. (Sahih Muslim 1631) Your dua raises their rank in Paradise: a man will be raised in status and told it is \"by virtue of your son asking forgiveness for you.\" (Sunan Ibn Majah 3664)"}</p>
        <h3 className="font-display text-2xl">{"8. What can I do for my parents after they die?"}</h3>
        <p>{"Five things: pray for them, seek forgiveness for them, carry out their final instructions, maintain the ties of kinship that exist only through them, and honour their friends. (Sunan Abi Dawud 5142 — scholars differ on its grading: da'if per al-Albani, hasan per Ibn al-'Arabi, sahih per Ibn Baz; each deed is supported by other evidence.) Add charity on their behalf, as Sa'd did with a well for his mother. (Sahih al-Bukhari 1388)"}</p>
        <h3 className="font-display text-2xl">{"9. What is the dua for visiting parents' grave?"}</h3>
        <p>{"Greet the people of the graves: \"As-salamu 'alaykum ahlad-diyar minal-mu'minina wal-muslimin, wa inna in sha' Allahu bikum lahiqun, as'alullaha lana wa lakumul-'afiyah\" — \"Peace be upon you, O people of these abodes... We will, if Allah wills, join you. I ask Allah for well-being for us and for you.\" (Sahih Muslim 975) Then make dua "}<em>{"for"}</em>{" them — Rabbir hamhuma and the funeral dua — asking Allah to forgive them and admit them to Paradise. Do not ask the dead for anything; dua is made to Allah alone."}</p>
        <h3 className="font-display text-2xl">{"10. What does the Quran say about parents?"}</h3>
        <p>{"The Quran places kindness to parents immediately after the command to worship Allah alone: \"And your Lord has decreed that you worship none but Him, and to parents, good treatment.\" (Quran 17:23) It forbids even a sigh of irritation (\"uff\") to them, commands noble speech and humility, and then teaches the dua Rabbir hamhuma (17:24). The same pairing appears in 4:36, 29:8, 31:14–15 and 46:15."}</p>
        <h3 className="font-display text-2xl">{"11. Is \"Paradise lies under the feet of mothers\" a hadith?"}</h3>
        <p>{"Not with those exact words. The sentence \"Paradise lies at the feet of mothers\" ("}<em>{"al-jannatu tahta aqdam al-ummahat"}</em>{") has a weak chain and is not established as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" words. The authentic version is: a man came asking to go out to fight, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" told him, \"Stay with her, for Paradise is beneath her feet.\" (Sunan an-Nasa'i 3104 — hasan sahih) The meaning is true; quote the authentic wording."}</p>
        <h3 className="font-display text-2xl">{"12. How many times should I say Rabbir hamhuma?"}</h3>
        <p>{"The Quran gives no fixed number, and no hadith fixes one either. The established practice is to say it after every prayer — five times a day — which is how it becomes a habit rather than an occasional thought. Say it once after each prayer, slowly, thinking of them. More is better; the point is regularity, not a count."}</p>
        <h3 className="font-display text-2xl">{"13. Can I make dua for non-Muslim parents?"}</h3>
        <p>{"For their guidance, health and well-being in this world — yes, and you must still treat them with kindness: \"accompany them in this world with appropriate kindness.\" (Quran 31:15) For forgiveness after their death, no: \"It is not for the Prophet and those who believe to ask forgiveness for the polytheists, even if they are relatives, after it has become clear to them that they are companions of Hellfire.\" (Quran 9:113) Ibrahim (peace be upon him) sought forgiveness for his father only because of a promise he had made, and stopped when it became clear. (Quran 9:114)"}</p>
        <h3 className="font-display text-2xl">{"14. What is the best dua for parents in the Quran?"}</h3>
        <p>{"The best-known is Rabbir hamhuma (Quran 17:24) — the one Allah commands directly. The most comprehensive for forgiveness is Ibrahim's dua (Quran 14:41), which covers you, your parents and the believers on the Day of Reckoning. Together with Nuh's dua (71:28), the dua at forty (46:15) and Sulayman's dua (27:19), they are the five Quranic duas for parents — all five are given in full on this page."}</p>
        <h3 className="font-display text-2xl">{"15. Does the dua of parents get answered?"}</h3>
        <p>{"Yes. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — hasan) So ask your parents to make dua for you while they are alive — and know that your dua for them is answered too, in the way Allah knows is best for them."}</p>
        <p className="leading-[1.7]"><em>{"Next on TasbihHub: the duas for Ramadan — and the full "}<TextLink href="/duas">{"daily duas hub"}</TextLink>{" where every pillar in this series lives."}</em></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
