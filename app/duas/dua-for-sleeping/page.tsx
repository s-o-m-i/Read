import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Sleeping: Arabic, Transliteration & Meaning";
const description = "Dua for sleeping in Arabic, transliteration and English translation — the Prophet's bedtime duas, Ayat al-Kursi, the three Quls and the waking dua.";
const canonical = `${SITE_URL}/duas/dua-for-sleeping`;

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
    "question": "What is the dua before sleeping?",
    "answer": "The dua before sleeping is \"Bismika Allahumma amutu wa ahya\" — \"In Your name, O Allah, I die and I live\" (Sahih al-Bukhari 6324). It is the first thing to learn on this page: four words in Arabic, said as you lie down, with your right hand under your right cheek."
  },
  {
    "question": "What is the dua after waking up from sleep?",
    "answer": "\"Alhamdu lillahilladhi ahyana ba'da ma amatana wa ilayhin-nushur\" — \"All praise is for Allah, who gave us life after He had caused us to die, and to Him is the resurrection\" (Sahih al-Bukhari 6324). Say it as soon as you wake, before anything else."
  },
  {
    "question": "What is the dua for sleeping in Arabic?",
    "answer": "The main dua in Arabic is: بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا (Bismika Allahumma amutu wa ahya). The full night also includes Ayat al-Kursi, the three Quls, the last two verses of Surah al-Baqarah and the dua of surrender — all with their Arabic on this page."
  },
  {
    "question": "What is the dua before sleeping in English?",
    "answer": "\"In Your name, O Allah, I die and I live.\" That is the translation of \"Bismika Allahumma amutu wa ahya\" (Bukhari 6324). The English is a translation to help you understand; the dua itself is the Arabic, so learn the Arabic a little at a time and use the transliteration in the meantime."
  },
  {
    "question": "Is there a dua for good sleep?",
    "answer": "There is no single \"dua for good sleep\". The Sunnah's answer is the whole bedtime routine: wudu, the three Quls, Ayat al-Kursi, the last two verses of Baqarah, the tasbih of Fatima (33/33/34), and the sleeping dua as your last words. A night that begins like that is a good night's sleep in the Sunnah sense, even if the sleep itself is short."
  },
  {
    "question": "Is there a dua to sleep instantly?",
    "answer": "No authentic dua promises instant sleep. If you cannot sleep, say the turning-over dua (\"La ilaha illallahu al-Wahidul-Qahhar…\", Ibn Hibban 5530), count the tasbih of Fatima slowly, and put the phone away. If sleeplessness lasts weeks, see a doctor — the duas are worship, not a substitute for treating a health problem."
  },
  {
    "question": "What dua should I read for difficulty sleeping?",
    "answer": "Start with the turning-over dua, which has the soundest chain for restlessness: \"La ilaha illallahu al-Wahidul-Qahhar, Rabbus-samawati wal-ardi wa ma baynahuma al-Azizul-Ghaffar\" (Ibn Hibban 5530; an-Nasa'i 7641). If you wake in the night, say the dhikr of Sahih al-Bukhari 1154 and then ask Allah for anything — the hadith promises the dua is answered. Zayd's insomnia dua (\"Allahumma gharat an-nujum…\") is also used, but its chain is weak, so it comes second, not first."
  },
  {
    "question": "Should I recite Ayat al-Kursi before sleeping?",
    "answer": "Yes. Whoever recites Ayat al-Kursi when going to bed has a guardian from Allah who stays with them, and no devil comes near them until morning (Sahih al-Bukhari 2311). Read it once — there is no authentic promise for reading it 7, 41, 100 or 313 times. The full verse and its story are on our Ayat al-Kursi page."
  },
  {
    "question": "Which surahs should I read before sleeping?",
    "answer": "The three Quls — Surah al-Ikhlas (112), Surah al-Falaq (113) and Surah an-Nas (114) — each three times, blown into cupped hands and wiped over the body (Sahih al-Bukhari 5017). Add Ayat al-Kursi (2:255) and the last two verses of Surah al-Baqarah (2:285-286). That is the Prophet's nightly Quran."
  },
  {
    "question": "What should I say if I wake up in the middle of the night?",
    "answer": "Say: \"La ilaha illallahu wahdahu la sharika lah, lahul-mulk, wa lahul-hamd, wa huwa 'ala kulli shay'in qadir. Alhamdu lillah, wa subhanallah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah.\" Then say \"Allahummaghfir li\" (O Allah, forgive me) or ask for anything — the Prophet (peace be upon him) said the dua will be answered, and if you make wudu and pray, your prayer will be accepted (Sahih al-Bukhari 1154)."
  },
  {
    "question": "What is the dua for nightmares?",
    "answer": "\"A'udhu bi kalimatillahit-tammati min ghadabihi wa 'iqabihi wa sharri 'ibadihi wa min hamazatish-shayatin wa an yahdurun\" — \"I seek refuge in the perfect words of Allah from His anger and His punishment, from the evil of His servants, and from the whispers of the devils and from their being present\" (Tirmidhi 3528, hasan; Abu Dawud 3893). After a bad dream, also spit dryly to your left three times, seek refuge, and turn to the other side (Sahih Muslim 2261)."
  },
  {
    "question": "What is the dua before sleeping for children?",
    "answer": "Start with the same one dua: \"Bismika Allahumma amutu wa ahya.\" Once that is firm, add the waking dua in the morning and then the three Quls. Doing the routine together each night — wudu, three Quls with the hand-wiping, Ayat al-Kursi, sleeping dua — builds the habit far faster than telling them about it."
  },
  {
    "question": "Can I read the sleeping dua in English only?",
    "answer": "The reward and the wording are tied to the Arabic as the Prophet (peace be upon him) taught it. If you cannot read Arabic yet, read the transliteration and the translation together, and learn the Arabic a little at a time. The translation alone is not the dua itself."
  },
  {
    "question": "Should I sleep on my right side?",
    "answer": "Yes — the Prophet (peace be upon him) told al-Bara' to lie on his right side (Sahih al-Bukhari 247), and he placed his right hand under his right cheek (Bukhari 6324). He disliked lying on the stomach (Tirmidhi 2768). Start on your right side; rolling over in your sleep is natural and no sin is on you."
  },
  {
    "question": "What is the last thing the Prophet said before sleeping?",
    "answer": "The dua of surrender: \"Allahumma aslamtu nafsi ilayk…\" (Sahih al-Bukhari 247; Sahih Muslim 2710). He told al-Bara' to make it his last words, \"and if you die that night, you will die on fitrah.\" After it, say the sleeping dua — and then sleep."
  }
];

const toc = [
  {
    "id": "the-dua-before-sleeping",
    "label": "The dua before sleeping"
  },
  {
    "id": "the-night-at-a-glance",
    "label": "The night at a glance"
  },
  {
    "id": "dua-before-sleeping-the-main-dua",
    "label": "Dua before sleeping (the main dua)"
  },
  {
    "id": "dua-after-sleeping-on-waking-up",
    "label": "Dua after sleeping (on waking up)"
  },
  {
    "id": "the-prophets-bedtime-routine-step-by-step",
    "label": "The Prophet's bedtime routine, step by step"
  },
  {
    "id": "when-you-cannot-sleep-dua-for-difficulty-sleeping",
    "label": "When you cannot sleep (dua for difficulty sleeping)"
  },
  {
    "id": "nightmares-and-fear-at-night",
    "label": "Nightmares and fear at night"
  },
  {
    "id": "dua-for-good-sleep",
    "label": "Dua for good sleep"
  },
  {
    "id": "teaching-children-the-bedtime-dua",
    "label": "Teaching children the bedtime dua"
  },
  {
    "id": "learn-it-in-7-days",
    "label": "Learn it in 7 days"
  },
  {
    "id": "common-mistakes",
    "label": "Common mistakes"
  },
  {
    "id": "authenticity-notes-what-is-sound-and-what-is-not",
    "label": "Authenticity notes — what is sound and what is not"
  },
  {
    "id": "frequently-asked-questions",
    "label": "Frequently asked questions"
  },
  {
    "id": "sources",
    "label": "Sources"
  },
  {
    "id": "print-or-save-this-page-as-pdf",
    "label": "Print or Save This Page as PDF"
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

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

export default function DuaForSleepingPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Sleeping" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Sleeping: Arabic, Transliteration & Meaning"}</h1>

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
      <section id="the-dua-before-sleeping" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The dua before sleeping"}</h2>
        <p><strong>{"The dua before sleeping is: \"Bismika Allahumma amutu wa ahya\" — \"In Your name, O Allah, I die and I live\" (Sahih al-Bukhari 6324)."}</strong>{" When you wake up, the first words are: \"Alhamdu lillahilladhi ahyana ba'da ma amatana wa ilayhin-nushur\" — \"All praise is for Allah, who gave us life after He had caused us to die, and to Him is the resurrection\" (same hadith)."}</p>
        <p>{"That is the whole night in two sentences. You go to sleep in Allah's name, and you wake up praising Him for giving your life back. Everything else on this page — the Quran you recite, the adhkar, the duas for when you cannot sleep — hangs on those two moments."}</p>
        <p>{"This guide gives you the complete Sunnah bedtime routine: every dua the Prophet (peace be upon him) taught for the night, in Arabic, transliteration and English translation, with the source of each one, what to say when you cannot sleep, what to say after a nightmare, and what to say when you wake in the middle of the night."}</p>
      </section>
      <section id="the-night-at-a-glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The night at a glance"}</h2>
        <ScrollTable label={"The night at a glance"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"When"}</th>
              <th scope="col" className={th}>{"What to say or do"}</th>
              <th scope="col" className={th}>{"Source"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Before bed"}</td>
              <td className={td}>{"Make wudu as for prayer"}</td>
              <td className={td}>{"Bukhari 247"}</td>
            </tr>
            <tr>
              <td className={td}>{"Getting into bed"}</td>
              <td className={td}>{"Dust the bed, then lie on your right side"}</td>
              <td className={td}>{"Bukhari 6320"}</td>
            </tr>
            <tr>
              <td className={td}>{"Lying down"}</td>
              <td className={td}>{"Recite the three Quls (112, 113, 114) x3, blow into your hands, wipe over your body"}</td>
              <td className={td}>{"Bukhari 5017"}</td>
            </tr>
            <tr>
              <td className={td}>{"Lying down"}</td>
              <td className={td}>{"Recite Ayat al-Kursi (2:255) once"}</td>
              <td className={td}>{"Bukhari 2311"}</td>
            </tr>
            <tr>
              <td className={td}>{"Lying down"}</td>
              <td className={td}>{"Recite the last two verses of Surah al-Baqarah (2:285-286)"}</td>
              <td className={td}>{"Bukhari 4008"}</td>
            </tr>
            <tr>
              <td className={td}>{"Lying down"}</td>
              <td className={td}>{"Say SubhanAllah x33, Alhamdulillah x33, Allahu Akbar x34"}</td>
              <td className={td}>{"Bukhari 3113"}</td>
            </tr>
            <tr>
              <td className={td}>{"Lying down"}</td>
              <td className={td}>{"Say \"Allahumma qini 'adhabaka yawma tab'athu 'ibadak\" x3"}</td>
              <td className={td}>{"Abu Dawud 5045"}</td>
            </tr>
            <tr>
              <td className={td}>{"Last words"}</td>
              <td className={td}>{"Say \"Allahumma aslamtu nafsi ilayk…\""}</td>
              <td className={td}>{"Bukhari 247"}</td>
            </tr>
            <tr>
              <td className={td}>{"Last words"}</td>
              <td className={td}>{"Say \"Bismika Allahumma amutu wa ahya\""}</td>
              <td className={td}>{"Bukhari 6324"}</td>
            </tr>
            <tr>
              <td className={td}>{"Turning over at night"}</td>
              <td className={td}>{"\"La ilaha illallahu al-Wahidul-Qahhar…\""}</td>
              <td className={td}>{"Ibn Hibban 5530"}</td>
            </tr>
            <tr>
              <td className={td}>{"Waking in the night"}</td>
              <td className={td}>{"The dhikr of Bukhari 1154, then ask for anything"}</td>
              <td className={td}>{"Bukhari 1154"}</td>
            </tr>
            <tr>
              <td className={td}>{"Bad dream"}</td>
              <td className={td}>{"Seek refuge, spit to your left x3, change sides"}</td>
              <td className={td}>{"Muslim 2261"}</td>
            </tr>
            <tr>
              <td className={td}>{"Waking up"}</td>
              <td className={td}>{"\"Alhamdu lillahilladhi ahyana ba'da ma amatana…\""}</td>
              <td className={td}>{"Bukhari 6324"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="dua-before-sleeping-the-main-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua before sleeping (the main dua)"}</h2>
        <p>{"Hudhayfah ibn al-Yaman (may Allah be pleased with him) said: when the Prophet (peace be upon him) wanted to sleep, he would place his hand under his cheek and say:"}</p>
        <ArabicBlock text={"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Bismika Allahumma amutu wa ahya"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"In Your name, O Allah, I die and I live.\""} />
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 6324 (also Bukhari 6312). Narrated by Hudhayfah ibn al-Yaman."}</p>
        <p>{"Al-Bara' ibn 'Azib (may Allah be pleased with him) reported the same dua with the words in the other order: \"Allahumma bismika ahya wa bismika amut\" — \"O Allah, in Your name I live and in Your name I die\" (Sahih Muslim 2711). Both wordings are authentic, so learn whichever one you find easier."}</p>
        <h3 className="font-display text-2xl">{"Word by word"}</h3>
        <ScrollTable label={"Dua before sleeping (the main dua)"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"بِاسْمِكَ"}</span></td>
              <td className={td}>{"Bismika"}</td>
              <td className={td}>{"In Your name"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span></td>
              <td className={td}>{"Allahumma"}</td>
              <td className={td}>{"O Allah"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَمُوتُ"}</span></td>
              <td className={td}>{"amutu"}</td>
              <td className={td}>{"I die"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَ"}</span></td>
              <td className={td}>{"wa"}</td>
              <td className={td}>{"and"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَحْيَا"}</span></td>
              <td className={td}>{"ahya"}</td>
              <td className={td}>{"I live"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <h3 className="font-display text-2xl">{"What it means"}</h3>
        <p>{"The dua calls sleep a kind of death, and waking a return to life. The Quran says it directly:"}</p>
        <ArabicBlock text={"اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا ۖ فَيُمْسِكُ الَّتِي قَضَىٰ عَلَيْهَا الْمَوْتَ وَيُرْسِلُ الْأُخْرَىٰ إِلَىٰ أَجَلٍ مُّسَمًّى ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Allahu yatawaffal-anfusa hina mawtiha wallati lam tamut fi manamiha, fayumsikul-lati qada 'alayhal-mawta wa yursilul-ukhra ila ajalim-musamma, inna fi dhalika la'ayatin liqawmin yatafakkarun."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"Allah takes the souls at the time of their death, and those that do not die [He takes] during their sleep. Then He keeps those for whom He has decreed death and releases the others for a specified term. Indeed, in that are signs for a people who give thought.\" (Quran 39:42)"} />
        <p>{"Every night you hand your soul back, not knowing if it will be returned. That is why the dua is so short and so serious: you are not just \"going to sleep\". You are placing both your death and your life in Allah's name. And that is also why the morning dua is praise — because the soul "}<em>{"was"}</em>{" returned, and that was never guaranteed."}</p>
      </section>
      <section id="dua-after-sleeping-on-waking-up" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua after sleeping (on waking up)"}</h2>
        <p>{"In the same hadith, Hudhayfah said that when the Prophet (peace be upon him) woke up from his sleep, he would say:"}</p>
        <ArabicBlock text={"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Alhamdu lillahilladhi ahyana ba'da ma amatana wa ilayhin-nushur"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"All praise is for Allah, who gave us life after He had caused us to die, and to Him is the resurrection.\""} />
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 6324. Narrated by Hudhayfah ibn al-Yaman."}</p>
        <h3 className="font-display text-2xl">{"Word by word"}</h3>
        <ScrollTable label={"Dua after sleeping (on waking up)"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْحَمْدُ"}</span></td>
              <td className={td}>{"Alhamdu"}</td>
              <td className={td}>{"All praise"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لِلَّهِ"}</span></td>
              <td className={td}>{"lillah"}</td>
              <td className={td}>{"is for Allah"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الَّذِي"}</span></td>
              <td className={td}>{"alladhi"}</td>
              <td className={td}>{"who"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَحْيَانَا"}</span></td>
              <td className={td}>{"ahyana"}</td>
              <td className={td}>{"gave us life"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"بَعْدَ"}</span></td>
              <td className={td}>{"ba'da"}</td>
              <td className={td}>{"after"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مَا"}</span></td>
              <td className={td}>{"ma"}</td>
              <td className={td}>{"what"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَمَاتَنَا"}</span></td>
              <td className={td}>{"amatana"}</td>
              <td className={td}>{"He caused us to die"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَإِلَيْهِ"}</span></td>
              <td className={td}>{"wa ilayh"}</td>
              <td className={td}>{"and to Him"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"النُّشُورُ"}</span></td>
              <td className={td}>{"an-nushur"}</td>
              <td className={td}>{"is the resurrection"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"Say it as soon as you wake, before you reach for your phone. It is the first sentence of the day, and it sets the day: you woke up because Allah gave you life back, and one day you will be raised to Him. The waking dua and the sleeping dua belong together — the night opens and closes with Allah's name."}</p>
      </section>
      <section id="the-prophets-bedtime-routine-step-by-step" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Prophet's bedtime routine, step by step"}</h2>
        <p>{"The duas above are the heart of the night. Around them, the Prophet (peace be upon him) had a fixed routine. Do it in this order and the whole thing takes about five minutes."}</p>
        <h3 className="font-display text-2xl">{"1. Make wudu before sleep"}</h3>
        <p>{"Al-Bara' ibn 'Azib (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: \"When you go to your bed, perform wudu as you do for prayer, then lie on your right side\" (Sahih al-Bukhari 247; Sahih Muslim 2710)."}</p>
        <p>{"Go to bed in a state of purity. If your wudu breaks during the night, that is fine — you do not need to renew it to keep sleeping. The wudu is for the moment you lie down."}</p>
        <h3 className="font-display text-2xl">{"2. Dust the bed, then lie on your right side"}</h3>
        <p>{"Abu Hurayrah (may Allah be pleased with him) narrated that the Prophet (peace be upon him) said: \"When one of you goes to his bed, let him dust off his bed with the inside edge of his lower garment, for he does not know what has come onto it after he left it. Then let him say: 'In Your name, my Lord, I lay down my side, and by You I raise it. If You take my soul, have mercy on it, and if You send it back, protect it as You protect Your righteous servants'\" (Sahih al-Bukhari 6320; Sahih Muslim 2714)."}</p>
        <ArabicBlock text={"بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Bismika rabbi wada'tu janbi, wa bika arfa'uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadakas-salihin"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"In Your name, my Lord, I lay down my side, and by You I raise it. If You take my soul, have mercy on it, and if You send it back, protect it as You protect Your righteous servants.\""} />
        <p>{"Lie on your right side, with your right hand under your right cheek — that was the Prophet's position (Sahih al-Bukhari 6324). The Prophet (peace be upon him) disliked lying on the stomach: he saw a man lying on his stomach and said, \"Indeed, this is a way of lying that Allah does not love\" (Jami' at-Tirmidhi 2768, graded hasan). Scholars call it disliked, not forbidden — and a real need, like pain or illness, removes even that dislike. Start on your right side; if you roll over in your sleep, that is natural and no sin is on you."}</p>
        <h3 className="font-display text-2xl">{"3. Recite the three Quls, three times each"}</h3>
        <p>{"'A'ishah (may Allah be pleased with her) said: every night when the Prophet (peace be upon him) went to bed, he would cup his hands together, blow into them, and recite Surah al-Ikhlas, Surah al-Falaq and Surah an-Nas, then wipe his hands over whatever he could reach of his body — starting with his head and face and the front of his body — and he would do that three times (Sahih al-Bukhari 5017; Sahih Muslim 2192)."}</p>
        <p><strong>{"Surah al-Ikhlas (112):"}</strong></p>
        <ArabicBlock text={"قُلْ هُوَ اللَّهُ أَحَدٌ (1) اللَّهُ الصَّمَدُ (2) لَمْ يَلِدْ وَلَمْ يُولَدْ (3) وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ (4)"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakul-lahu kufuwan ahad."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent.\""} />
        <p><strong>{"Surah al-Falaq (113):"}</strong></p>
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (1) مِن شَرِّ مَا خَلَقَ (2) وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ (3) وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ (4) وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ (5)"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Qul a'udhu birabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-'uqad. Wa min sharri hasidin idha hasad."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.\""} />
        <p><strong>{"Surah an-Nas (114):"}</strong></p>
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ النَّاسِ (1) مَلِكِ النَّاسِ (2) إِلَٰهِ النَّاسِ (3) مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ (4) الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ (5) مِنَ الْجِنَّةِ وَالنَّاسِ (6)"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Qul a'udhu birabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, from among the jinn and mankind.\""} />
        <p>{"Cup your hands, recite all three surahs into them, blow lightly, and wipe over your head, face and the front of your body. Repeat the whole thing three times."}</p>
        <h3 className="font-display text-2xl">{"4. Recite Ayat al-Kursi"}</h3>
        <p>{"Recite Ayat al-Kursi (Quran 2:255) once before sleeping. Abu Hurayrah (may Allah be pleased with him) was told — and the Prophet (peace be upon him) confirmed it was true — that whoever recites it when going to bed has a guardian from Allah who stays with them, and no devil comes near them until morning (Sahih al-Bukhari 2311)."}</p>
        <p>{"The full verse, with its word-by-word breakdown and the story behind this hadith, is on our Ayat al-Kursi page: "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{". It is the greatest verse in the Quran (Sahih Muslim 810), and bedtime is one of the four times the Prophet (peace be upon him) tied a promise to it."}</p>
        <h3 className="font-display text-2xl">{"5. Recite the last two verses of Surah al-Baqarah"}</h3>
        <p>{"Abu Mas'ud al-Badri (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: \"Whoever recites the last two verses of Surah al-Baqarah at night, they will suffice him\" (Sahih al-Bukhari 4008, 5009, 5051; Sahih Muslim 807). The scholars explain \"they will suffice him\" in several ways — sufficient as protection from evil that night, sufficient instead of standing in night prayer, or sufficient in reward — and Ibn Hajar notes the meanings can all be true together."}</p>
        <ArabicBlock text={"آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ"} />
        <ArabicBlock text={"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Amanar-rasulu bima unzila ilayhi mir-rabbihi wal-mu'minun. Kullun amana billahi wa mala'ikatihi wa kutubihi wa rusulih, la nufarriqu bayna ahadin mir-rusulih, wa qalu sami'na wa ata'na, ghufranaka rabbana wa ilaykal-masir. La yukallifullahu nafsan illa wus'aha, laha ma kasabat wa 'alayha maktasabat, rabbana la tu'akhidhna in nasina aw akhta'na, rabbana wa la tahmil 'alayna isran kama hamaltahu 'alal-ladhina min qablina, rabbana wa la tuhammilna ma la taqata lana bih, wa'fu 'anna, waghfir lana, warhamna, anta mawlana fansurna 'alal-qawmil-kafirin."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers, [saying], 'We make no distinction between any of His messengers.' And they say, 'We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is the [final] destination.' Allah does not charge a soul except [with that within] its capacity. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned. 'Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people.'\" (Quran 2:285-286, Sahih International)"} />
        <p>{"These two verses were among the three gifts the Prophet (peace be upon him) was given on the Night Journey — the five daily prayers, the last verses of al-Baqarah, and forgiveness for the major sins of those of his nation who do not associate anything with Allah (Sahih Muslim 173). Learn them once and they protect every night after that."}</p>
        <h3 className="font-display text-2xl">{"6. Say the Tasbih of Fatima: 33, 33, 34"}</h3>
        <p>{"Fatimah (may Allah be pleased with her) complained to her father about the pain of grinding grain by hand, and asked for a servant. The Prophet (peace be upon him) came to her house that night, after she and 'Ali had gone to bed, and said: \"Shall I not tell you of something better than what you asked for? When you go to your beds, say Allahu Akbar thirty-four times, Alhamdulillah thirty-three times and SubhanAllah thirty-three times. That is better for you than a servant\" (Sahih al-Bukhari 3113; Sahih Muslim 2727)."}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"SubhanAllah"}</strong>{" (Glory be to Allah) — 33 times"}</li>
          <li><strong>{"Alhamdulillah"}</strong>{" (All praise is for Allah) — 33 times"}</li>
          <li><strong>{"Allahu Akbar"}</strong>{" (Allah is the Greatest) — 34 times"}</li>
        </ul>
        <p>{"It takes about three minutes, counted on your fingers. It is the same tasbih you say after every prayer — see our "}<TextLink href="/duas/dua-after-salah">{"Dua after Salah"}</TextLink>{" guide for the full story and the counts after prayer. At bedtime it is the last dhikr before the duas, and it is how many people finally fall asleep: the counting itself slows the mind down."}</p>
        <h3 className="font-display text-2xl">{"7. Ask for protection from the punishment of the Day of Resurrection, three times"}</h3>
        <p>{"The Prophet (peace be upon him) would say this three times before sleeping:"}</p>
        <ArabicBlock text={"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Allahumma qini 'adhabaka yawma tab'athu 'ibadak"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"O Allah, protect me from Your punishment on the Day You resurrect Your servants.\""} />
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 5045; Jami' at-Tirmidhi 3398."}</p>
        <p>{"It follows naturally from the sleeping dua. You are about to enter something like death; waking up is something like resurrection. So you ask, before you sleep, for protection on the real Day of Resurrection."}</p>
        <h3 className="font-display text-2xl">{"8. End with the dua of surrender, as your last words"}</h3>
        <p>{"Then make these your very last words before you drift off — the same hadith as the wudu (Bukhari 247):"}</p>
        <ArabicBlock text={"اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk, wa wajjahtu wajhi ilayk, wa alja'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja'a wa la manja minka illa ilayk, amantu bikitabikalladhi anzalt, wa binabiyyikalladhi arsalt"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"O Allah, I submit myself to You, I entrust my affair to You, I turn my face to You, and I take refuge in You, in hope and in fear of You. There is no refuge and no escape from You except to You. I believe in Your Book which You have revealed, and in Your Prophet whom You have sent.\""} />
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 247; Sahih Muslim 2710. Narrated by al-Bara' ibn 'Azib."}</p>
        <p>{"The Prophet (peace be upon him) told al-Bara': make these your last words, \"and if you die that night, you will die on fitrah\" — the natural state of faith. That is why this dua goes last, after everything else. If you fall asleep halfway through it, that is fine — you fell asleep submitting yourself to Allah, which is the whole point."}</p>
        <p>{"If you only have thirty seconds tonight, say the sleeping dua (Bismika Allahumma amutu wa ahya) and the dua of surrender. If you have five minutes, do the whole routine. Either way, you have slept the way the Prophet (peace be upon him) slept."}</p>
      </section>
      <section id="when-you-cannot-sleep-dua-for-difficulty-sleeping" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When you cannot sleep (dua for difficulty sleeping)"}</h2>
        <p>{"Some nights the routine is done and sleep still does not come. The Sunnah has specific words for exactly that moment — and it matters which one you use, because they are not all equally established."}</p>
        <h3 className="font-display text-2xl">{"1. When you turn over in bed: the soundest dua for restlessness"}</h3>
        <p>{"'A'ishah (may Allah be pleased with her) said that when the Prophet (peace be upon him) turned over during the night, he would say:"}</p>
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ الْوَاحِدُ الْقَهَّارُ، رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الْعَزِيزُ الْغَفَّارُ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"La ilaha illallahu al-Wahidul-Qahhar, Rabbus-samawati wal-ardi wa ma baynahuma al-Azizul-Ghaffar"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"There is no god but Allah, the One, the Irresistible, Lord of the heavens and the earth and everything between them, the Almighty, the Ever-Forgiving.\""} />
        <p><strong>{"Source:"}</strong>{" Ibn Hibban 5530 (graded sahih by Shu'ayb al-Arna'ut); an-Nasa'i, as-Sunan al-Kubra 7641; al-Hakim graded it authentic (and al-Dhahabi agreed, 1/540). Listed in Hisnul Muslim 112 (\"When tossing and turning during the night\")."}</p>
        <p>{"This is the dua with the soundest chain for sleeplessness. Lying awake and turning over is exactly the moment it was said for — so it is the first thing to reach for on a restless night, before anything else."}</p>
        <h3 className="font-display text-2xl">{"2. When you wake in the middle of the night: the dua that is answered"}</h3>
        <p>{"'Ubadah ibn as-Samit (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: \"Whoever wakes up at night and says: 'There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He has power over all things. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no might and no power except through Allah' — then says 'O Allah, forgive me,' or makes a dua, his dua will be answered. And if he performs wudu and prays, his prayer will be accepted\" (Sahih al-Bukhari 1154)."}</p>
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"La ilaha illallahu wahdahu la sharika lah, lahul-mulk, wa lahul-hamd, wa huwa 'ala kulli shay'in qadir. Alhamdu lillah, wa subhanallah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He has power over all things. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no might and no power except through Allah.\""} />
        <p>{"Then say: "}<strong>{"Allahummaghfir li"}</strong>{" — \"O Allah, forgive me\" — or ask for anything you need. The hadith promises the dua is answered. If you can, make wudu and pray two rak'ahs — even a short prayer at that hour is accepted, and it is often the thing that finally brings sleep afterwards."}</p>
        <h3 className="font-display text-2xl">{"3. The insomnia dua of Zayd ibn Thabit (weak chain — read the note)"}</h3>
        <p>{"Zayd ibn Thabit (may Allah be pleased with him) said he complained to the Prophet (peace be upon him) about insomnia, and was told to say:"}</p>
        <ArabicBlock text={"اللَّهُمَّ غَارَتِ النُّجُومُ، وَهَدَأَتِ الْعُيُونُ، وَأَنْتَ حَيٌّ قَيُّومٌ، لَا تَأْخُذُكَ سِنَةٌ وَلَا نَوْمٌ، يَا حَيُّ يَا قَيُّومُ، أَهْدِئْ لَيْلِي، وَأَنِمْ عَيْنِي"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"Allahumma gharat an-nujum, wa hada'at al-'uyun, wa anta Hayyun Qayyum, la ta'khudhuka sinatun wa la nawm, ya Hayyu ya Qayyum, ahdi' layli wa anim 'ayni"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"O Allah, the stars have set, the eyes have become still, and You are the Ever-Living, the Self-Sustaining. Neither drowsiness nor sleep overtakes You. O Ever-Living, O Self-Sustaining, calm my night and make my eyes sleep.\""} />
        <p><strong>{"Source and grading:"}</strong>{" recorded by Ibn as-Sunni ('Amal al-Yawm wal-Laylah 749) and at-Tabarani (al-Mu'jam al-Kabir 4817) with a "}<strong>{"weak chain"}</strong>{". The scholars who cite it — including an-Nawawi in al-Adhkar — note that it may still be practised, because its meaning is sound and it asks Allah by His names al-Hayy and al-Qayyum, the One who never sleeps, to grant you sleep. But it is not equal to the two duas above. Use the turning-over dua first; this one is a second option, and you should know its grading before you teach it to anyone else."}</p>
        <h3 className="font-display text-2xl">{"4. Is there a dua to sleep instantly?"}</h3>
        <p>{"There is no authentic dua that promises instant sleep. The pages that promise one are selling you something the Sunnah does not. What the Sunnah gives you is better: a routine that puts the mind to rest, and specific words for the moments when it does not."}</p>
        <p>{"If you cannot sleep, do this: say the turning-over dua, say the tasbih of Fatima slowly (33/33/34) — counting on your fingers gives a restless mind something to hold onto — and put the phone away. The Prophet's routine ends with surrender (aslamtu nafsi), and surrender is the opposite of tossing and turning over tomorrow's problems. If sleeplessness lasts weeks, see a doctor; the duas are worship, not a substitute for treating a health problem."}</p>
      </section>
      <section id="nightmares-and-fear-at-night" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Nightmares and fear at night"}</h2>
        <p>{"Khalid ibn al-Walid (may Allah be pleased with him) told the Prophet (peace be upon him) that he had nightmares. The Prophet said to him: \"Say: I seek refuge with the complete words of Allah from His anger and His punishment and the evil of His servants, and from the evil suggestions of the devils and from their being present.\""}</p>
        <ArabicBlock text={"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ"} />
        <p><strong>Transliteration:</strong></p>
        <TransliterationBlock text={"A'udhu bi kalimatillahit-tammati min ghadabihi wa 'iqabihi wa sharri 'ibadihi wa min hamazatish-shayatin wa an yahdurun"} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"I seek refuge in the perfect words of Allah from His anger and His punishment, from the evil of His servants, and from the whispers of the devils and from their being present.\""} />
        <p><strong>{"Source:"}</strong>{" Jami' at-Tirmidhi 3528 (graded hasan by al-Albani); Sunan Abi Dawud 3893. 'Abdullah ibn 'Amr (may Allah be pleased with him) used to teach this dua to his children."}</p>
        <p>{"If you wake from a bad dream, the Prophet (peace be upon him) taught one more step: spit dryly to your left three times, seek refuge in Allah from the evil of what you saw, and turn over to the other side — \"and it will not harm him\" (Sahih Muslim 2261). Do not tell everyone about a bad dream; a good dream may be shared with someone you love, a bad one is not to be spread around."}</p>
      </section>
      <section id="dua-for-good-sleep" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for good sleep"}</h2>
        <p>{"People search for a \"dua for good sleep\" or a \"dua for better sleep\" as if there were one special dua for sleeping well. There is not one — there is a whole night of them, and that is the answer. The \"dua for good sleep\" is the routine on this page: wudu, the three Quls, Ayat al-Kursi, the last two verses of Baqarah, the tasbih of Fatima, and the sleeping dua as your last words. A night that starts like that is a good night's sleep in the Sunnah sense — protected, remembered, and surrendered — even if the sleep itself is short."}</p>
        <p>{"Two more duas belong to the night even though they are morning-and-evening adhkar, so they are covered in full on their own pages: Sayyidul Istighfar — recite it at night with firm faith and, if you die before morning, you are from the people of Paradise (Sahih al-Bukhari 6306; see "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{") — and \"Bismillahilladhi la yadurru ma'asmihi shay'un\" three times, after which nothing will harm you (Jami' at-Tirmidhi 3388; see "}<TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>{" and "}<TextLink href="/adhkar/evening-adhkar">{"Evening Adhkar"}</TextLink>{"). Add them if you have time; the core routine above comes first."}</p>
      </section>
      <section id="teaching-children-the-bedtime-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Teaching children the bedtime dua"}</h2>
        <p>{"Start with one dua only: \"Bismika Allahumma amutu wa ahya.\" A child can learn four words in a night, and it is the one the Prophet (peace be upon him) said every single night. Once that is firm, add the waking dua in the morning, then the three Quls — short surahs children usually know already from school. Do the routine together for a week: wudu, dust the bed, three Quls with the hand-wiping, Ayat al-Kursi, then the sleeping dua. Children remember what is done with them far longer than what is only told to them, and the night is the easiest time to build the habit because it repeats every day."}</p>
      </section>
      <section id="learn-it-in-7-days" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Learn it in 7 days"}</h2>
        <ScrollTable label={"Learn it in 7 days"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Day"}</th>
              <th scope="col" className={th}>{"Learn tonight"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Day 1"}</td>
              <td className={td}>{"The sleeping dua: Bismika Allahumma amutu wa ahya (Bukhari 6324)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 2"}</td>
              <td className={td}>{"Add the waking dua: Alhamdu lillahilladhi ahyana… (Bukhari 6324)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 3"}</td>
              <td className={td}>{"Add the three Quls x3 with the hand-wiping (Bukhari 5017)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 4"}</td>
              <td className={td}>{"Add Ayat al-Kursi before sleep (Bukhari 2311)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 5"}</td>
              <td className={td}>{"Add the last two verses of al-Baqarah (Bukhari 4008)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 6"}</td>
              <td className={td}>{"Add the Tasbih of Fatima, 33/33/34 (Bukhari 3113)"}</td>
            </tr>
            <tr>
              <td className={td}>{"Day 7"}</td>
              <td className={td}>{"Add the dua of surrender as your last words (Bukhari 247) — the full routine"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"After day 7, keep the whole routine for a month and it becomes automatic. Then teach it to one other person — a child, a spouse, a friend. The Prophet (peace be upon him) taught these words to his Companions one by one; passing them on is part of the Sunnah too."}</p>
      </section>
      <section id="common-mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common mistakes"}</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Reading the duas in English only and thinking it is the same."}</strong>{" The reward and the wording are tied to the Arabic as the Prophet (peace be upon him) taught it. If you cannot read Arabic yet, read the transliteration and the translation together, and learn the Arabic a little at a time. The translation alone is not the dua itself."}</li>
          <li><strong>{"Skipping wudu because \"I am going to sleep anyway.\""}</strong>{" The wudu is part of the routine (Bukhari 247), not an extra. It takes one minute and it changes how the night begins."}</li>
          <li><strong>{"The phone as the last thing before sleep."}</strong>{" The Prophet's last words were a dua of surrender, not a screen. Put the phone down before the routine, not after it."}</li>
          <li><strong>{"Counting Ayat al-Kursi a fixed number of times."}</strong>{" There is no authentic hadith promising a result for reading Ayat al-Kursi 7, 41, 100 or 313 times. Read it once before sleeping, as the hadith says (Bukhari 2311) — see the "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{" page for the full warning."}</li>
          <li><strong>{"Treating the weak duas as if they were sahih."}</strong>{" Zayd's insomnia dua and Khalid's \"Rabbas-samawati\" dua (see below) are weak. They may be practised, but teach the sound duas first and be honest about the grading when you pass them on."}</li>
        </ol>
      </section>
      <section id="authenticity-notes-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity notes — what is sound and what is not"}</h2>
        <p>{"Honesty about sources is what makes a dua page trustworthy. Here is the grading for everything on this page:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Sahih (authentic):"}</strong>{" the sleeping and waking duas (Bukhari 6324; Muslim 2711); the wudu and surrender duas (Bukhari 247; Muslim 2710); dusting the bed (Bukhari 6320; Muslim 2714); the three Quls (Bukhari 5017; Muslim 2192); Ayat al-Kursi before sleep (Bukhari 2311); the last two verses of Baqarah (Bukhari 4008; Muslim 807); the Tasbih of Fatima (Bukhari 3113; Muslim 2727); \"Allahumma qini 'adhabaka\" x3 (Abu Dawud 5045; Tirmidhi 3398); waking in the night (Bukhari 1154); the bad-dream steps (Muslim 2261); the turning-over dua (Ibn Hibban 5530 — sahih; an-Nasa'i 7641; al-Hakim — authentic)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" the nightmare dua (Tirmidhi 3528 — hasan per al-Albani; Abu Dawud 3893); lying on the stomach being disliked (Tirmidhi 2768 — hasan)."}</li>
          <li><strong>{"Da'if (weak — may be practised, do not teach as sahih):"}</strong>{" Zayd ibn Thabit's insomnia dua (Ibn as-Sunni 749; at-Tabarani 4817 — weak chain); Khalid ibn al-Walid's \"Allahumma Rabbas-samawatis-sab'i wa ma azallat, wa Rabbal-aradina wa ma aqallat, wa Rabbas-shayatini wa ma adallat, kun li jaran min sharri khalqika ajma'in\" (Jami' at-Tirmidhi 3523 — weak per al-Albani). Khalid complained of insomnia and was taught these words; the meaning is sound — asking Allah, Lord of the heavens and the earth and the devils, to be your protector — but the chain is weak, so it sits here, not in the main routine."}</li>
          <li><strong>{"No basis:"}</strong>{" fixed counts for Ayat al-Kursi (7/41/100/313), and any \"dua to sleep instantly\" that promises immediate sleep. The Sunnah gives you a routine and words for the wakeful moments, not a magic formula."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently asked questions"}</h2>
        <h3 className="font-display text-2xl">{"What is the dua before sleeping?"}</h3>
        <p>{"The dua before sleeping is \"Bismika Allahumma amutu wa ahya\" — \"In Your name, O Allah, I die and I live\" (Sahih al-Bukhari 6324). It is the first thing to learn on this page: four words in Arabic, said as you lie down, with your right hand under your right cheek."}</p>
        <h3 className="font-display text-2xl">{"What is the dua after waking up from sleep?"}</h3>
        <p>{"\"Alhamdu lillahilladhi ahyana ba'da ma amatana wa ilayhin-nushur\" — \"All praise is for Allah, who gave us life after He had caused us to die, and to Him is the resurrection\" (Sahih al-Bukhari 6324). Say it as soon as you wake, before anything else."}</p>
        <h3 className="font-display text-2xl">{"What is the dua for sleeping in Arabic?"}</h3>
        <p>{"The main dua in Arabic is: "}<span className="font-arabic" dir="rtl" lang="ar">{"بِاسْمِكَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"أَمُوتُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَأَحْيَا"}</span>{" (Bismika Allahumma amutu wa ahya). The full night also includes Ayat al-Kursi, the three Quls, the last two verses of Surah al-Baqarah and the dua of surrender — all with their Arabic on this page."}</p>
        <h3 className="font-display text-2xl">{"What is the dua before sleeping in English?"}</h3>
        <p>{"\"In Your name, O Allah, I die and I live.\" That is the translation of \"Bismika Allahumma amutu wa ahya\" (Bukhari 6324). The English is a translation to help you understand; the dua itself is the Arabic, so learn the Arabic a little at a time and use the transliteration in the meantime."}</p>
        <h3 className="font-display text-2xl">{"Is there a dua for good sleep?"}</h3>
        <p>{"There is no single \"dua for good sleep\". The Sunnah's answer is the whole bedtime routine: wudu, the three Quls, Ayat al-Kursi, the last two verses of Baqarah, the tasbih of Fatima (33/33/34), and the sleeping dua as your last words. A night that begins like that is a good night's sleep in the Sunnah sense, even if the sleep itself is short."}</p>
        <h3 className="font-display text-2xl">{"Is there a dua to sleep instantly?"}</h3>
        <p>{"No authentic dua promises instant sleep. If you cannot sleep, say the turning-over dua (\"La ilaha illallahu al-Wahidul-Qahhar…\", Ibn Hibban 5530), count the tasbih of Fatima slowly, and put the phone away. If sleeplessness lasts weeks, see a doctor — the duas are worship, not a substitute for treating a health problem."}</p>
        <h3 className="font-display text-2xl">{"What dua should I read for difficulty sleeping?"}</h3>
        <p>{"Start with the turning-over dua, which has the soundest chain for restlessness: \"La ilaha illallahu al-Wahidul-Qahhar, Rabbus-samawati wal-ardi wa ma baynahuma al-Azizul-Ghaffar\" (Ibn Hibban 5530; an-Nasa'i 7641). If you wake in the night, say the dhikr of Sahih al-Bukhari 1154 and then ask Allah for anything — the hadith promises the dua is answered. Zayd's insomnia dua (\"Allahumma gharat an-nujum…\") is also used, but its chain is weak, so it comes second, not first."}</p>
        <h3 className="font-display text-2xl">{"Should I recite Ayat al-Kursi before sleeping?"}</h3>
        <p>{"Yes. Whoever recites Ayat al-Kursi when going to bed has a guardian from Allah who stays with them, and no devil comes near them until morning (Sahih al-Bukhari 2311). Read it once — there is no authentic promise for reading it 7, 41, 100 or 313 times. The full verse and its story are on our "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{" page."}</p>
        <h3 className="font-display text-2xl">{"Which surahs should I read before sleeping?"}</h3>
        <p>{"The three Quls — Surah al-Ikhlas (112), Surah al-Falaq (113) and Surah an-Nas (114) — each three times, blown into cupped hands and wiped over the body (Sahih al-Bukhari 5017). Add Ayat al-Kursi (2:255) and the last two verses of Surah al-Baqarah (2:285-286). That is the Prophet's nightly Quran."}</p>
        <h3 className="font-display text-2xl">{"What should I say if I wake up in the middle of the night?"}</h3>
        <p>{"Say: \"La ilaha illallahu wahdahu la sharika lah, lahul-mulk, wa lahul-hamd, wa huwa 'ala kulli shay'in qadir. Alhamdu lillah, wa subhanallah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah.\" Then say \"Allahummaghfir li\" (O Allah, forgive me) or ask for anything — the Prophet (peace be upon him) said the dua will be answered, and if you make wudu and pray, your prayer will be accepted (Sahih al-Bukhari 1154)."}</p>
        <h3 className="font-display text-2xl">{"What is the dua for nightmares?"}</h3>
        <p>{"\"A'udhu bi kalimatillahit-tammati min ghadabihi wa 'iqabihi wa sharri 'ibadihi wa min hamazatish-shayatin wa an yahdurun\" — \"I seek refuge in the perfect words of Allah from His anger and His punishment, from the evil of His servants, and from the whispers of the devils and from their being present\" (Tirmidhi 3528, hasan; Abu Dawud 3893). After a bad dream, also spit dryly to your left three times, seek refuge, and turn to the other side (Sahih Muslim 2261)."}</p>
        <h3 className="font-display text-2xl">{"What is the dua before sleeping for children?"}</h3>
        <p>{"Start with the same one dua: \"Bismika Allahumma amutu wa ahya.\" Once that is firm, add the waking dua in the morning and then the three Quls. Doing the routine together each night — wudu, three Quls with the hand-wiping, Ayat al-Kursi, sleeping dua — builds the habit far faster than telling them about it."}</p>
        <h3 className="font-display text-2xl">{"Can I read the sleeping dua in English only?"}</h3>
        <p>{"The reward and the wording are tied to the Arabic as the Prophet (peace be upon him) taught it. If you cannot read Arabic yet, read the transliteration and the translation together, and learn the Arabic a little at a time. The translation alone is not the dua itself."}</p>
        <h3 className="font-display text-2xl">{"Should I sleep on my right side?"}</h3>
        <p>{"Yes — the Prophet (peace be upon him) told al-Bara' to lie on his right side (Sahih al-Bukhari 247), and he placed his right hand under his right cheek (Bukhari 6324). He disliked lying on the stomach (Tirmidhi 2768). Start on your right side; rolling over in your sleep is natural and no sin is on you."}</p>
        <h3 className="font-display text-2xl">{"What is the last thing the Prophet said before sleeping?"}</h3>
        <p>{"The dua of surrender: \"Allahumma aslamtu nafsi ilayk…\" (Sahih al-Bukhari 247; Sahih Muslim 2710). He told al-Bara' to make it his last words, \"and if you die that night, you will die on fitrah.\" After it, say the sleeping dua — and then sleep."}</p>
      </section>
      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Sources"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>{"Sahih al-Bukhari 6324 (Hudhayfah — sleeping + waking dua); 6312; Sahih Muslim 2711 (al-Bara' version)"}</li>
          <li>{"Sahih al-Bukhari 247; Sahih Muslim 2710 (wudu before sleep; dua of surrender, last words, dies on fitrah)"}</li>
          <li>{"Sahih al-Bukhari 6320; Sahih Muslim 2714 (dust the bed; \"Bismika rabbi wada'tu janbi\")"}</li>
          <li>{"Sahih al-Bukhari 5017; Sahih Muslim 2192 (three Quls x3 + wiping)"}</li>
          <li>{"Sahih al-Bukhari 2311 (Ayat al-Kursi before sleep — guardian until morning)"}</li>
          <li>{"Sahih al-Bukhari 4008, 5009, 5051; Sahih Muslim 807 (last two verses of al-Baqarah — \"they will suffice him\")"}</li>
          <li>{"Sahih al-Bukhari 3113; Sahih Muslim 2727 (Tasbih of Fatima 33/33/34 at bedtime)"}</li>
          <li>{"Sunan Abi Dawud 5045; Jami' at-Tirmidhi 3398 (\"Allahumma qini 'adhabaka\" x3)"}</li>
          <li>{"Sahih al-Bukhari 1154 ('Ubada ibn as-Samit — waking in the night, dua answered)"}</li>
          <li>{"Ibn Hibban 5530 (sahih); an-Nasa'i, as-Sunan al-Kubra 7641; al-Hakim (authentic) — turning-over dua; Hisnul Muslim 112"}</li>
          <li>{"Jami' at-Tirmidhi 3528 (hasan per al-Albani); Sunan Abi Dawud 3893 (nightmare dua)"}</li>
          <li>{"Sahih Muslim 2261 (bad dream — spit left x3, seek refuge, turn over)"}</li>
          <li>{"Jami' at-Tirmidhi 2768 (hasan — lying on the stomach disliked)"}</li>
          <li>{"Ibn as-Sunni, 'Amal al-Yawm wal-Laylah 749; at-Tabarani, al-Mu'jam al-Kabir 4817 (Zayd's insomnia dua — weak chain)"}</li>
          <li>{"Jami' at-Tirmidhi 3523 (Khalid's insomnia dua — weak per al-Albani)"}</li>
          <li>{"Quran 39:42 (sleep as the taking of souls); Quran 2:255 (Ayat al-Kursi); Quran 2:285-286 (last two verses of al-Baqarah); Quran 112, 113, 114 (the three Quls)"}</li>
          <li>{"Sahih al-Bukhari 6306 (Sayyidul Istighfar at night); Jami' at-Tirmidhi 3388 (\"Bismillahilladhi la yadurru\" x3)"}</li>
        </ul>
      </section>
      <section id="print-or-save-this-page-as-pdf" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Print or Save This Page as PDF"}</h2>
        <p>{"Use your browser's print function (Ctrl+P / Cmd+P) to print this page or save it as a PDF, so you can read the duas from paper at night without a screen."}</p>
        <PrintPdfButton />
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
