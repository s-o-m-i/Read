import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Ramadan: Arabic, Transliteration & Meaning";
const description = "Duas for Ramadan in Arabic, transliteration and English translation — iftar, suhoor, Laylatul Qadr, taraweeh, ashra and forgiveness.";
const canonical = `${SITE_URL}/duas/dua-for-ramadan`;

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
    "question": "1. What is the dua for breaking fast?",
    "answer": "The authentic dua for breaking fast is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" — \"The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills.\" (Sunan Abi Dawud 2357 — hasan) Say it after your first sip of water or first date at iftar, not before."
  },
  {
    "question": "2. What is the iftar dua?",
    "answer": "The iftar dua is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" (Sunan Abi Dawud 2357). It is said after breaking the fast, because its words are in the past tense — the thirst has gone. The popular \"Allahumma laka sumtu wa 'ala rizqika aftartu\" is recorded in Sunan Abi Dawud 2358 but graded weak (da'if) by al-Albani, so it should not be taught as the Prophet's ﷺ dua."
  },
  {
    "question": "3. What is the dua for suhoor?",
    "answer": "There is no fixed dua for suhoor. What the fast needs is the intention, and the intention is in the heart — decide tonight that you will fast tomorrow, before Fajr (Sunan Abi Dawud 2454). Say Bismillah before eating suhoor, eat it because there is blessing in it (Sahih al-Bukhari 1923), and use the last third of the night for istighfar and your own duas, when Allah answers (Sahih al-Bukhari 1145)."
  },
  {
    "question": "4. Is there a dua for starting the fast?",
    "answer": "No fixed dua from the Prophet ﷺ exists for starting the fast. The popular wording \"Wa bisawmi ghadin nawaytu min shahri Ramadan\" (\"I intend to fast tomorrow in the month of Ramadan\") appears in no hadith book. It is a later formula from prayer books. You may say it if it helps you focus, but it is not a Sunnah dua and your fast does not depend on it."
  },
  {
    "question": "5. What is the dua for Laylatul Qadr?",
    "answer": "\"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" — \"O Allah, You are Pardoning, You love pardon, so pardon me.\" (Jami at-Tirmidhi 3513; Sunan Ibn Majah 3850 — sahih) The Prophet ﷺ taught it to 'A'ishah for the Night of Power. Repeat it abundantly in the last ten nights, especially the odd nights."
  },
  {
    "question": "6. What is the taraweeh dua?",
    "answer": "The tasbih recited in the rest after every four rak'ahs is \"Subhana dhil-mulki wal-malakut...\" — but it is not a Sunnah dua; no hadith book mentions it as a taraweeh dua. It is a later custom with a sound meaning, and saying it is allowed. The established duas of the night are Dua Qunoot in witr and \"Subhanal-Malikil-Quddus\" three times after witr (Sunan Abi Dawud 1430)."
  },
  {
    "question": "7. What are the duas for the three ashra of Ramadan?",
    "answer": "The three duas people use are: first ten days, \"Rabbi ighfir warham wa anta khayrur-rahimin\" (Quran 23:118); second ten days, \"Astaghfirullaha Rabbi min kulli dhambin wa atubu ilayh\"; third ten days, \"Allahumma ajirni minan-nar\". But the division of Ramadan into mercy, forgiveness and freedom comes from a weak hadith (Ibn Khuzaymah 1887), and the whole month is mercy, forgiveness and freedom every night (Jami at-Tirmidhi 682). Say all three duas on any day of Ramadan."
  },
  {
    "question": "8. What dua should I say in the last 10 days of Ramadan?",
    "answer": "Repeat the Laylatul Qadr dua — \"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" (Jami at-Tirmidhi 3513) — as much as you can, especially on the odd nights (21st, 23rd, 25th, 27th, 29th). Add Sayyidul Istighfar and istighfar, pray taraweeh, and stay up in the last third of the night. The Prophet ﷺ would tighten his waist-wrapper and wake his family in the last ten nights (Sahih al-Bukhari 2024)."
  },
  {
    "question": "9. What is the dua for forgiveness in Ramadan?",
    "answer": "Sayyidul Istighfar — the master dua for forgiveness (Sahih al-Bukhari 6306), with a promise of Paradise for whoever says it with conviction. The full guide is on our Sayyidul Istighfar page. And remember the promise of the month: whoever fasts Ramadan out of faith and hoping for reward, his past sins will be forgiven (Sahih al-Bukhari 38)."
  },
  {
    "question": "10. When is the best time for dua in Ramadan?",
    "answer": "Three times stand out: the last third of the night at suhoor, when Allah descends and answers (Sahih al-Bukhari 1145); while you are fasting, because the fasting person's dua is not rejected (Jami at-Tirmidhi 2526); and in the minutes before iftar, when the fast is nearly over. In the last ten nights, add the odd nights for Laylatul Qadr (Sahih al-Bukhari 2017)."
  },
  {
    "question": "11. Can I make dua while fasting?",
    "answer": "Yes — and it is one of the best times for it. The Prophet ﷺ said there are three whose supplication will not be rejected: a just ruler, a fasting person until he breaks his fast, and one who has been wronged (Jami at-Tirmidhi 2526). Make dua through the day, not only at iftar."
  },
  {
    "question": "12. What dua do you say when you see the Ramadan moon?",
    "answer": "\"Allahu Akbar. Allahumma ahillahu 'alayna bil-yumni wal-iman, was-salamati wal-islam, wat-tawfiqi lima tuhibbu Rabbana wa tarda. Rabbuna wa Rabbukallah.\" — \"O Allah, let this crescent rise upon us with blessing and faith, with safety and Islam, and with success in what You love and are pleased with.\" (Jami at-Tirmidhi 3451 — hasan)"
  },
  {
    "question": "13. Is \"Allahumma laka sumtu\" an authentic dua?",
    "answer": "It is recorded in Sunan Abi Dawud 2358, but its chain is mursal (broken) and al-Albani graded it da'if (weak). Its meaning is good, and many people say it, but the authentic iftar dua is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" (Sunan Abi Dawud 2357, hasan). Use the strong one."
  },
  {
    "question": "14. Is \"wa bisawmi ghadin nawaytu\" from the hadith?",
    "answer": "No. It appears in no hadith collection — not Bukhari, Muslim, Abu Dawud, Tirmidhi, an-Nasa'i or Ibn Majah. It is a later wording from prayer books and Ramadan calendars. The intention to fast is made in the heart before Fajr, and getting up for suhoor to fast is itself the intention (Sunan Abi Dawud 2454)."
  },
  {
    "question": "15. What is the dua for the first 10 days of Ramadan?",
    "answer": "There is no specific dua fixed for the first ten days. The dua people use for the first ashra is \"Rabbi ighfir warham wa anta khayrur-rahimin\" (Quran 23:118) — \"My Lord, forgive and have mercy, and You are the best of the merciful.\" But the three-ashra division comes from a weak hadith (Ibn Khuzaymah 1887), and the whole month is mercy, forgiveness and freedom from the Fire every night. Say the dua on any day of Ramadan."
  }
];

const toc = [
  {
    "id": "the-dua-for-breaking-the-fast-iftar-dua",
    "label": "The Dua for Breaking the Fast (Iftar Dua)"
  },
  {
    "id": "the-popular-iftar-dua-that-is-weak",
    "label": "The Popular Iftar Dua That Is Weak"
  },
  {
    "id": "dua-for-suhoor-and-starting-the-fast",
    "label": "Dua for Suhoor and Starting the Fast"
  },
  {
    "id": "dua-for-laylatul-qadr",
    "label": "Dua for Laylatul Qadr"
  },
  {
    "id": "dua-for-taraweeh",
    "label": "Dua for Taraweeh"
  },
  {
    "id": "the-three-ashra-of-ramadan-dua-for-the-first-second-and-third-ten-days",
    "label": "The Three Ashra of Ramadan — Dua for the First, Second and Third Ten Days"
  },
  {
    "id": "dua-for-forgiveness-in-ramadan",
    "label": "Dua for Forgiveness in Ramadan"
  },
  {
    "id": "dua-when-you-see-the-ramadan-moon",
    "label": "Dua When You See the Ramadan Moon"
  },
  {
    "id": "dua-while-fasting-and-dua-for-your-host-at-iftar",
    "label": "Dua While Fasting — and Dua for Your Host at Iftar"
  },
  {
    "id": "ramadan-duas-at-a-glance",
    "label": "Ramadan Duas at a Glance"
  },
  {
    "id": "your-daily-ramadan-dua-routine-7-moments",
    "label": "Your Daily Ramadan Dua Routine — 7 Moments"
  },
  {
    "id": "common-mistakes-with-ramadan-duas",
    "label": "Common Mistakes With Ramadan Duas"
  },
  {
    "id": "authenticity-and-grading-what-is-certain-what-is-weak",
    "label": "Authenticity and Grading — What Is Certain, What Is Weak"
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

export default function DuaForRamadanPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Ramadan" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Ramadan: The Complete Guide to Duas for Fasting, Iftar, Taraweeh & Laylatul Qadr"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The duas for Ramadan are: "}<strong>{"\"Dhahabaz-zama'u...\""}</strong>{" when you break your fast at iftar, "}<strong>{"\"Allahumma innaka 'afuwwun...\""}</strong>{" in the last ten nights for Laylatul Qadr, "}<strong>{"Sayyidul Istighfar"}</strong>{" for forgiveness, and the "}<strong>{"moon-sighting dua"}</strong>{" when Ramadan begins. At suhoor there is no fixed dua — the intention to fast is made in your heart before Fajr. This guide gives you all of them in Arabic, transliteration and English translation, with the exact sources — and it corrects four famous duas that most websites print as authentic when they are not."}</p>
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
      <section id="the-dua-for-breaking-the-fast-iftar-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Breaking the Fast (Iftar Dua)"}</h2>
        <ArabicBlock text={"ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ"} />
        <TransliterationBlock text={"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah."} />
        <p>{"\"The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills.\""}</p>
        <p><strong>{"Source:"}</strong>{" 'Abdullah ibn 'Umar (may Allah be pleased with him) reported that when the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" broke his fast, he would say this. (Sunan Abi Dawud 2357 — hasan per al-Albani; ad-Daraqutni said its chain is sahih.)"}</p>
        <p><strong>{"When to say it:"}</strong>{" after your first sip of water or your first date — not before. The words are in the past tense: the thirst "}<em>{"has"}</em>{" gone, the veins "}<em>{"are"}</em>{" moistened. You break the fast first (a date or water, saying Bismillah), and then you say this dua. That is the order the hadith describes."}</p>
        <h3 className="font-display text-2xl">{"Dua for Breaking Fast — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Breaking the Fast (Iftar Dua)"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"ذَهَبَ"}</span></td>
              <td className={td}>{"dhahaba"}</td>
              <td className={td}>{"has gone"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الظَّمَأُ"}</span></td>
              <td className={td}>{"az-zama'u"}</td>
              <td className={td}>{"the thirst"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَابْتَلَّتِ"}</span></td>
              <td className={td}>{"wabtallat"}</td>
              <td className={td}>{"and are moistened"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْعُرُوقُ"}</span></td>
              <td className={td}>{"al-'urooqu"}</td>
              <td className={td}>{"the veins"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَثَبَتَ"}</span></td>
              <td className={td}>{"wa thabata"}</td>
              <td className={td}>{"and is assured / confirmed"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْأَجْرُ"}</span></td>
              <td className={td}>{"al-ajru"}</td>
              <td className={td}>{"the reward"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"شَاءَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُ"}</span></td>
              <td className={td}>{"in sha' Allah"}</td>
              <td className={td}>{"if Allah wills"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"Three parts, each describing the moment of iftar: the thirst of the day is over, the body is being revived, and the reward is already secured — with \"if Allah wills\" at the end, because no reward is guaranteed except by His will. It is short enough to say every day of Ramadan, and it is the only iftar dua with a sound chain from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" himself."}</p>
      </section>
      <section id="the-popular-iftar-dua-that-is-weak" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Popular Iftar Dua That Is Weak"}</h2>
        <p>{"Most of us learned a different iftar dua as children:"}</p>
        <ArabicBlock text={"اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ"} />
        <TransliterationBlock text={"Allahumma laka sumtu wa 'ala rizqika aftartu."} />
        <p>{"\"O Allah, for You I fasted, and with Your provision I break my fast.\""}</p>
        <p>{"This wording is recorded in Sunan Abi Dawud 2358 — but it is a "}<strong>{"mursal"}</strong>{" narration (the chain stops at a narrator of the generation after the Companions, with no Companion named), and al-Albani graded it "}<strong>{"da'if (weak)"}</strong>{". The longer version many websites print — \"Allahumma inni laka sumtu wa bika amantu wa 'alayka tawakkaltu wa 'ala rizqika aftartu\" — adds phrases that are not in the hadith books at all. One competitor even grades 2358 \"Hasan\", which is simply wrong."}</p>
        <p>{"The meaning of the dua is good, and saying it is not a sin. But it should not be taught as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" dua. The dua with a sound chain is \"Dhahabaz-zama'u...\" (Abu Dawud 2357). Learn that one, teach that one."}</p>
        <p>{"There is a third iftar wording that circulates on posters and in Ramadan calendars — \"Ashhadu an la ilaha illallah, astaghfirullah, as'alukal-jannah wa a'udhu bika minan-nar\" (\"I bear witness there is no god but Allah, I ask Allah for forgiveness, I ask You for Paradise and I seek refuge with You from the Fire\"). It has "}<strong>{"no source at all"}</strong>{" — no hadith book records it as an iftar dua. Do not print it as one."}</p>
      </section>
      <section id="dua-for-suhoor-and-starting-the-fast" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Suhoor and Starting the Fast"}</h2>
        <p>{"There is no fixed dua for suhoor, and no fixed words for starting the fast. This is the part of Ramadan where the most is invented, so here it is plainly:"}</p>
        <p><strong>{"The intention (niyyah) is in the heart."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Actions are only by intentions, and every person will have only what he intended.\" (Sahih al-Bukhari 1) For the Ramadan fast, the intention must be made before Fajr: \"Whoever does not resolve to fast before dawn has no fast.\" (Sunan Abi Dawud 2454 — sahih per al-Albani, narrated by Hafsah, may Allah be pleased with her.) Deciding tonight that you will fast tomorrow — and getting up for suhoor to do it — "}<em>{"is"}</em>{" the intention. It does not have to be said aloud, and it does not have to be said in Arabic."}</p>
        <p><strong>{"\"Wa bisawmi ghadin nawaytu min shahri Ramadan\" is not a hadith."}</strong>{" The sentence — \"I intend to fast tomorrow in the month of Ramadan\" — appears in no collection of hadith: not Bukhari, not Muslim, not Abu Dawud, Tirmidhi, an-Nasa'i or Ibn Majah. It is a later formula from prayer books and Ramadan calendars. It is a true sentence about your own intention, and saying it is not wrong if it helps you focus — but it is not a Sunnah dua, and your fast does not depend on it. Several competitors print it as the \"sehri dua\" without saying any of this."}</p>
        <p><strong>{"What the Sunnah does give you at suhoor:"}</strong></p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Eat suhoor."}</strong>{" \"Eat suhoor, for there is blessing in suhoor.\" (Sahih al-Bukhari 1923; Sahih Muslim 1095) Skipping suhoor to sleep longer is giving up a blessing the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" named."}</li>
          <li><strong>{"Say Bismillah before eating"}</strong>{" — the same as every meal. (Sahih al-Bukhari 5376)"}</li>
          <li><strong>{"Use the time."}</strong>{" Suhoor is eaten in the last third of the night, when Allah descends to the lowest heaven and says: \"Who is calling upon Me, that I may answer him? Who is asking of Me, that I may give him? Who is seeking My forgiveness, that I may forgive him?\" (Sahih al-Bukhari 1145) The Quran praises those who seek forgiveness at suhoor time: \"and in the hours before dawn they would ask forgiveness.\" (Quran 3:17) So the best dua at suhoor is not a fixed formula — it is istighfar and your own words, in the hour when dua is answered."}</li>
        </ol>
      </section>
      <section id="dua-for-laylatul-qadr" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Laylatul Qadr"}</h2>
        <p>{"In the last ten nights of Ramadan, one dua matters above all others. 'A'ishah (may Allah be pleased with her) asked the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{": \"If I know which night is Laylatul Qadr, what should I say in it?\" He said: \"Say: O Allah, You are Pardoning, You love pardon, so pardon me.\""}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي"} />
        <TransliterationBlock text={"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni."} />
        <p>{"\"O Allah, You are Pardoning, You love pardon, so pardon me.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3513; Sunan Ibn Majah 3850 — sahih per al-Albani."}</p>
        <p><strong>{"When:"}</strong>{" repeat it abundantly in the last ten nights, especially the odd nights — the 21st, 23rd, 25th, 27th and 29th. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Seek Laylatul Qadr in the last ten nights of Ramadan, in the odd nights.\" (Sahih al-Bukhari 2017; Sahih Muslim 1169) The Night is better than a thousand months (Quran 97:3), and this one short dua is the whole of what the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught for it. Say it in sujood, say it after taraweeh, say it in the last third of the night — and say it for your parents, your family and the whole Ummah, not only for yourself."}</p>
        <p>{"In the last ten nights the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would \"tighten his waist-wrapper, spend the night in worship, and wake his family.\" (Sahih al-Bukhari 2024; Sahih Muslim 1174) That is the model: the last ten nights are not for sleeping early. And for those who can, i'tikaf — secluding yourself in the mosque for the last ten days — is the Sunnah of the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" in Ramadan."}</p>
      </section>
      <section id="dua-for-taraweeh" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Taraweeh"}</h2>
        <p>{"Taraweeh is the special night prayer of Ramadan, prayed after Isha. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" led it in congregation for a few nights, then stopped, fearing Allah would make it obligatory. (Sahih al-Bukhari 2012) 'Umar (may Allah be pleased with him) later gathered the people behind one reciter. (Sahih al-Bukhari 2010) The word "}<em>{"taraweeh"}</em>{" comes from "}<em>{"tarweeha"}</em>{" — a rest. After every four rak'ahs, the worshippers sit for a short rest. The prayer took its name from those rests, not from any dua."}</p>
        <h3 className="font-display text-2xl">{"The tasbih between rak'ahs — what it is and what it is not"}</h3>
        <p>{"The dua most people mean by \"taraweeh dua\" is the tasbih recited in the rest after every four rak'ahs, usually three times, often together in the mosque:"}</p>
        <ArabicBlock text={"سُبْحَانَ ذِي الْمُلْكِ وَالْمَلَكُوتِ، سُبْحَانَ ذِي الْعِزَّةِ وَالْعَظَمَةِ وَالْهَيْبَةِ وَالْقُدْرَةِ وَالْكِبْرِيَاءِ وَالْجَبَرُوتِ، سُبْحَانَ الْمَلِكِ الْحَيِّ الَّذِي لَا يَنَامُ وَلَا يَمُوتُ، سُبُّوحٌ قُدُّوسٌ رَبُّنَا وَرَبُّ الْمَلَائِكَةِ وَالرُّوحِ، اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ يَا مُجِيرُ يَا مُجِيرُ يَا مُجِيرُ"} />
        <TransliterationBlock text={"Subhana dhil-mulki wal-malakut, subhana dhil-'izzati wal-'azamati wal-haybati wal-qudrati wal-kibriya'i wal-jabarut, subhanal-malikil-hayyil-ladhi la yanamu wa la yamut, subbuhun quddusun rabbuna wa rabbul-mala'ikati war-ruh, Allahumma ajirna minan-nar, ya Mujiru, ya Mujiru, ya Mujiru."} />
        <p>{"\"Glory be to the Owner of the kingdom and the unseen kingdom. Glory be to the Owner of honour, greatness, awe, power, majesty and might. Glory be to the King, the Ever-Living, who neither sleeps nor dies. All-perfect, All-holy, our Lord and the Lord of the angels and the Spirit. O Allah, grant us refuge from the Fire, O Granter of refuge, O Granter of refuge, O Granter of refuge.\""}</p>
        <p><strong>{"Be honest about it:"}</strong>{" a thorough search of the books of hadith, tafsir and fiqh found no mention of this exact dua anywhere — not as a taraweeh dua, and not in any other context. Parts of it appear in some books of tafsir as the tasbih of the angels. It is a later practice with a sound meaning: the words themselves are true, saying them is allowed, and your taraweeh is valid whether you say it or not. But it is "}<strong>{"not a Sunnah dua"}</strong>{", and no mosque should treat it as required. During the rest after four rak'ahs, each person may sit quietly, recite Quran, say SubhanAllah, send blessings on the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{", or pray extra rak'ahs individually. There is no fixed congregational dua for the break — that is the position of the jurists, including Ibn 'Abidin."}</p>
        <h3 className="font-display text-2xl">{"What IS established for taraweeh nights"}</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Witr with Dua Qunoot."}</strong>{" Taraweeh ends with witr, and witr includes Dua Qunoot — the full guide is on our "}<TextLink href="/duas/dua-qunoot">{"Dua Qunoot"}</TextLink>{" page. That is the dua of the night prayer, and it is authentically established (Abu Dawud 1425; Tirmidhi 464)."}</li>
          <li><strong>{"After witr, say three times:"}</strong>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سُبْحَانَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمَلِكِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْقُدُّوسِ"}</span>{" — "}<em>{"Subhanal-Malikil-Quddus"}</em>{" — \"Glory be to the King, the Most Holy.\" (Sunan Abi Dawud 1430; Sunan an-Nasa'i 1751 — sahih)"}</li>
          <li><strong>{"Your own dua."}</strong>{" The best dua after taraweeh is the one from your own heart: forgiveness, your parents, your family, your rizq, the Ummah. No fixed wording is needed."}</li>
        </ul>
      </section>
      <section id="the-three-ashra-of-ramadan-dua-for-the-first-second-and-third-ten-days" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Three Ashra of Ramadan — Dua for the First, Second and Third Ten Days"}</h2>
        <p>{"Every Ramadan, the same message circulates: the first ten days are mercy, the middle ten are forgiveness, and the last ten are freedom from the Fire — with a special dua for each part. The division comes from a long sermon attributed to Salman al-Farisi (may Allah be pleased with him), recorded by Ibn Khuzaymah (1887). "}<strong>{"The hadith is weak."}</strong>{" Its chain is broken — Sa'id ibn al-Musayyib did not hear it from Salman — and it includes 'Ali ibn Zayd ibn Jad'an, graded weak by Ahmad, Ibn Ma'in, an-Nasa'i, Ibn Khuzaymah and others. Al-Albani graded it weak in Silsilah ad-Da'ifah 871, and Abu Hatim judged it munkar. Ibn Khuzaymah himself introduced it with \"if the report is sahih\" — he did not declare it authentic."}</p>
        <p>{"And the whole month is mercy, forgiveness and freedom from the Fire — every night, not one third of it. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"On the first night of Ramadan... Allah has people whom He frees from the Fire, and that is every night.\" (Jami at-Tirmidhi 682 — hasan) Singling out one part of the month for one kind of dua has no basis; the entire month is for all three."}</p>
        <p>{"That said, the three duas people use for the ashra are all fine as general duas — say them on any day of Ramadan, not only in \"their\" ten days:"}</p>
        <p><strong>{"First ten days — mercy:"}</strong></p>
        <ArabicBlock text={"رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ"} />
        <TransliterationBlock text={"Rabbi ighfir warham wa anta khayrur-rahimin."} />
        <p>{"\"My Lord, forgive and have mercy, and You are the best of the merciful.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 23:118."}</p>
        <p><strong>{"Second ten days — forgiveness:"}</strong></p>
        <ArabicBlock text={"أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ"} />
        <TransliterationBlock text={"Astaghfirullaha Rabbi min kulli dhambin wa atubu ilayh."} />
        <p>{"\"I seek Allah's forgiveness, my Lord, from every sin, and I turn to Him in repentance.\""}</p>
        <p><strong>{"Source:"}</strong>{" a general istighfar — the words are not a hadith, but istighfar itself is the most repeated dua of the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" in Ramadan."}</p>
        <p><strong>{"Third ten days — freedom from the Fire:"}</strong></p>
        <ArabicBlock text={"اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ"} />
        <TransliterationBlock text={"Allahumma ajirni minan-nar."} />
        <p>{"\"O Allah, grant me refuge from the Fire.\""}</p>
        <p><strong>{"Source:"}</strong>{" a general dua from the Quran's own language — \"and protect us from the punishment of the Fire\" (Quran 3:16). Say it any night, and most of all in the last ten."}</p>
      </section>
      <section id="dua-for-forgiveness-in-ramadan" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Forgiveness in Ramadan"}</h2>
        <p>{"Ramadan is the month of forgiveness, and the best dua for it is Sayyidul Istighfar — the master dua for forgiveness, taught by the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" with a promise of Paradise for whoever says it with conviction and dies that day or night. (Sahih al-Bukhari 6306) The full guide, with Arabic, word-by-word and a 7-day memorisation plan, is on our "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{" page."}</p>
        <p>{"The promise of the month is plain: \"Whoever fasts Ramadan out of faith and hoping for reward, his past sins will be forgiven.\" (Sahih al-Bukhari 38; Sahih Muslim 760) And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would say \"Astaghfirullah wa atubu ilayh\" a hundred times a day. (Sahih Muslim 2702) Make istighfar your background dua of Ramadan — while cooking, while walking to the mosque, while waiting for iftar. No fixed number is required; the point is that the month is spent asking."}</p>
      </section>
      <section id="dua-when-you-see-the-ramadan-moon" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua When You See the Ramadan Moon"}</h2>
        <p>{"When the new moon of Ramadan is sighted, say:"}</p>
        <ArabicBlock text={"اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَى، رَبُّنَا وَرَبُّكَ اللَّهُ"} />
        <TransliterationBlock text={"Allahu Akbar. Allahumma ahillahu 'alayna bil-yumni wal-iman, was-salamati wal-islam, wat-tawfiqi lima tuhibbu Rabbana wa tarda. Rabbuna wa Rabbukallah."} />
        <p>{"\"Allah is the Greatest. O Allah, let this crescent rise upon us with blessing and faith, with safety and Islam, and with success in what You love and are pleased with, our Lord. Our Lord and your Lord is Allah.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3451 — hasan. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said this on seeing a new crescent moon, and it is the dua for the start of Ramadan — and of any new month."}</p>
      </section>
      <section id="dua-while-fasting-and-dua-for-your-host-at-iftar" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua While Fasting — and Dua for Your Host at Iftar"}</h2>
        <p>{"The fasting person's dua is not rejected. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"There are three whose supplication will not be rejected: a just ruler, a fasting person until he breaks his fast, and the supplication of one who has been wronged.\" (Jami at-Tirmidhi 2526 — hasan) So do not save all your dua for iftar. Make dua through the day — while you work, while you wait, in sujood, and in the minutes before Maghrib, when the fast is nearly over and the heart is softest. The same hadith is why we say the dua of a parent for a child is answered — it is covered in our "}<TextLink href="/duas/dua-for-parents">{"Dua for Parents"}</TextLink>{" guide."}</p>
        <p>{"And when someone feeds you at iftar, thank them with the dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" made for his host:"}</p>
        <ArabicBlock text={"أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ"} />
        <TransliterationBlock text={"Aftara 'indakumus-sa'imun, wa akala ta'amakumul-abrar, wa sallat 'alaykumul-mala'ikah."} />
        <p>{"\"May fasting people break their fast with you, may the righteous eat your food, and may the angels pray for you.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 3854 — sahih per al-Albani. Say it to the family or the mosque that feeds you in Ramadan."}</p>
      </section>
      <section id="ramadan-duas-at-a-glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Ramadan Duas at a Glance"}</h2>
        <ScrollTable label={"Ramadan Duas at a Glance"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Dua"}</th>
              <th scope="col" className={th}>{"When"}</th>
              <th scope="col" className={th}>{"Source"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Dhahabaz-zama'u..."}</td>
              <td className={td}>{"After the first sip/date at iftar"}</td>
              <td className={td}>{"Abu Dawud 2357 (hasan)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma innaka 'afuwwun..."}</td>
              <td className={td}>{"Last ten nights, odd nights"}</td>
              <td className={td}>{"Tirmidhi 3513 (sahih)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Sayyidul Istighfar"}</td>
              <td className={td}>{"Any time, especially mornings and evenings"}</td>
              <td className={td}>{"Bukhari 6306"}</td>
            </tr>
            <tr>
              <td className={td}>{"Moon-sighting dua"}</td>
              <td className={td}>{"When the Ramadan crescent is seen"}</td>
              <td className={td}>{"Tirmidhi 3451 (hasan)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbi ighfir warham..."}</td>
              <td className={td}>{"Any day — mercy"}</td>
              <td className={td}>{"Quran 23:118"}</td>
            </tr>
            <tr>
              <td className={td}>{"Astaghfirullaha Rabbi..."}</td>
              <td className={td}>{"Any day — forgiveness"}</td>
              <td className={td}>{"General istighfar"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma ajirni minan-nar"}</td>
              <td className={td}>{"Any night — freedom from the Fire"}</td>
              <td className={td}>{"General dua (Quran 3:16)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Subhanal-Malikil-Quddus x3"}</td>
              <td className={td}>{"After witr"}</td>
              <td className={td}>{"Abu Dawud 1430 (sahih)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Aftara 'indakumus-sa'imun..."}</td>
              <td className={td}>{"For your host at iftar"}</td>
              <td className={td}>{"Abu Dawud 3854 (sahih)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Dua Qunoot"}</td>
              <td className={td}>{"In witr after taraweeh"}</td>
              <td className={td}>{"Abu Dawud 1425; Tirmidhi 464"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="your-daily-ramadan-dua-routine-7-moments" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Your Daily Ramadan Dua Routine — 7 Moments"}</h2>
        <p>{"Ramadan is not one dua; it is a day organised around dua. Here is the whole routine, seven moments from suhoor to suhoor:"}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Suhoor (last third of the night):"}</strong>{" Eat suhoor — there is blessing in it (Bukhari 1923). Make the intention in your heart. Then use the hour: istighfar and your own words, while Allah descends and answers (Bukhari 1145)."}</li>
          <li><strong>{"Fajr:"}</strong>{" After Fajr, say the morning adhkar — the full guide is on our "}<TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>{" page — and Sayyidul Istighfar once."}</li>
          <li><strong>{"Through the day:"}</strong>{" Your dua is not rejected while you fast (Tirmidhi 2526). Make it while you work, in sujood, and after every prayer — the "}<TextLink href="/duas/dua-after-salah">{"Dua after Salah"}</TextLink>{" guide has the full sequence."}</li>
          <li><strong>{"Before iftar:"}</strong>{" The last minutes of the fast are the softest time of the day. Make your biggest duas then — for yourself, your parents, your family, the Ummah."}</li>
          <li><strong>{"Iftar:"}</strong>{" Bismillah, a date or water, then \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" (Abu Dawud 2357). If someone fed you, say the host dua (Abu Dawud 3854)."}</li>
          <li><strong>{"After Isha — taraweeh and witr:"}</strong>{" Pray taraweeh, rest between the sets of four, then witr with Dua Qunoot, and after witr say \"Subhanal-Malikil-Quddus\" three times (Abu Dawud 1430)."}</li>
          <li><strong>{"Last ten nights:"}</strong>{" Add the Laylatul Qadr dua — \"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" — repeated abundantly, especially on the odd nights (Tirmidhi 3513; Bukhari 2017)."}</li>
        </ol>
        <p>{"From the first night to the last, the rule is the same: the whole month is mercy, forgiveness and freedom from the Fire, every night (Tirmidhi 682). Do not save any of it for one third of the month."}</p>
      </section>
      <section id="common-mistakes-with-ramadan-duas" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes With Ramadan Duas"}</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Saying the weak iftar dua as if it were the Sunnah."}</strong>{" \"Allahumma laka sumtu\" is da'if (Abu Dawud 2358). The authentic iftar dua is \"Dhahabaz-zama'u...\" (Abu Dawud 2357). Learn the strong one; if you say the weak one, know what it is."}</li>
          <li><strong>{"Saying the iftar dua before breaking the fast."}</strong>{" \"Dhahabaz-zama'u\" is in the past tense — the thirst "}<em>{"has"}</em>{" gone. Say it after your first sip or date, not before."}</li>
          <li><strong>{"Treating \"wa bisawmi ghadin\" as a required dua."}</strong>{" It is in no hadith book. Your fast is valid with the intention in your heart, made before Fajr (Abu Dawud 2454). Nobody's fast has ever been invalid because they did not say the words aloud."}</li>
          <li><strong>{"Dividing the month into three parts."}</strong>{" The \"first ten mercy, middle ten forgiveness, last ten freedom\" hadith is weak (Ibn Khuzaymah 1887), and freedom from the Fire is offered every night (Tirmidhi 682). Ask for mercy, forgiveness and freedom on every night of Ramadan."}</li>
          <li><strong>{"Treating the taraweeh tasbih as a Sunnah dua."}</strong>{" \"Subhana dhil-mulki wal-malakut\" has no basis in any hadith book. It is a later custom with a sound meaning — saying it is allowed, requiring it is not. The established duas of the night are Dua Qunoot in witr and \"Subhanal-Malikil-Quddus\" after witr."}</li>
          <li><strong>{"Only making dua at iftar."}</strong>{" The fasting person's dua is not rejected all day (Tirmidhi 2526), and the last third of the night — suhoor time — is when Allah answers (Bukhari 1145). Iftar is one moment, not the only one."}</li>
          <li><strong>{"Printing the \"Ashhadu an la ilaha illallah...\" wording as an iftar dua."}</strong>{" It has no source at all as an iftar dua. Do not teach it as one."}</li>
        </ol>
      </section>
      <section id="authenticity-and-grading-what-is-certain-what-is-weak" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity and Grading — What Is Certain, What Is Weak"}</h2>
        <p>{"This page keeps the gradings honest, because a dua page that hides its weak points is not trustworthy:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Sahih (authentic), no dispute:"}</strong>{" the intention is in the heart (Sahih al-Bukhari 1); suhoor is blessed (Sahih al-Bukhari 1923; Sahih Muslim 1095); Allah descends in the last third of the night (Sahih al-Bukhari 1145); fasting Ramadan with faith forgives past sins (Sahih al-Bukhari 38; Sahih Muslim 760); the gates of Paradise open in Ramadan (Sahih al-Bukhari 1899); seek Laylatul Qadr in the odd nights (Sahih al-Bukhari 2017; Sahih Muslim 1169); Sayyidul Istighfar (Sahih al-Bukhari 6306); the Prophet led taraweeh then stopped (Sahih al-Bukhari 2012); 'Umar gathered the people for taraweeh (Sahih al-Bukhari 2010); istighfar a hundred times a day (Sahih Muslim 2702)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" the iftar dua \"Dhahabaz-zama'u\" (Sunan Abi Dawud 2357 — hasan per al-Albani; ad-Daraqutni said its chain is sahih); the moon-sighting dua (Jami at-Tirmidhi 3451 — hasan); the fasting person's dua is not rejected (Jami at-Tirmidhi 2526 — hasan); freedom from the Fire every night (Jami at-Tirmidhi 682 — hasan); the intention before Fajr (Sunan Abi Dawud 2454 — sahih per al-Albani)."}</li>
          <li><strong>{"Sahih per al-Albani:"}</strong>{" the Laylatul Qadr dua (Jami at-Tirmidhi 3513; Sunan Ibn Majah 3850); the host dua at iftar (Sunan Abi Dawud 3854); \"Subhanal-Malikil-Quddus\" after witr (Sunan Abi Dawud 1430; Sunan an-Nasa'i 1751)."}</li>
          <li><strong>{"Quran (no grading question):"}</strong>{" \"Rabbi ighfir warham wa anta khayrur-rahimin\" (Quran 23:118); \"and in the hours before dawn they would ask forgiveness\" (Quran 3:17); Laylatul Qadr is better than a thousand months (Quran 97:3)."}</li>
          <li><strong>{"Weak — do not teach as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" dua:"}</strong>{" \"Allahumma laka sumtu wa 'ala rizqika aftartu\" (Sunan Abi Dawud 2358 — mursal, da'if per al-Albani); the three-ashra sermon (Ibn Khuzaymah 1887 — weak, munkar per Abu Hatim; al-Albani, Da'ifah 871)."}</li>
          <li><strong>{"No basis at all:"}</strong>{" \"Wa bisawmi ghadin nawaytu\" — in no hadith book; \"Ashhadu an la ilaha illallah, astaghfirullah...\" as an iftar dua — no source; the taraweeh tasbih \"Subhana dhil-mulki wal-malakut\" — no mention in any hadith, tafsir or fiqh book as a taraweeh dua. All three are later customs, not Sunnah. Saying them is not a sin; presenting them as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" words is the problem."}</li>
          <li><strong>{"Differed upon:"}</strong>{" \"The dua of the fasting person when he breaks his fast is not turned back\" (Sunan Ibn Majah 1753) — hasan per Shu'ayb al-Arna'ut, weak per al-Albani. The same meaning is established by Tirmidhi 2526, so we cite that one instead."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the dua for breaking fast?"}</h3>
        <p>{"The authentic dua for breaking fast is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" — \"The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills.\" (Sunan Abi Dawud 2357 — hasan) Say it after your first sip of water or first date at iftar, not before."}</p>
        <h3 className="font-display text-2xl">{"2. What is the iftar dua?"}</h3>
        <p>{"The iftar dua is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" (Sunan Abi Dawud 2357). It is said after breaking the fast, because its words are in the past tense — the thirst "}<em>{"has"}</em>{" gone. The popular \"Allahumma laka sumtu wa 'ala rizqika aftartu\" is recorded in Sunan Abi Dawud 2358 but graded weak (da'if) by al-Albani, so it should not be taught as the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" dua."}</p>
        <h3 className="font-display text-2xl">{"3. What is the dua for suhoor?"}</h3>
        <p>{"There is no fixed dua for suhoor. What the fast needs is the intention, and the intention is in the heart — decide tonight that you will fast tomorrow, before Fajr (Sunan Abi Dawud 2454). Say Bismillah before eating suhoor, eat it because there is blessing in it (Sahih al-Bukhari 1923), and use the last third of the night for istighfar and your own duas, when Allah answers (Sahih al-Bukhari 1145)."}</p>
        <h3 className="font-display text-2xl">{"4. Is there a dua for starting the fast?"}</h3>
        <p>{"No fixed dua from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" exists for starting the fast. The popular wording \"Wa bisawmi ghadin nawaytu min shahri Ramadan\" (\"I intend to fast tomorrow in the month of Ramadan\") appears in no hadith book. It is a later formula from prayer books. You may say it if it helps you focus, but it is not a Sunnah dua and your fast does not depend on it."}</p>
        <h3 className="font-display text-2xl">{"5. What is the dua for Laylatul Qadr?"}</h3>
        <p>{"\"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" — \"O Allah, You are Pardoning, You love pardon, so pardon me.\" (Jami at-Tirmidhi 3513; Sunan Ibn Majah 3850 — sahih) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught it to 'A'ishah for the Night of Power. Repeat it abundantly in the last ten nights, especially the odd nights."}</p>
        <h3 className="font-display text-2xl">{"6. What is the taraweeh dua?"}</h3>
        <p>{"The tasbih recited in the rest after every four rak'ahs is \"Subhana dhil-mulki wal-malakut...\" — but it is not a Sunnah dua; no hadith book mentions it as a taraweeh dua. It is a later custom with a sound meaning, and saying it is allowed. The established duas of the night are Dua Qunoot in witr and \"Subhanal-Malikil-Quddus\" three times after witr (Sunan Abi Dawud 1430)."}</p>
        <h3 className="font-display text-2xl">{"7. What are the duas for the three ashra of Ramadan?"}</h3>
        <p>{"The three duas people use are: first ten days, \"Rabbi ighfir warham wa anta khayrur-rahimin\" (Quran 23:118); second ten days, \"Astaghfirullaha Rabbi min kulli dhambin wa atubu ilayh\"; third ten days, \"Allahumma ajirni minan-nar\". But the division of Ramadan into mercy, forgiveness and freedom comes from a weak hadith (Ibn Khuzaymah 1887), and the whole month is mercy, forgiveness and freedom every night (Jami at-Tirmidhi 682). Say all three duas on any day of Ramadan."}</p>
        <h3 className="font-display text-2xl">{"8. What dua should I say in the last 10 days of Ramadan?"}</h3>
        <p>{"Repeat the Laylatul Qadr dua — \"Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni\" (Jami at-Tirmidhi 3513) — as much as you can, especially on the odd nights (21st, 23rd, 25th, 27th, 29th). Add Sayyidul Istighfar and istighfar, pray taraweeh, and stay up in the last third of the night. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would tighten his waist-wrapper and wake his family in the last ten nights (Sahih al-Bukhari 2024)."}</p>
        <h3 className="font-display text-2xl">{"9. What is the dua for forgiveness in Ramadan?"}</h3>
        <p>{"Sayyidul Istighfar — the master dua for forgiveness (Sahih al-Bukhari 6306), with a promise of Paradise for whoever says it with conviction. The full guide is on our Sayyidul Istighfar page. And remember the promise of the month: whoever fasts Ramadan out of faith and hoping for reward, his past sins will be forgiven (Sahih al-Bukhari 38)."}</p>
        <h3 className="font-display text-2xl">{"10. When is the best time for dua in Ramadan?"}</h3>
        <p>{"Three times stand out: the last third of the night at suhoor, when Allah descends and answers (Sahih al-Bukhari 1145); while you are fasting, because the fasting person's dua is not rejected (Jami at-Tirmidhi 2526); and in the minutes before iftar, when the fast is nearly over. In the last ten nights, add the odd nights for Laylatul Qadr (Sahih al-Bukhari 2017)."}</p>
        <h3 className="font-display text-2xl">{"11. Can I make dua while fasting?"}</h3>
        <p>{"Yes — and it is one of the best times for it. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said there are three whose supplication will not be rejected: a just ruler, a fasting person until he breaks his fast, and one who has been wronged (Jami at-Tirmidhi 2526). Make dua through the day, not only at iftar."}</p>
        <h3 className="font-display text-2xl">{"12. What dua do you say when you see the Ramadan moon?"}</h3>
        <p>{"\"Allahu Akbar. Allahumma ahillahu 'alayna bil-yumni wal-iman, was-salamati wal-islam, wat-tawfiqi lima tuhibbu Rabbana wa tarda. Rabbuna wa Rabbukallah.\" — \"O Allah, let this crescent rise upon us with blessing and faith, with safety and Islam, and with success in what You love and are pleased with.\" (Jami at-Tirmidhi 3451 — hasan)"}</p>
        <h3 className="font-display text-2xl">{"13. Is \"Allahumma laka sumtu\" an authentic dua?"}</h3>
        <p>{"It is recorded in Sunan Abi Dawud 2358, but its chain is mursal (broken) and al-Albani graded it da'if (weak). Its meaning is good, and many people say it, but the authentic iftar dua is \"Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah\" (Sunan Abi Dawud 2357, hasan). Use the strong one."}</p>
        <h3 className="font-display text-2xl">{"14. Is \"wa bisawmi ghadin nawaytu\" from the hadith?"}</h3>
        <p>{"No. It appears in no hadith collection — not Bukhari, Muslim, Abu Dawud, Tirmidhi, an-Nasa'i or Ibn Majah. It is a later wording from prayer books and Ramadan calendars. The intention to fast is made in the heart before Fajr, and getting up for suhoor to fast is itself the intention (Sunan Abi Dawud 2454)."}</p>
        <h3 className="font-display text-2xl">{"15. What is the dua for the first 10 days of Ramadan?"}</h3>
        <p>{"There is no specific dua fixed for the first ten days. The dua people use for the first ashra is \"Rabbi ighfir warham wa anta khayrur-rahimin\" (Quran 23:118) — \"My Lord, forgive and have mercy, and You are the best of the merciful.\" But the three-ashra division comes from a weak hadith (Ibn Khuzaymah 1887), and the whole month is mercy, forgiveness and freedom from the Fire every night. Say the dua on any day of Ramadan."}</p>
        <p className="leading-[1.7]"><em>{"Ramadan 2027 is expected to begin on Monday 8 February 2027 in Pakistan — Tuesday 9 February is possible if the moon is not sighted. The final dates rest with Pakistan's Central Ruet-e-Hilal Committee, so treat the 8th as expected, not final. Publish this page early and request indexing now, while the search season is still building."}</em></p>
        <p className="leading-[1.7]"><em>{"Next on TasbihHub: the full "}<TextLink href="/duas">{"daily duas hub"}</TextLink>{", where every pillar in this series lives."}</em></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
