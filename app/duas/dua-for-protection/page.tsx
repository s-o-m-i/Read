import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Protection: Evil Eye, Home & Family";
const description = "Duas for protection from evil eye, shaytan and harm — Arabic, transliteration and translation, with every source checked and graded.";
const canonical = "https://tasbihhub.com/duas/dua-for-protection";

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
    question: "1. What is the best dua for protection?",
    answer: `"Bismillahilladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i, wa huwas-Sami'ul-'Alim" — said three times in the morning and three times in the evening (Tirmidhi 3388, Abu Dawud 5088). With it, recite Surah al-Ikhlas, al-Falaq and an-Nas three times each, morning and evening — the Prophet ﷺ said they "will suffice you against everything" (Tirmidhi 3575).`,
  },
  {
    question: "2. What is the dua for protection from the evil eye?",
    answer: `The dua the Prophet ﷺ used for his grandsons al-Hasan and al-Husayn: "A'udhu bi kalimatillahit-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah" (Bukhari 3371). Daily protection is the three Quls and Ayat al-Kursi, morning and evening. And when you admire something, pray for blessing on it — "Barakallahu fih" or "Allahumma barik 'alayh" (Ibn Majah 3509).`,
  },
  {
    question: "3. Is the evil eye (nazar) real in Islam?",
    answer: `Yes. The Prophet ﷺ said: "The effect of the evil eye is real" (Bukhari 5740, Muslim 2187). But it only harms by Allah's permission, and it is not the cause of every problem — check worldly causes first, seek treatment, and do ruqyah alongside real help.`,
  },
  {
    question: "4. What is the dua for protection from black magic (sihr)?",
    answer: `Recite Surah al-Fatiha, Ayat al-Kursi, the last two verses of al-Baqarah, and the three Quls as ruqyah — and recite Surah al-Baqarah in the home, because "the magicians cannot withstand it" (Muslim 804). Do it yourself; do not pay strangers for "special" cures, and never give anyone your photo or clothes for ruqyah.`,
  },
  {
    question: "5. What is the dua for entering home?",
    answer: `There is no set dua for entering home in the authentic hadiths. The teaching is to mention Allah as you enter — say Bismillah — and greet your family with salam (Muslim 2018). The long "Bismillahi walajna" dua printed on many websites is weak (Abu Dawud 5096, da'if per al-Albani).`,
  },
  {
    question: "6. What is the dua for leaving home?",
    answer: `"Bismillah, tawakkaltu 'alallah, la hawla wa la quwwata illa billah" — "In the name of Allah. I place my trust in Allah. There is no power and no strength except through Allah" (Abu Dawud 5095, sahih per al-Albani). It is said to you: "You are guided, sufficed and protected." Umm Salamah's dua (Abu Dawud 5094) is the second one to learn.`,
  },
  {
    question: "7. How do I protect my children from the evil eye?",
    answer: `Say over them: "U'idhukuma bi kalimatillahit-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah" — for one boy "U'idhuka", for one girl "U'idhuki" (Bukhari 3371). Morning and evening, and when you fear for them. If a child is already affected, recite Jibril's ruqyah over them (Muslim 2186).`,
  },
  {
    question: "8. What should I say when I admire something, so my eye does not harm it?",
    answer: `Pray for blessing on it: "Barakallahu fih" (May Allah bless it) or "Allahumma barik 'alayh" (O Allah, bless him/it). The Prophet ﷺ said: "If he sees something that he likes, then let him pray for blessing for him" (Ibn Majah 3509). Saying "Ma sha Allah" is also good — it is from the Quran (18:39).`,
  },
  {
    question: "9. Does Ayat al-Kursi protect you at night?",
    answer: `Yes. The Prophet ﷺ confirmed it in the story of Abu Hurayrah and the thief: recite Ayat al-Kursi when you go to bed, and Allah will appoint a guard over you, and no devil will come near you until morning (Bukhari 2311). Recite it once after every prayer too (an-Nasa'i 9848).`,
  },
  {
    question: "10. Can I wear a taweez for protection?",
    answer: `No. "Whoever hangs an amulet has committed shirk" (Musnad Ahmad 17422, sahih per al-Albani). Protection in Islam is in words you say — the Quran and the authentic duas — not in objects you wear or hang on a wall.`,
  },
  {
    question: "11. What is the dua for protection from shaytan?",
    answer: `Say "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir" 100 times a day — it is a protection from shaytan that day until evening (Bukhari 3293, Muslim 2691). When whispers come, say "A'udhu billahi minash-shaytanir-rajim" (Quran 16:98).`,
  },
  {
    question: "12. What is the dua for protection from enemies?",
    answer: `"Hasbunallahu wa ni'mal-wakil" — "Allah is enough for us" (Quran 3:173; Ibrahim said it at the fire, Bukhari 4563). And when you fear a group of people: "Allahumma inna naj'aluka fi nuhurihim, wa na'udhu bika min shururihim" (Abu Dawud 1537, sahih per al-Albani).`,
  },
  {
    question: "13. How do I protect my home from shaytan?",
    answer: `Mention Allah when you enter (Muslim 2018), greet your family, and recite Surah al-Baqarah in the house — "shaytan flees from the house in which Surah al-Baqarah is recited" (Muslim 780). Pray some of your voluntary prayers at home too — "do not make your houses into graves."`,
  },
  {
    question: "14. What protects from the Dajjal?",
    answer: `Memorise the first ten verses of Surah al-Kahf (Muslim 809) — the last ten are named in another narration, so learn both if you can. And seek refuge from the trial of the Dajjal in every prayer, after the tashahhud (Muslim 588).`,
  },
  {
    question: "15. Do protection duas replace locks, medicine, or real precautions?",
    answer: `No. "Tie your camel, then trust in Allah" (Tirmidhi 2517). Lock the door, wear the seatbelt, see the doctor — and say the dua. The dua is your part; the outcome is Allah's.`,
  },
];

const toc = [
  { id: "bismillahilladhi-la-yadurru", label: "Bismillahilladhi La Yadurru — The Dua That Covers Everything" },
  { id: "the-three-quls", label: "The Three Quls — Surah al-Ikhlas, al-Falaq and an-Nas" },
  { id: "ayat-al-kursi", label: "Ayat al-Kursi — The Greatest Verse for Protection" },
  { id: "the-evil-eye-nazar", label: "The Evil Eye (Nazar) — Is It Real, and What Protects You" },
  { id: "protecting-your-children", label: "Protecting Your Children" },
  { id: "protecting-your-home", label: "Protecting Your Home — Leaving, Entering, and Surah al-Baqarah" },
  { id: "when-you-stop-somewhere", label: "When You Stop Somewhere — A'udhu Bi Kalimatillah" },
  { id: "protection-from-shaytan", label: "Protection From Shaytan" },
  { id: "protection-from-enemies", label: "Protection From Enemies and People Who Mean Harm" },
  { id: "protection-from-the-dajjal", label: "Protection From the Dajjal" },
  { id: "protection-from-disease", label: "Protection From Disease — A Short Note" },
  { id: "when-to-make-dua-for-protection", label: "When to Make Dua for Protection" },
  { id: "dua-for-protection-at-a-glance", label: "Dua for Protection at a Glance" },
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
    acceptedAnswer: { "@type": "Answer", text: item.answer },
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

function Quote({ t }: { t: string }) {
  return (
    <blockquote className="rounded-3xl border border-[var(--line)] border-l-4 border-l-[var(--gold-soft)] bg-[var(--bg-elevated)] p-5 not-italic leading-[1.7]">
      <Rich text={t} />
    </blockquote>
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
        {rows.map(([arabic, transliteration, meaning]) => (
          <tr key={arabic}>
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
        {rows.map((row) => (
          <tr key={row[0]}>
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

export default function DuaForProtectionPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Protection" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Protection: Evil Eye, Home & Family"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
        <P t={`The best dua for protection is **"Bismillahilladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i, wa huwas-Sami'ul-'Alim"** — "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm" — said three times in the morning and three times in the evening (Tirmidhi 3388, Abu Dawud 5088). With it, recite Surah al-Ikhlas, al-Falaq and an-Nas three times each, morning and evening — the Prophet ﷺ said they "will suffice you against everything" (Tirmidhi 3575).`} />
        <P t={`Protection in Islam is not a charm you wear or a verse you hang on a wall. It is words you say, every day, with trust in Allah — at home, when you leave, at night, and over your children. This guide gives you those words in Arabic, transliteration and translation, with every source checked and graded.`} />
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

      <Section id="bismillahilladhi-la-yadurru" title="Bismillahilladhi La Yadurru — The Dua That Covers Everything">
        <P t={`If you learn only one protection dua, learn this one. 'Uthman ibn 'Affan reported that the Prophet ﷺ said:`} />
        <Quote t={`"There is no servant who says, in the morning of every day and the evening of every night, 'In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing' — three times — except that nothing will harm him." (Tirmidhi 3388, Abu Dawud 5088)`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"} />
        <Translit text={"Bismillahilladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i, wa huwas-Sami'ul-'Alim."} />
        <P t={`**Translation:** "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing."`} />
        <P t={`**When:** Three times in the morning (after Fajr) and three times in the evening (after 'Asr or Maghrib). The hadith promises protection from sudden affliction until the next one — morning to evening, evening to morning.`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="Bismillahilladhi La Yadurru — word by word"
          rows={[
            ["بِسْمِ", "Bismi", "In the name of"],
            ["اللَّهِ", "Allahi", "Allah"],
            ["الَّذِي", "alladhi", "who"],
            ["لاَ يَضُرُّ", "la yadurru", "nothing causes harm"],
            ["مَعَ اسْمِهِ", "ma'asmihi", "with His name"],
            ["شَيْءٌ", "shay'un", "anything"],
            ["فِي الأَرْضِ", "fil-ardi", "on earth"],
            ["وَلاَ فِي السَّمَاءِ", "wa la fis-sama'i", "nor in the heaven"],
            ["وَهُوَ السَّمِيعُ", "wa huwas-Sami'u", "and He is the All-Hearing"],
            ["الْعَلِيمُ", "al-'Alim", "the All-Knowing"],
          ]}
        />
        <P t={`**The story behind it.** The narrator of this hadith, Aban ibn 'Uthman, had been struck by partial paralysis. A man who heard him tell the hadith looked at him in surprise. Aban said: "Why are you looking at me? By Allah, I did not lie about 'Uthman, nor did 'Uthman lie about the Prophet ﷺ. But on the day I was struck, I was angry and forgot to say it." The protection is in the saying — every morning, every evening, without missing a day.`} />
        <P t={`**Grading:** At-Tirmidhi called it *hasan sahih gharib*. Al-Albani classed it sahih. One honest note: some websites attribute this dua to Sahih al-Bukhari. It is not in Bukhari — it is in Tirmidhi (3388) and Abu Dawud (5088).`} />
      </Section>

      <Section id="the-three-quls" title="The Three Quls — Surah al-Ikhlas, al-Falaq and an-Nas">
        <P t={`The second half of the daily shield is the three short surahs, each three times, morning and evening. 'Abdullah ibn Khubayb went out on a dark, rainy night looking for the Prophet ﷺ. When he found him, the Prophet ﷺ said: "Say: 'Qul huwa Allahu Ahad' and the two surahs of refuge, in the evening and in the morning, three times, and they will suffice you against everything." (Tirmidhi 3575, Abu Dawud 5082)`} />
        <P t={`**Surah al-Ikhlas (112):**`} />
        <ArabicBlock text={"قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"} />
        <Translit text={"Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakullahu kufuwan ahad."} />
        <P t={`**Translation:** "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. And there is none comparable to Him."`} />
        <P t={`**Surah al-Falaq (113) — the surah of refuge from the envier:**`} />
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"} />
        <Translit text={"Qul a'udhu bi rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-'uqad. Wa min sharri hasidin idha hasad."} />
        <P t={`**Translation:** "Say: I seek refuge in the Lord of daybreak, from the evil of what He has created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies."`} />
        <P t={`**Word by word — Surah al-Falaq:**`} />
        <WordTable
          label="Surah al-Falaq — word by word"
          rows={[
            ["قُلْ", "Qul", "Say"],
            ["أَعُوذُ", "a'udhu", "I seek refuge"],
            ["بِرَبِّ", "bi rabbi", "in the Lord of"],
            ["الْفَلَقِ", "al-falaq", "daybreak"],
            ["مِن شَرِّ", "min sharri", "from the evil of"],
            ["مَا خَلَقَ", "ma khalaq", "what He has created"],
            ["غَاسِقٍ", "ghasiqin", "darkness"],
            ["إِذَا وَقَبَ", "idha waqab", "when it settles"],
            ["النَّفَّاثَاتِ", "an-naffathati", "those who blow"],
            ["فِي الْعُقَدِ", "fil-'uqad", "on knots"],
            ["حَاسِدٍ", "hasidin", "an envier"],
            ["إِذَا حَسَدَ", "idha hasad", "when he envies"],
          ]}
        />
        <P t={`**Surah an-Nas (114):**`} />
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ"} />
        <Translit text={"Qul a'udhu bi rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas."} />
        <P t={`**Translation:** "Say: I seek refuge in the Lord of mankind, the King of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the hearts of mankind, from among the jinn and mankind."`} />
        <P t={`**When:** Three times each, morning and evening. And at bedtime, the Prophet ﷺ would recite all three into his cupped hands, blow lightly into them, and wipe over his body, starting with his head and face — three times (Bukhari 5017). See the full bedtime routine on our [Dua for Sleeping](/duas/dua-for-sleeping) page.`} />
        <P t={`**Grading:** At-Tirmidhi called the three-Quls hadith *hasan sahih gharib*. Al-Albani and Ibn Hajar graded it hasan; an-Nawawi called its chain sahih.`} />
      </Section>

      <Section id="ayat-al-kursi" title="Ayat al-Kursi — The Greatest Verse for Protection">
        <P t={`Ayat al-Kursi (Quran 2:255) is the greatest verse in the Quran (Muslim 810). For protection, two moments matter most:`} />
        <P t={`**At night.** Abu Hurayrah was guarding the zakat food when a man came stealing, three nights in a row. On the third night the man said: "When you go to bed, recite Ayat al-Kursi — Allah will appoint a guard over you, and no devil will come near you until morning." The Prophet ﷺ said: "He told you the truth, though he is a liar" — the thief was a shaytan (Bukhari 2311).`} />
        <P t={`**After every prayer.** "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing stands between him and Paradise except death" (an-Nasa'i, al-Kubra 9848, sahih per al-Albani).`} />
        <P t={`The full verse, with word-by-word meaning and the story, is on our [Ayat al-Kursi](/duas/ayat-al-kursi) page. For this page, the rule is simple: Ayat al-Kursi once in the morning, once in the evening, once after every prayer, and once before sleep.`} />
      </Section>

      <Section id="the-evil-eye-nazar" title="The Evil Eye (Nazar) — Is It Real, and What Protects You">
        <P t={`**Yes, it is real.** The Prophet ﷺ said: "The effect of the evil eye is real" (Bukhari 5740, Muslim 2187). And: "If anything would precede the decree, it would be the evil eye" (Muslim 2188) — emphasis, not an exception. Nothing happens outside Allah's decree, but the eye is a real cause within it, like illness or an accident.`} />
        <P t={`**The story that teaches it.** Sahl ibn Hunayf was bathing when 'Amir ibn Rabi'ah passed by and said: "I have never seen such beautiful skin, not even the skin of a virgin in seclusion." Sahl collapsed on the spot. When the Prophet ﷺ was told, he said: "Why would any one of you kill his brother? If he sees something in his brother that he likes, then let him pray for blessing for him." Then he told 'Amir to wash, and the water was poured over Sahl, and he rose unharmed (Ibn Majah 3509, Ahmad 15550, Malik 1747).`} />
        <P t={`**What to say when you admire something.** The command is to pray for blessing on what you admire. Any prayer for blessing fulfils it. The common wordings:`} />
        <Ul
          items={[
            `**Barakallahu fih** — "May Allah bless it (or him)."`,
            `**Allahumma barik 'alayh** — "O Allah, bless him (or it)."`,
            `**Ma sha Allah, tabarak Allah** — "What Allah has willed; blessed is Allah." The phrase is from the Quran (18:39), where a believer tells his friend he should have said it on entering his garden.`,
          ]}
        />
        <P t={`One honest correction: a hadith is often quoted promising that whoever says "Ma sha Allah la quwwata illa billah" when given a blessing will never see harm in it. That hadith is **weak** (Abu Ya'la, da'if per the scholars). Say "Ma sha Allah" because it is Quranic — not because of that narration.`} />
        <P t={`**The envier's verse.** Surah al-Falaq ends with it: "and from the evil of an envier when he envies" (113:5). The Quran itself teaches you to seek refuge from hasad — so the protection from the evil eye is, first of all, the three Quls and Ayat al-Kursi, every morning and evening.`} />
      </Section>

      <Section id="protecting-your-children" title="Protecting Your Children">
        <P t={`The Prophet ﷺ used to seek refuge for his grandsons al-Hasan and al-Husayn with these words, and he said that Ibrahim used the same words for Isma'il and Ishaq (Bukhari 3371):`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ"} />
        <Translit text={"A'udhu bi kalimatillahit-tammah, min kulli shaytanin wa hammah, wa min kulli 'aynin lammah."} />
        <P t={`**Translation:** "I seek refuge in the perfect words of Allah from every devil and every harmful creature, and from every harmful eye."`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="Dua for children — word by word"
          rows={[
            ["أَعُوذُ", "A'udhu", "I seek refuge"],
            ["بِكَلِمَاتِ اللَّهِ", "bi kalimatillahi", "in the perfect words of Allah"],
            ["التَّامَّةِ", "at-tammah", "the perfect (complete)"],
            ["مِنْ كُلِّ", "min kulli", "from every"],
            ["شَيْطَانٍ", "shaytanin", "devil"],
            ["وَهَامَّةٍ", "wa hammah", "and harmful creature"],
            ["وَمِنْ كُلِّ", "wa min kulli", "and from every"],
            ["عَيْنٍ لاَمَّةٍ", "'aynin lammah", "harmful eye"],
          ]}
        />
        <P t={`**How to say it over a child:** For two children, say **U'idhukuma** ("I seek refuge for you two") instead of A'udhu. For one boy, **U'idhuka**; for one girl, **U'idhuki**. The rest of the dua stays the same. There is no fixed count in the hadith — say it once, morning and evening, and when you fear for them.`} />
        <P t={`**If someone is already affected — ruqyah you can do yourself.** Jibril came to the Prophet ﷺ and said: "In the name of Allah I perform ruqyah for you, from everything that harms you, from the evil of every soul or envious eye. Allah will heal you. In the name of Allah I perform ruqyah for you." (Muslim 2186)`} />
        <ArabicBlock text={"بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنٍ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ"} />
        <Translit text={"Bismillahi arqika, min kulli shay'in yu'dhika, min sharri kulli nafsin aw 'aynin hasid, Allahu yashfika, bismillahi arqik."} />
        <P t={`Recite it over the person, with your right hand on their head or shoulder. You can also recite Surah al-Fatiha as ruqyah (Bukhari 5736) and the three Quls. Do it yourself — that is the Sunnah. Paying someone for ruqyah is permitted (the Companions took payment for it, Bukhari 5736), but the best ruqyah is your own, for your own family.`} />
      </Section>

      <Section id="protecting-your-home" title="Protecting Your Home — Leaving, Entering, and Surah al-Baqarah">
        <h3 className="font-display text-2xl">{"The dua for leaving home"}</h3>
        <P t={`When you leave the house, say:`} />
        <ArabicBlock text={"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"} />
        <Translit text={"Bismillah, tawakkaltu 'alallah, la hawla wa la quwwata illa billah."} />
        <P t={`**Translation:** "In the name of Allah. I place my trust in Allah. There is no power and no strength except through Allah."`} />
        <P t={`It will be said to you at that time: "You are guided, sufficed and protected." The devils move away from you, and one devil says to another: "How can you deal with a man who has been guided, sufficed and protected?" (Abu Dawud 5095, sahih per al-Albani)`} />
        <P t={`**Word by word:**`} />
        <WordTable
          label="Dua for leaving home — word by word"
          rows={[
            ["بِسْمِ اللَّهِ", "Bismillah", "In the name of Allah"],
            ["تَوَكَّلْتُ", "tawakkaltu", "I place my trust"],
            ["عَلَى اللَّهِ", "'alallah", "in Allah"],
            ["لَا حَوْلَ", "la hawla", "there is no power"],
            ["وَلَا قُوَّةَ", "wa la quwwata", "and no strength"],
            ["إِلَّا بِاللَّهِ", "illa billah", "except through Allah"],
          ]}
        />
        <P t={`**The second leaving dua.** Umm Salamah reported that the Prophet ﷺ never went out of her house without raising his eyes to the sky and saying:`} />
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ أَوْ أَزِلَّ أَوْ أُزَلَّ أَوْ أَظْلِمَ أَوْ أُظْلَمَ أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ"} />
        <Translit text={"Allahumma inni a'udhu bika an adilla aw udalla, aw azilla aw uzalla, aw azlima aw uzlama, aw ajhala aw yujhala 'alayya."} />
        <P t={`**Translation:** "O Allah, I seek refuge in You lest I go astray or be led astray, or slip or be made to slip, or do wrong or be wronged, or act foolishly or be treated foolishly." (Abu Dawud 5094, sahih per al-Albani)`} />
        <P t={`Each pair has two sides: the harm you might do to others, and the harm others might do to you.`} />
        <h3 className="font-display text-2xl">{"Entering home — what the authentic hadiths actually teach"}</h3>
        <P t={`There is **no set dua for entering home** in the authentic hadiths. What they teach is simpler: mention Allah as you come in. Jabir ibn 'Abdullah reported the Prophet ﷺ said: "When a man enters his home and remembers Allah upon entering and when eating, Shaytan says: 'You have no lodging for the night and no supper.' If he enters without remembering Allah upon entering, Shaytan says: 'You have found lodging for the night.'" (Muslim 2018)`} />
        <P t={`So say **Bismillah** as you come in, greet your family with **As-salamu 'alaykum** (Quran 24:61 — "greet one another with a blessed, good greeting from Allah"), and say Bismillah again before eating.`} />
        <P t={`**The honest correction.** Many websites print a longer entering-home dua — "Bismillahi walajna, wa bismillahi kharajna, wa 'ala rabbina tawakkalna" — as if it were established. Its narration (Abu Dawud 5096) is **weak** (da'if per al-Albani). You may say it, but do not teach it as a Sunnah dua. The authentic practice is Muslim 2018: mention Allah's name.`} />
        <h3 className="font-display text-2xl">{"Surah al-Baqarah in the home"}</h3>
        <P t={`"Do not make your houses into graves. Indeed, Shaytan flees from the house in which Surah al-Baqarah is recited." (Muslim 780)`} />
        <P t={`And: "Read Surah al-Baqarah, for reciting it regularly is a blessing, and forsaking it is a cause of regret, and the magicians cannot withstand it." (Muslim 804)`} />
        <P t={`Practical points:`} />
        <Ul
          items={[
            `It must be recited by someone in the household — a recording does not count (Ibn 'Uthaymin). It does not need to be loud, and it does not need to be finished in one sitting; it can be shared among the family.`,
            `The narration that says shaytan will not enter for three nights/days (Ibn Hibban) has a **weak** chain. The narration about the **last two verses** of al-Baqarah — "the devil cannot approach a house in which they are recited for three nights" (Ahmad, good chain, an-Nu'man ibn Bashir) — is the one to rely on. Recite the last two verses (2:285-286) at night; see the full routine on our [Dua for Sleeping](/duas/dua-for-sleeping) page.`,
          ]}
        />
      </Section>

      <Section id="when-you-stop-somewhere" title="When You Stop Somewhere — A'udhu Bi Kalimatillah">
        <P t={`Khawlah bint Hakim reported that the Prophet ﷺ said: "Whoever stops at a place and says: 'I seek refuge in the perfect words of Allah from the evil of that which He has created' — nothing will harm him until he moves on from that place." (Muslim 2708)`} />
        <ArabicBlock text={"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"} />
        <Translit text={"A'udhu bi kalimatillahit-tammati min sharri ma khalaq."} />
        <P t={`**Translation:** "I seek refuge in the perfect words of Allah from the evil of that which He has created."`} />
        <P t={`**The scorpion story.** A man came to the Prophet ﷺ and said: "What trouble I suffered from a scorpion which stung me last night!" He said: "Had you said in the evening, 'I seek refuge in the perfect words of Allah from the evil of that which He has created,' it would not have harmed you." (Muslim 2709)`} />
        <P t={`Say it three times in the evening (Tirmidhi 3437), and whenever you stop somewhere new — a hotel, a new house, a campsite, a hospital room. See the full travel routine on our [Dua for Travelling](/duas/dua-for-travelling) page.`} />
      </Section>

      <Section id="protection-from-shaytan" title="Protection From Shaytan">
        <P t={`**The 100-times dhikr.** "Whoever says, 'La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir' — 100 times in a day — it will be a protection for him from shaytan that day until evening." (Bukhari 3293, Muslim 2691)`} />
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"} />
        <Translit text={"La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir."} />
        <P t={`**Translation:** "There is no god but Allah alone, with no partner. To Him belongs the kingdom, and to Him belongs all praise, and He has power over all things."`} />
        <P t={`**When whispers come.** "And if an evil whisper comes to you from Shaytan, then seek refuge in Allah. Indeed, He is Hearing and Knowing." (Quran 7:200) Say **A'udhu billahi minash-shaytanir-rajim** — "I seek refuge in Allah from the accursed shaytan" (Quran 16:98). And at night, Ayat al-Kursi — "no devil will come near you until morning" (Bukhari 2311).`} />
      </Section>

      <Section id="protection-from-enemies" title="Protection From Enemies and People Who Mean Harm">
        <P t={`**Hasbunallahu wa ni'mal-wakil.** "Allah is enough for us, and He is the best One to entrust our affairs to." (Quran 3:173) When Ibrahim was thrown into the fire, these were his last words: "Allah is enough for me" (Bukhari 4563). Say it when you are afraid, when someone powerful is against you, when you have done all you can and the rest is not in your hands.`} />
        <P t={`**When you fear a group of people.** Abu Musa al-Ash'ari reported that when the Prophet ﷺ feared a group of people, he would say:`} />
        <ArabicBlock text={"اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ"} />
        <Translit text={"Allahumma inna naj'aluka fi nuhurihim, wa na'udhu bika min shururihim."} />
        <P t={`**Translation:** "O Allah, we place You at their throats, and we seek refuge in You from their evils." (Abu Dawud 1537, sahih per al-Albani; al-Hakim graded it sahih and adh-Dhahabi agreed. Some websites label it weak — the stronger scholarly view is that it is sahih.)`} />
        <P t={`Literally it says "we place You at their throats": you put Allah between yourself and them.`} />
        <P t={`**Allahummak-finihim bima shi't.** "O Allah, suffice me against them however You wish." (Muslim 3005) The Prophet ﷺ told it in the story of the boy and the king — the boy, facing a king who wanted to kill him, said these words, and Allah saved him. It is in Hisnul Muslim (132) as the dua for when you fear people.`} />
      </Section>

      <Section id="protection-from-the-dajjal" title="Protection From the Dajjal">
        <P t={`The Dajjal is the greatest trial before the Day of Judgement — a false messiah who will claim divinity, with wonders that deceive. The Prophet ﷺ gave two protections:`} />
        <P t={`**Memorise the first ten verses of Surah al-Kahf.** "Whoever memorises the first ten verses of Surah al-Kahf will be protected from the Dajjal." (Muslim 809) In the narration right after it (809b), one narrator reported it as the **last** ten verses instead — so learn both if you can, starting with the first ten (18:1-10).`} />
        <P t={`**Seek refuge from the Dajjal in every prayer.** After the tashahhud, before the salam, the Prophet ﷺ taught: "O Allah, I seek refuge in You from the punishment of the grave, from the torment of the Fire, from the trials of life and death, and from the evil of the trial of al-Masih ad-Dajjal." (Muslim 588)`} />
      </Section>

      <Section id="protection-from-disease" title="Protection From Disease — A Short Note">
        <P t={`The full guide is on our [Dua for Shifa](/duas/dua-for-shifa) page. The one dua that belongs here is the Prophet's ﷺ own protection from disease:`} />
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَمِنْ سَيِّئِ الأَسْقَامِ"} />
        <Translit text={"Allahumma inni a'udhu bika minal-barasi wal-jununi wal-judhami, wa min sayyi'il-asqam."} />
        <P t={`**Translation:** "O Allah, I seek refuge in You from leprosy, madness, leprosy (judham), and evil diseases." (Abu Dawud 1554, sahih per al-Albani)`} />
      </Section>

      <Section id="when-to-make-dua-for-protection" title="When to Make Dua for Protection">
        <TextTable
          label="When to make dua for protection"
          headers={["Moment", "What to say"]}
          rows={[
            ["Morning (after Fajr)", "Bismillahilladhi x3, three Quls x3 each, Ayat al-Kursi x1, 100x tahlil"],
            ["Evening (after 'Asr/Maghrib)", "Bismillahilladhi x3, three Quls x3 each, Ayat al-Kursi x1, A'udhu bi kalimatillah x3"],
            ["Before sleep", "Ayat al-Kursi x1, three Quls into cupped hands x3, last two verses of al-Baqarah"],
            ["Leaving home", "Bismillah, tawakkaltu 'alallah (Abu Dawud 5095) + Umm Salamah's dua (5094)"],
            ["Entering home", "Bismillah + salam (Muslim 2018)"],
            ["Stopping somewhere new", "A'udhu bi kalimatillah (Muslim 2708)"],
            ["Over your children", "U'idhukuma bi kalimatillah (Bukhari 3371)"],
            ["When afraid", "Hasbunallahu (Quran 3:173) + Allahumma inna naj'aluka (Abu Dawud 1537)"],
            ["After every prayer", "Ayat al-Kursi (an-Nasa'i 9848) + tashahhud refuge (Muslim 588)"],
          ]}
        />
        <P t={`The full morning and evening routines are on our [Morning Adhkar](/adhkar/morning-adhkar) and [Evening Adhkar](/adhkar/evening-adhkar) pages.`} />
      </Section>

      <Section id="dua-for-protection-at-a-glance" title="Dua for Protection at a Glance">
        <TextTable
          label="Dua for protection at a glance"
          headers={["Dua", "When", "Source"]}
          rows={[
            ["Bismillahilladhi la yadurru", "x3 morning + evening", "Tirmidhi 3388, Abu Dawud 5088"],
            ["Three Quls (Ikhlas, Falaq, Nas)", "x3 each, morning + evening, bedtime", "Tirmidhi 3575, Abu Dawud 5082, Bukhari 5017"],
            ["Ayat al-Kursi", "Morning, evening, after prayer, bedtime", "Bukhari 2311, Muslim 810, an-Nasa'i 9848"],
            ["Hasan/Husayn dua (Bukhari 3371)", "Over children, morning + evening", "Bukhari 3371"],
            ["Jibril's ruqyah", "Over someone affected", "Muslim 2186"],
            ["Leaving-home dua", "Every time you go out", "Abu Dawud 5095"],
            ["Umm Salamah's dua", "Every time you go out", "Abu Dawud 5094"],
            ["A'udhu bi kalimatillah", "Evening x3, stopping somewhere", "Muslim 2708, 2709, Tirmidhi 3437"],
            ["100x tahlil", "Daily, morning", "Bukhari 3293, Muslim 2691"],
            ["Hasbunallahu", "When afraid", "Quran 3:173, Bukhari 4563"],
            ["Allahumma inna naj'aluka", "When fearing people", "Abu Dawud 1537"],
            ["First 10 of al-Kahf", "Memorise, and Fridays", "Muslim 809"],
            ["Disease dua", "Morning + evening", "Abu Dawud 1554"],
          ]}
        />
      </Section>

      <Section id="a-7-day-plan-to-build-the-habit" title="A 7-Day Plan to Build the Habit">
        <P t={`**Day 1 — Morning only.** After Fajr: Bismillahilladhi x3 + the three Quls x3 each. That is 4 minutes. Do not add anything else today.`} />
        <P t={`**Day 2 — Add the evening.** After 'Asr or Maghrib: the same set again, plus A'udhu bi kalimatillah x3.`} />
        <P t={`**Day 3 — Add the door.** Leaving home: Bismillah, tawakkaltu 'alallah. Coming home: Bismillah + salam. Say them out loud so your family hears and learns.`} />
        <P t={`**Day 4 — Add the night.** Before sleep: Ayat al-Kursi once, then the three Quls into your cupped hands, blow lightly, wipe over your body — three times.`} />
        <P t={`**Day 5 — Add your children.** Morning and evening, say U'idhukuma over them. If you have one child, U'idhuka (boy) or U'idhuki (girl).`} />
        <P t={`**Day 6 — Add the home.** Recite Surah al-Baqarah in the house — in parts if you cannot finish it at once — and the last two verses at night.`} />
        <P t={`**Day 7 — Add the 100x.** After Fajr, say the tahlil 100 times. Count on your fingers or the TasbihHub counter. Then keep the whole set going: morning, evening, door, night. That is the habit.`} />
        <P t={`Practise each dua with the counter on [TasbihHub](/) — set the count (3, 7, or 100) and repeat until it is in your memory.`} />
      </Section>

      <Section id="10-common-mistakes" title="10 Common Mistakes">
        <P t={`**1. Wearing a taweez or amulet.** "Whoever hangs an amulet has committed shirk." (Musnad Ahmad 17422, sahih per al-Albani) Protection is in words you say, not objects you wear. A verse hung on a wall does not protect a house — reciting it does.`} />
        <P t={`**2. Writing Ayat al-Kursi on paper and placing it at the door.** Some websites teach this. It is not from the Sunnah. The Prophet ﷺ taught recitation, not decoration.`} />
        <P t={`**3. Saying Bismillahilladhi is "in Bukhari".** It is not. It is Tirmidhi 3388 and Abu Dawud 5088. Citing the wrong book is a small error, but it is an error — and it is on many protection pages.`} />
        <P t={`**4. Teaching the walajna entering-home dua as Sunnah.** Its narration (Abu Dawud 5096) is weak. The authentic teaching is Muslim 2018: mention Allah as you enter.`} />
        <P t={`**5. Quoting the Ma sha Allah eye hadith as if it were sahih.** The narration promising no harm to a blessing you say "Ma sha Allah la quwwata illa billah" over is weak. The phrase itself is Quran (18:39) — say it as Quran.`} />
        <P t={`**6. Fixed counts with no source.** "Hasbunallahu 3 times after sunrise" and similar counts appear on protection pages with no hadith behind the number. Say Hasbunallahu as much as you like — but do not present a count as Sunnah when it is not.`} />
        <P t={`**7. Treating protection duas as a guarantee.** The duas are means, not magic. Aban ibn 'Uthman forgot the dua one day and was struck — and he still told the hadith honestly. Allah protects whom He wills, when He wills. The dua is your part; the outcome is His.`} />
        <P t={`**8. Dua instead of real precautions.** Lock the door, wear the seatbelt, see the doctor, and say the dua. The Prophet ﷺ said: "Tie your camel, then trust in Allah" (Tirmidhi 2517). Protection duas do not replace locks, medicine, or common sense.`} />
        <P t={`**9. Blaming every problem on the evil eye.** The eye is real, but not every illness, failed exam or broken thing is nazar. Check the worldly causes first, seek treatment, and do ruqyah alongside — not instead of — real help.`} />
        <P t={`**10. Paying strangers for ruqyah when you can do it yourself.** Payment is permitted (Bukhari 5736), but the best ruqyah is your own voice, over your own family, with the Quran and the authentic duas on this page. Never pay someone who asks for your photo, your clothes, or money for a "special" cure — that is not ruqyah, it is a scam.`} />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & Grading">
        <P t={`Every dua on this page carries its source, and the grading where it matters:`} />
        <Ul
          items={[
            `**Sahih (authentic):** Bismillahilladhi (Abu Dawud 5088, sahih per al-Albani), leaving-home dua (Abu Dawud 5095), Umm Salamah's dua (Abu Dawud 5094), Hasan/Husayn dua (Bukhari 3371), Ayat al-Kursi at night (Bukhari 2311), Jibril's ruqyah (Muslim 2186), A'udhu bi kalimatillah (Muslim 2708/2709), 100x tahlil (Bukhari 3293), Kahf (Muslim 809), tashahhud refuge (Muslim 588), Baqarah in the home (Muslim 780), disease dua (Abu Dawud 1554).`,
            `**Hasan (good):** Three Quls (Tirmidhi 3575 — hasan sahih gharib per at-Tirmidhi; hasan per al-Albani and Ibn Hajar; isnad sahih per an-Nawawi). Bismillahilladhi in Tirmidhi 3388 (hasan sahih gharib).`,
            `**Disputed — stated honestly:** The enemies dua (Abu Dawud 1537) is sahih per al-Albani, al-Hakim and adh-Dhahabi, but some websites label it weak. The Tirmidhi 3426 leaving-home chain is hasan sahih gharib per at-Tirmidhi but shown as da'if (Darussalam) on sunnah.com — the Abu Dawud 5095 narration is the sahih citation.`,
            `**Weak — labelled, not hidden:** The walajna entering-home dua (Abu Dawud 5096, da'if per al-Albani); the Ma sha Allah eye hadith (Abu Ya'la, da'if); the Baqarah three-nights version (Ibn Hibban, weak chain).`,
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
          {"This page is a guide, not a fatwa. If you are unsure about a ruling, or if someone is seriously ill or frightened, ask your local scholar — and see a doctor. For the full morning and evening routines, see our "}
          <TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>
          {" and "}
          <TextLink href="/adhkar/evening-adhkar">{"Evening Adhkar"}</TextLink>
          {" pages, and browse all our guides on the "}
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
