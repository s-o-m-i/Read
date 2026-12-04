import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Evening Adhkar: Arabic, Transliteration & Meaning";
const description = "Evening adhkar after Asr in Arabic, transliteration and English translation — the full Hisnul Muslim set with counts, sources, timings and benefits.";
const canonical = `${SITE_URL}/adhkar/evening-adhkar`;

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
    "question": "What are evening adhkar?",
    "answer": "Evening adhkar (Adhkar al-Masa) are the remembrances the Prophet Muhammad (peace be upon him) taught his companions to recite after Asr prayer until sunset — Quranic verses like Ayat al-Kursi and the three Quls, plus short duas and tasbih formulas, collected most famously in Hisnul Muslim (Fortress of the Muslim)."
  },
  {
    "question": "When should I read the evening adhkar?",
    "answer": "After Asr prayer until sunset (Maghrib) is the best time. If you miss that window, read them after Maghrib — the preferred time is before sunset, but a late reading is better than none."
  },
  {
    "question": "What time do evening adhkar start and end?",
    "answer": "They start after Asr and end at sunset. Many people read them right after Asr prayer. If Asr was prayed late or you forgot, read them after Maghrib; scholars allow that when the window is missed."
  },
  {
    "question": "Can I read the evening adhkar after Maghrib?",
    "answer": "Yes. The preferred time is before sunset, but they can be read after sunset if missed. Do not skip them entirely because the ideal window passed."
  },
  {
    "question": "How long do the evening adhkar take?",
    "answer": "About 10 to 12 minutes read slowly, or under four minutes for the four core items (Ayat al-Kursi, the three Quls, Sayyidul Istighfar, A'udhu bi kalimatillah x3). The hundred-count tasbih takes the most time — use a counter."
  },
  {
    "question": "Are morning and evening adhkar the same?",
    "answer": "Mostly, yes. The same core items appear in both, with the opening duas changed from \"asbahna\" (morning) to \"amsayna\" (evening). Two items differ: A'udhu bi kalimatillah x3 is evening-only, and 'ilman nafi'an is morning-only. The timing differs too — Fajr to sunrise in the morning, Asr to sunset in the evening."
  },
  {
    "question": "Is there an evening adhkar PDF?",
    "answer": "TasbihHub does not offer a PDF file. You can print this page or save it as PDF from your browser (Ctrl+P or Cmd+P, then \"Save as PDF\") — that gives you the full set with Arabic, transliteration and translation to keep offline."
  },
  {
    "question": "Is there evening adhkar audio?",
    "answer": "TasbihHub has no audio yet, and this page does not include anyone else's recitation. The Mufti Menk, Mishary and Omar Hisham recordings people search for are on YouTube and audio apps — this page is a text guide you can read and follow along with."
  },
  {
    "question": "What is the evening dua after Asr?",
    "answer": "The evening set begins after Asr with Ayat al-Kursi, then the three Quls three times each, then \"Amsayna wa amsal-mulku lillah\". There is no single \"dua after Asr\" — the evening adhkar are the set."
  },
  {
    "question": "Do I need to read them in order?",
    "answer": "No fixed order is commanded. The order in this guide follows Hisnul Muslim, which is the order most Muslims use. What matters is saying them, not the sequence."
  },
  {
    "question": "Can I read the evening adhkar in English only?",
    "answer": "The reward and the wording are tied to the Arabic as the Prophet taught it. If you cannot read Arabic yet, read the transliteration and the translation together — learn the Arabic a little at a time. The translation alone is not the dhikr itself."
  },
  {
    "question": "What if I forget some of the evening adhkar?",
    "answer": "Say what you remember. The core four — Ayat al-Kursi, the three Quls, Sayyidul Istighfar, A'udhu bi kalimatillah x3 — cover the most important protection and forgiveness. Add the rest as you memorize them; nobody learns sixteen items in a day."
  },
  {
    "question": "Do the evening adhkar really protect me?",
    "answer": "The narrations promise protection — from the jinn, from sudden calamity, from poisonous stings, from Satan, from \"everything\" — for the one who says them. The promises are attached to saying them with conviction and understanding, not to rushing through them. The grading of each promise is stated next to its item in this guide."
  },
  {
    "question": "Can children read the evening adhkar?",
    "answer": "Yes. Teach them the short ones first — A'udhu bi kalimatillah x3, the three Quls, Subhanallahi wa bihamdihi — and add the longer ones as they grow. There is no age limit on dhikr."
  },
  {
    "question": "What should I read before sleeping?",
    "answer": "After the evening adhkar, read Ayat al-Kursi (Bukhari 2311 — a guardian from Allah until morning) and the last two verses of Surah al-Baqarah (Bukhari 5009 — \"they will suffice him\"). Those two are the night's own adhkar."
  }
];

const toc = [
  {
    "id": "evening-adhkar-at-a-glance",
    "label": "Evening Adhkar at a Glance"
  },
  {
    "id": "the-complete-evening-adhkar",
    "label": "The Complete Evening Adhkar"
  },
  {
    "id": "at-night-the-last-two-verses-of-al-baqarah",
    "label": "At Night: The Last Two Verses of al-Baqarah"
  },
  {
    "id": "when-to-read-the-evening-adhkar",
    "label": "When to Read the Evening Adhkar"
  },
  {
    "id": "benefits-of-the-evening-adhkar",
    "label": "Benefits of the Evening Adhkar"
  },
  {
    "id": "morning-vs-evening-whats-different",
    "label": "Morning vs Evening — What's Different?"
  },
  {
    "id": "how-to-build-the-habit",
    "label": "How to Build the Habit"
  },
  {
    "id": "items-some-books-list-read-with-the-grading-in-mind",
    "label": "Items Some Books List — Read With the Grading in Mind"
  },
  {
    "id": "worth-saying-too-but-not-a-fixed-evening-item",
    "label": "Worth Saying Too — But Not a Fixed Evening Item"
  },
  {
    "id": "common-mistakes",
    "label": "Common Mistakes"
  },
  {
    "id": "frequently-asked-questions",
    "label": "Frequently Asked Questions"
  },
  {
    "id": "print-or-save-this-page-as-pdf",
    "label": "Print or Save This Page as PDF"
  },
  {
    "id": "related-duas-on-tasbihhub",
    "label": "Related Duas on TasbihHub"
  },
  {
    "id": "sources",
    "label": "Sources"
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

export default function EveningAdhkarPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Adhkar", href: "/adhkar" }, { name: "Evening Adhkar" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/adhkar">← All Adhkar</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Evening Adhkar: Arabic, Transliteration, Translation & Meaning"}</h1>
          <p><strong>{"Evening adhkar (Adhkar al-Masa) are the remembrances the Prophet Muhammad (peace be upon him) taught his companions to recite after Asr prayer until sunset — Ayat al-Kursi, the three Quls, Sayyidul Istighfar, and a set of short duas and tasbih formulas, each with its own count and reward."}</strong>{" This guide gives you the complete set from Hisnul Muslim (Fortress of the Muslim), every item with Arabic, transliteration and English translation, when to read them, and what each one protects you from."}</p>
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
      <section id="evening-adhkar-at-a-glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Evening Adhkar at a Glance"}</h2>
        <ScrollTable label={"Evening Adhkar at a Glance"} minClass="min-w-[48rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"#"}</th>
              <th scope="col" className={th}>{"What to say"}</th>
              <th scope="col" className={th}>{"Count"}</th>
              <th scope="col" className={th}>{"Source"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Ayat al-Kursi (Quran 2:255)"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Hisnul Muslim 75; Quran 2:255"}</td>
            </tr>
            <tr>
              <td className={td}>{"2"}</td>
              <td className={td}>{"The three Quls (Ikhlas, Falaq, Nas)"}</td>
              <td className={td}>{"3 each"}</td>
              <td className={td}>{"Hisnul Muslim 76; Abu Dawud 5082"}</td>
            </tr>
            <tr>
              <td className={td}>{"3"}</td>
              <td className={td}>{"Amsayna wa amsal-mulku lillah"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Muslim 2723"}</td>
            </tr>
            <tr>
              <td className={td}>{"4"}</td>
              <td className={td}>{"Allahumma bika amsayna"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Abu Dawud 5068; Tirmidhi 3391"}</td>
            </tr>
            <tr>
              <td className={td}>{"5"}</td>
              <td className={td}>{"Sayyidul Istighfar"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Bukhari 6306"}</td>
            </tr>
            <tr>
              <td className={td}>{"6"}</td>
              <td className={td}>{"Allahumma inni as'alukal-'afwa wal-'afiyah"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Abu Dawud 5074"}</td>
            </tr>
            <tr>
              <td className={td}>{"7"}</td>
              <td className={td}>{"Allahumma 'alimal-ghaybi wash-shahadah"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Abu Dawud 5067; Tirmidhi 3529"}</td>
            </tr>
            <tr>
              <td className={td}>{"8"}</td>
              <td className={td}>{"Bismillahil-ladhi la yadurru"}</td>
              <td className={td}>{"3"}</td>
              <td className={td}>{"Abu Dawud 5088; Tirmidhi 3388"}</td>
            </tr>
            <tr>
              <td className={td}>{"9"}</td>
              <td className={td}>{"Raditu billahi Rabba"}</td>
              <td className={td}>{"3"}</td>
              <td className={td}>{"Tirmidhi 3389"}</td>
            </tr>
            <tr>
              <td className={td}>{"10"}</td>
              <td className={td}>{"Ya Hayyu ya Qayyum"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Tirmidhi 3524"}</td>
            </tr>
            <tr>
              <td className={td}>{"11"}</td>
              <td className={td}>{"Amsayna 'ala fitratil-Islam"}</td>
              <td className={td}>{"1"}</td>
              <td className={td}>{"Ahmad 15363"}</td>
            </tr>
            <tr>
              <td className={td}>{"12"}</td>
              <td className={td}>{"Allahumma 'afini fi badani (+ refuge from kufr)"}</td>
              <td className={td}>{"3 each"}</td>
              <td className={td}>{"Abu Dawud 5090"}</td>
            </tr>
            <tr>
              <td className={td}>{"13"}</td>
              <td className={td}>{"A'udhu bi kalimatillahit-tammati"}</td>
              <td className={td}>{"3"}</td>
              <td className={td}>{"Tirmidhi 3604; Muslim 2709"}</td>
            </tr>
            <tr>
              <td className={td}>{"14"}</td>
              <td className={td}>{"Subhanallahi wa bihamdihi"}</td>
              <td className={td}>{"100"}</td>
              <td className={td}>{"Bukhari 6405; Muslim 2692"}</td>
            </tr>
            <tr>
              <td className={td}>{"15"}</td>
              <td className={td}>{"La ilaha illallahu wahdahu la sharika lah"}</td>
              <td className={td}>{"10 (or 100)"}</td>
              <td className={td}>{"Abu Dawud 5077; Bukhari 3293"}</td>
            </tr>
            <tr>
              <td className={td}>{"16"}</td>
              <td className={td}>{"Astaghfirullah wa atubu ilayh"}</td>
              <td className={td}>{"100"}</td>
              <td className={td}>{"Muslim 2702"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"The whole set takes about 10 to 12 minutes read slowly. If that feels like too much, start with items 1, 2, 5 and 13 — under four minutes — and add the rest over two weeks. See the "}<InPageLink href="#how-to-build-the-habit">{"habit section"}</InPageLink>{" below."}</p>
      </section>
      <section id="the-complete-evening-adhkar" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Complete Evening Adhkar"}</h2>
        <h3 className="font-display text-2xl">{"1. Ayat al-Kursi — once"}</h3>
        <p>{"The greatest verse in the Quran (Quran 2:255). Whoever recites it in the evening is protected from the jinn until morning (al-Hakim 1/562, graded sahih by al-Albani in Sahih at-Targhib 662), and whoever recites it after every obligatory prayer has nothing standing between him and Paradise except death (an-Nasa'i, as-Sunan al-Kubra 9848, graded sahih by al-Albani). Read the full verse, word by word, in our "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi guide"}</TextLink>{"."}</p>
        <ArabicBlock text={"اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ"} />
        <TransliterationBlock text={"Allahu la ilaha illa huwal-Hayyul-Qayyum, la ta'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard, man dhal-ladhi yashfa'u 'indahu illa bi-idhnih, ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay'in min 'ilmihi illa bima sha', wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifzuhuma, wa huwal-'Aliyyul-'Azim."} />
        <TranslationBlock text={"\"Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.\""} />
        <h3 className="font-display text-2xl">{"2. The three Quls — three times each"}</h3>
        <p>{"Recite Surah al-Ikhlas (112), Surah al-Falaq (113) and Surah an-Nas (114), three times each. The Prophet (peace be upon him) said: \"Recite them three times in the evening and in the morning; they will suffice you against everything.\" (Abu Dawud 5082, Tirmidhi 3575, graded hasan by al-Albani.)"}</p>
        <ArabicBlock text={"قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"} />
        <TransliterationBlock text={"Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad."} />
        <TranslationBlock text={"\"Say: He is Allah, the One. Allah, the Self-Sufficient Master, whom all creatures need. He neither begets nor was He begotten, and there is none equal to Him.\" (Quran 112:1-4)"} />
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِنْ شَرِّ مَا خَلَقَ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ"} />
        <TransliterationBlock text={"Qul a'udhu bi-rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-'uqad. Wa min sharri hasidin idha hasad."} />
        <TranslationBlock text={"\"Say: I seek refuge in the Lord of daybreak, from the evil of what He has created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies.\" (Quran 113:1-5)"} />
        <ArabicBlock text={"قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ"} />
        <TransliterationBlock text={"Qul a'udhu bi-rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas."} />
        <TranslationBlock text={"\"Say: I seek refuge in the Lord of mankind, the King of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, from among the jinn and mankind.\" (Quran 114:1-6)"} />
        <h3 className="font-display text-2xl">{"3. Amsayna wa amsal-mulku lillah — once"}</h3>
        <p>{"The evening declaration. Abdullah ibn Mas'ud (may Allah be pleased with him) reported that the Prophet (peace be upon him) used to say this in the evening, and the same words with \"asbahna\" in the morning (Sahih Muslim 2723)."}</p>
        <ArabicBlock text={"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"} />
        <TransliterationBlock text={"Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir. Rabbi as'aluka khayra ma fi hadhihil-laylati wa khayra ma ba'daha, wa a'udhu bika min sharri ma fi hadhihil-laylati wa sharri ma ba'daha. Rabbi a'udhu bika minal-kasali wa su'il-kibar. Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr."} />
        <TranslationBlock text={"\"We have reached the evening, and the whole kingdom belongs to Allah. All praise is for Allah. None has the right to be worshipped but Allah alone, without partner; His is the kingdom and the praise, and He has power over all things. My Lord, I ask You for the good of this night and the good after it, and I seek refuge in You from the evil of this night and the evil after it. My Lord, I seek refuge in You from laziness and the misery of old age, and from punishment in the Fire and in the grave.\""} />
        <h3 className="font-display text-2xl">{"4. Allahumma bika amsayna — once"}</h3>
        <p>{"Abu Hurayrah (may Allah be pleased with him) reported that the Prophet (peace be upon him) would say \"Allahumma bika asbahna\" in the morning and \"Allahumma bika amsayna\" in the evening (Abu Dawud 5068, Tirmidhi 3391, graded sahih by al-Albani). Hisnul Muslim ends the evening version with \"wa ilaykal-masir\" (and to You is the return); the ending \"wa ilaykan-nushur\" (and to You is the resurrection) is also narrated — both are correct."}</p>
        <ArabicBlock text={"اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ"} />
        <TransliterationBlock text={"Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu wa ilaykal-masir."} />
        <TranslationBlock text={"\"O Allah, by You we reach the evening and by You we reach the morning, by You we live and by You we die, and to You is the return.\""} />
        <h3 className="font-display text-2xl">{"5. Sayyidul Istighfar — once"}</h3>
        <p>{"The master of seeking forgiveness. \"Whoever says it at night with conviction in it, and dies before morning, he will be among the people of Paradise. Whoever says it during the day with conviction in it, and dies that same day before evening, he will be among the people of Paradise.\" (Sahih al-Bukhari 6306.) Read the full guide in our "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar pillar"}</TextLink>{"."}</p>
        <ArabicBlock text={"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ"} />
        <TransliterationBlock text={"Allahumma anta Rabbi, la ilaha illa ant, khalaqtani wa ana 'abduk, wa ana 'ala 'ahdika wa wa'dika mas-tata't, a'udhu bika min sharri ma sana't, abu'u laka bi-ni'matika 'alay, wa abu'u laka bi-dhanbi, faghfir li, fa innahu la yaghfirudh-dhunuba illa ant."} />
        <TranslationBlock text={"\"O Allah, You are my Lord. There is no god but You. You created me, and I am Your servant, and I keep Your covenant and Your promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me, and I acknowledge my sin, so forgive me. None forgives sins except You.\""} />
        <h3 className="font-display text-2xl">{"6. Allahumma inni as'alukal-'afwa wal-'afiyah — once"}</h3>
        <p>{"Abdullah ibn Umar (may Allah be pleased with them both) said the Prophet (peace be upon him) never failed to say these words in the evening and in the morning (Abu Dawud 5074, Ibn Majah 3871, graded sahih by al-Albani)."}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي"} />
        <TransliterationBlock text={"Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah. Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali. Allahummastur 'awrati wa amin raw'ati. Allahummahfazni min bayni yadayya wa min khalfi wa 'an yamini wa 'an shimali wa min fawqi, wa a'udhu bi'azamatika an ughtala min tahti."} />
        <TranslationBlock text={"\"O Allah, I ask You for pardon and well-being in this world and the next. O Allah, I ask You for pardon and well-being in my religion, my worldly life, my family and my wealth. O Allah, cover my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left, and from above me, and I seek refuge in Your greatness from being taken unawares from beneath me.\""} />
        <h3 className="font-display text-2xl">{"7. Allahumma 'alimal-ghaybi wash-shahadah — once"}</h3>
        <p>{"The Prophet (peace be upon him) taught this to Abu Bakr (may Allah be pleased with him) and told him to say it \"when you reach the morning, the evening, and when you go to bed\" (Abu Dawud 5067, Tirmidhi 3529, graded sahih by al-Albani)."}</p>
        <ArabicBlock text={"اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ"} />
        <TransliterationBlock text={"Allahumma 'alimal-ghaybi wash-shahadati, Fatiras-samawati wal-ard, Rabba kulli shay'in wa malikah, ash-hadu an la ilaha illa ant, a'udhu bika min sharri nafsi wa min sharrish-shaytani wa shirkihi, wa an aqtarifa 'ala nafsi su'an aw ajurrahu ila Muslim."} />
        <TranslationBlock text={"\"O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord of everything and its Possessor, I bear witness that there is none worthy of worship but You. I seek refuge in You from the evil of my soul, from the evil of the devil and his traps, and from bringing evil upon myself or harming any Muslim.\""} />
        <h3 className="font-display text-2xl">{"8. Bismillahil-ladhi la yadurru — three times"}</h3>
        <p>{"\"Whoever says it three times in the evening will not be afflicted by any sudden calamity until morning, and whoever says it three times in the morning will not be afflicted by any sudden calamity until evening.\" (Abu Dawud 5088, Tirmidhi 3388, graded sahih by al-Albani.) The narrator was Uthman ibn Affan (may Allah be pleased with him)."}</p>
        <ArabicBlock text={"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"} />
        <TransliterationBlock text={"Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama', wa huwas-Sami'ul-'Alim."} />
        <TranslationBlock text={"\"In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.\""} />
        <h3 className="font-display text-2xl">{"9. Raditu billahi Rabba — three times"}</h3>
        <p>{"\"There is no servant who says this three times in the morning and three times in the evening except that Allah will make it incumbent upon Himself to please him on the Day of Resurrection.\" (Tirmidhi 3389, graded hasan.) "}<strong>{"A note on grading:"}</strong>{" al-Albani classed this report as inauthentic, while Shu'ayb al-Arna'ut graded it sahih li-ghayrihi (authentic due to supporting reports). Scholars differ — say it, but know the grading is disputed. There is also a once-a-day version with a different wording of the reward: \"Whoever says it in the morning, the Prophet (peace be upon him) will take him by the hand until he enters Paradise\" (al-Tabarani, al-Mu'jam al-Kabir 838, authenticated by al-Albani in as-Silsilah as-Sahihah 2686)."}</p>
        <ArabicBlock text={"رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا"} />
        <TransliterationBlock text={"Raditu billahi Rabba, wa bil-Islami dina, wa bi-Muhammadin sallallahu 'alayhi wa sallama Nabiyya."} />
        <TranslationBlock text={"\"I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.\""} />
        <h3 className="font-display text-2xl">{"10. Ya Hayyu ya Qayyum — once"}</h3>
        <p>{"\"When evening came, the Prophet (peace be upon him) would say: O Ever-Living, O Self-Sustaining, by Your mercy I seek help. Set right all my affairs for me, and do not leave me to myself for even the blink of an eye.\" (Tirmidhi 3524, graded hasan by al-Albani.)"}</p>
        <ArabicBlock text={"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ"} />
        <TransliterationBlock text={"Ya Hayyu ya Qayyum, bi-rahmatika astaghith, aslih li sha'ni kullah, wa la takilni ila nafsi tarfata 'ayn."} />
        <TranslationBlock text={"\"O Ever-Living, O Self-Sustaining, by Your mercy I seek help. Set right all my affairs for me, and do not leave me to myself for even the blink of an eye.\""} />
        <h3 className="font-display text-2xl">{"11. Amsayna 'ala fitratil-Islam — once"}</h3>
        <p>{"\"We have reached the evening upon the fitrah of Islam.\" (Musnad Ahmad 15363, authenticated by al-Albani in Sahih al-Jami' 4674.) The narration records the morning wording (\"Asbahna...\"); the evening form is the same words with \"amsayna\", as listed in the standard adhkar books."}</p>
        <ArabicBlock text={"أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ"} />
        <TransliterationBlock text={"Amsayna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifan Musliman wa ma kana minal-mushrikin."} />
        <TranslationBlock text={"\"We have reached the evening upon the natural religion of Islam, the word of sincere devotion, the religion of our Prophet Muhammad (peace be upon him), and the faith of our father Ibrahim — he was upright and a Muslim, and he was not of those who worship others besides Allah.\""} />
        <h3 className="font-display text-2xl">{"12. Allahumma 'afini fi badani — three times each part"}</h3>
        <p>{"Abdur-Rahman ibn Abi Bakrah reported that his father, Abu Bakrah (may Allah be pleased with him), would say these words three times in the morning and three times in the evening, and told him the Prophet (peace be upon him) used to say them (Abu Dawud 5090, graded hasan by al-Albani)."}</p>
        <ArabicBlock text={"اللَّهُمَّ عَافِنِي فِي بَدَنِي اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي لَا إِلَهَ إِلَّا أَنْتَ"} />
        <TransliterationBlock text={"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa ant."} />
        <TranslationBlock text={"\"O Allah, grant me well-being in my body. O Allah, grant me well-being in my hearing. O Allah, grant me well-being in my sight. There is none worthy of worship but You.\""} />
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ لَا إِلَهَ إِلَّا أَنْتَ"} />
        <TransliterationBlock text={"Allahumma inni a'udhu bika minal-kufri wal-faqri, wa a'udhu bika min 'adhabin-l-qabr, la ilaha illa ant."} />
        <TranslationBlock text={"\"O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is none worthy of worship but You.\""} />
        <h3 className="font-display text-2xl">{"13. A'udhu bi kalimatillahit-tammati — three times (evening only)"}</h3>
        <p>{"The one evening-only item in the set. \"Whoever says it three times in the evening, no poisonous sting will harm him that night.\" (Tirmidhi 3604, graded hasan by Tirmidhi.) In Sahih Muslim, the Prophet (peace be upon him) told a man stung by a scorpion that it would not have harmed him had he said it in the evening (Sahih Muslim 2709). The narrator Suhayl said his family said it every night, and when a girl among them was stung she felt no pain."}</p>
        <ArabicBlock text={"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"} />
        <TransliterationBlock text={"A'udhu bi kalimatillahit-tammati min sharri ma khalaq."} />
        <TranslationBlock text={"\"I seek refuge in the perfect words of Allah from the evil of what He has created.\""} />
        <h3 className="font-display text-2xl">{"14. Subhanallahi wa bihamdihi — one hundred times"}</h3>
        <p>{"\"Whoever says 'Glory be to Allah and praise be to Him' one hundred times in the morning and in the evening, no one will come on the Day of Resurrection with anything better than what he has brought, except one who said the same or more.\" (Sahih Muslim 2692.) Use the "}<TextLink href="/">{"TasbihHub counter"}</TextLink>{" to keep the count — one hundred is easy to lose track of without it."}</p>
        <ArabicBlock text={"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"} />
        <TransliterationBlock text={"Subhanallahi wa bihamdihi."} />
        <TranslationBlock text={"\"Glory be to Allah and praise be to Him.\""} />
        <h3 className="font-display text-2xl">{"15. La ilaha illallahu wahdahu la sharika lah — ten times (or one hundred)"}</h3>
        <p>{"Two narrations, both authentic — do not confuse them. "}<strong>{"Ten times in the evening:"}</strong>{" \"Whoever says it ten times in the evening will have the same reward as in the morning — the reward of freeing a slave, ten good deeds, ten sins erased, and protection from Satan until morning.\" (Abu Dawud 5077, graded sahih by al-Albani.) "}<strong>{"One hundred times in the day:"}</strong>{" \"Whoever says it one hundred times in a day will have the reward of freeing ten slaves, one hundred good deeds will be written for him, one hundred sins erased, and it will be a protection for him from Satan that day until evening.\" (Sahih al-Bukhari 3293, Sahih Muslim 2691.) The ten is the evening adhkar count; the hundred is the daily count."}</p>
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"} />
        <TransliterationBlock text={"La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir."} />
        <TranslationBlock text={"\"None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is able to do all things.\""} />
        <h3 className="font-display text-2xl">{"16. Astaghfirullah wa atubu ilayh — one hundred times"}</h3>
        <p>{"The Prophet (peace be upon him) said: \"I seek Allah's forgiveness and repent to Him one hundred times a day.\" (Sahih Muslim 2702.) This is a daily count, not an evening-only one — most of it can be done after the evening adhkar, or spread through the day."}</p>
        <ArabicBlock text={"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ"} />
        <TransliterationBlock text={"Astaghfirullaha wa atubu ilayh."} />
        <TranslationBlock text={"\"I seek Allah's forgiveness, and to Him I repent.\""} />
      </section>
      <section id="at-night-the-last-two-verses-of-al-baqarah" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"At Night: The Last Two Verses of al-Baqarah"}</h2>
        <p>{"Not part of Hisnul Muslim's evening chapter, but the night recitation that belongs with it. \"Whoever recites the last two verses of Surah al-Baqarah at night, they will suffice him.\" (Sahih al-Bukhari 5009.) Read Quran 2:285-286 before you sleep — after the evening adhkar, they are the last fence of the day."}</p>
      </section>
      <section id="when-to-read-the-evening-adhkar" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When to Read the Evening Adhkar"}</h2>
        <p>{"The window is "}<strong>{"from Asr until sunset (Maghrib)"}</strong>{" — that is the best time, and the strongest position. The Quran commands remembrance \"before the setting of the sun\" (Quran 20:130, 50:39), and the evening adhkar are tied to that window. Many people read them right after the Asr prayer."}</p>
        <p>{"What if you miss it? Read them after Maghrib. The preferred time is before sunset, but scholars say they can be read after sunset if the window was missed — a late reading is better than none. If you only remember at night, read them then; do not skip them entirely because the ideal window passed."}</p>
        <p>{"Practical order: pray Asr, stay seated where you prayed, and read the adhkar before the evening takes over. If Asr was prayed at work or on the road, read them when you get home — even after Maghrib."}</p>
      </section>
      <section id="benefits-of-the-evening-adhkar" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Benefits of the Evening Adhkar"}</h2>
        <ScrollTable label={"Benefits of the Evening Adhkar"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Benefit"}</th>
              <th scope="col" className={th}>{"Source"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Protection from the jinn until morning"}</td>
              <td className={td}>{"Ayat al-Kursi — al-Hakim 1/562, sahih per al-Albani"}</td>
            </tr>
            <tr>
              <td className={td}>{"\"They will suffice you against everything\""}</td>
              <td className={td}>{"The three Quls — Abu Dawud 5082, hasan"}</td>
            </tr>
            <tr>
              <td className={td}>{"Paradise, if you die that night with conviction"}</td>
              <td className={td}>{"Sayyidul Istighfar — Bukhari 6306"}</td>
            </tr>
            <tr>
              <td className={td}>{"No sudden calamity until morning"}</td>
              <td className={td}>{"Bismillahil-ladhi la yadurru — Abu Dawud 5088, sahih"}</td>
            </tr>
            <tr>
              <td className={td}>{"No poisonous sting will harm you that night"}</td>
              <td className={td}>{"A'udhu bi kalimatillah x3 — Tirmidhi 3604, hasan"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allah's pleasure on the Day of Resurrection"}</td>
              <td className={td}>{"Raditu billahi Rabba — Tirmidhi 3389 (grading differs, see item 9)"}</td>
            </tr>
            <tr>
              <td className={td}>{"No one comes on the Day of Resurrection with better"}</td>
              <td className={td}>{"Subhanallahi wa bihamdihi x100 — Muslim 2692"}</td>
            </tr>
            <tr>
              <td className={td}>{"Protection from Satan until morning"}</td>
              <td className={td}>{"Tahlil x10 — Abu Dawud 5077, sahih"}</td>
            </tr>
            <tr>
              <td className={td}>{"The last two verses of al-Baqarah \"suffice him\" at night"}</td>
              <td className={td}>{"Bukhari 5009"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="morning-vs-evening-whats-different" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Morning vs Evening — What's Different?"}</h2>
        <p>{"Most of the set is the same. The differences are small but real:"}</p>
        <ScrollTable label={"Morning vs Evening — What's Different?"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}></th>
              <th scope="col" className={th}>{"Morning"}</th>
              <th scope="col" className={th}>{"Evening"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>{"Opening dua"}</td>
              <td className={td}><em>{"Asbahna"}</em>{" wa asbahal-mulku lillah"}</td>
              <td className={td}><em>{"Amsayna"}</em>{" wa amsal-mulku lillah"}</td>
            </tr>
            <tr>
              <td className={td}>{"Short dua"}</td>
              <td className={td}>{"Allahumma bika "}<em>{"asbahna"}</em></td>
              <td className={td}>{"Allahumma bika "}<em>{"amsayna"}</em></td>
            </tr>
            <tr>
              <td className={td}>{"Fitrah dua"}</td>
              <td className={td}><em>{"Asbahna"}</em>{" 'ala fitratil-Islam"}</td>
              <td className={td}><em>{"Amsayna"}</em>{" 'ala fitratil-Islam"}</td>
            </tr>
            <tr>
              <td className={td}>{"A'udhu bi kalimatillah x3"}</td>
              <td className={td}>{"No"}</td>
              <td className={td}>{"Yes — evening only"}</td>
            </tr>
            <tr>
              <td className={td}>{"'Ilman nafi'an"}</td>
              <td className={td}>{"Yes — after Fajr salam"}</td>
              <td className={td}>{"No — morning only"}</td>
            </tr>
            <tr>
              <td className={td}>{"When"}</td>
              <td className={td}>{"Fajr to sunrise"}</td>
              <td className={td}>{"Asr to sunset"}</td>
            </tr>
            <tr>
              <td className={td}>{"Protection lasts"}</td>
              <td className={td}>{"Until evening"}</td>
              <td className={td}>{"Until morning"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"Read the full "}<TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar guide"}</TextLink>{" for the morning set with the same detail."}</p>
      </section>
      <section id="how-to-build-the-habit" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"How to Build the Habit"}</h2>
        <p><strong>{"Week 1 — four items, under four minutes."}</strong>{" Ayat al-Kursi once, the three Quls once each, Sayyidul Istighfar once, A'udhu bi kalimatillah three times. Do this every evening after Asr, before dinner or your phone. That is the whole routine for week one."}</p>
        <p><strong>{"Week 2 — add the short duas."}</strong>{" Add Amsayna, Allahumma bika amsayna, Bismillahil-ladhi x3, and Raditu x3. Now you are at about seven minutes."}</p>
        <p><strong>{"Week 3 — add the rest."}</strong>{" Add the 'afiyah dua, the 'alimal-ghayb dua, Ya Hayyu ya Qayyum, the fitrah dua, 'afini x3, and the hundred-count items. Use the "}<TextLink href="/">{"TasbihHub counter"}</TextLink>{" for the x100 tasbih — counting to one hundred by hand is where most people give up."}</p>
        <p><strong>{"If you miss an evening:"}</strong>{" read them when you remember, even after Maghrib or at night. Do not \"make up\" yesterday's — just start again today. The habit matters more than any single evening. And if you are already in bed, the last two verses of al-Baqarah still count — read them and sleep."}</p>
      </section>
      <section id="items-some-books-list-read-with-the-grading-in-mind" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Items Some Books List — Read With the Grading in Mind"}</h2>
        <p>{"Three wordings appear in many adhkar books but rest on weak or disputed chains. They are not in the numbered list above, and here is why:"}</p>
        <p><strong>{"Hasbiyallahu la ilaha illa hu — seven times."}</strong>{" \"Allah is sufficient for me; there is no deity except Him. Upon Him I rely, and He is the Lord of the Mighty Throne.\" The report (Abu Dawud 5081) is the words of "}<strong>{"Abu al-Darda (may Allah be pleased with him), not a saying of the Prophet (peace be upon him)"}</strong>{". Al-Albani classed it as fabricated as a Prophetic hadith, while Shu'ayb al-Arna'ut graded the chain back to Abu al-Darda as authentic, and Ibn Baz called it good. Scholars differ sharply — do not attribute the promise (\"Allah will suffice him\") to the Prophet (peace be upon him). Many people still say it as a Companion's reported practice; if you do, know what it is."}</p>
        <p><strong>{"Allahumma ma amsa bi min ni'matin — once."}</strong>{" \"O Allah, whatever blessing I or any of Your creation has received this evening, it is from You alone.\" The report (Abu Dawud 5073) is graded weak by al-Albani, Shu'ayb al-Arna'ut and others, though Ibn Hibban, Ibn al-Qayyim and Ibn Baz accepted it. Not in the core list for that reason."}</p>
        <p><strong>{"Allahumma inni amsaytu ush-hiduka — once."}</strong>{" \"O Allah, I testify before You, the bearers of Your Throne, Your angels and all Your creation, that You are Allah.\" The report (Abu Dawud 5069) is graded weak by al-Albani and others. Same treatment as above."}</p>
        <p>{"The point is not to ban these words — the meanings are all sound — but to be honest about what is firmly established and what is not. A guide that hides grading is not a guide you can trust."}</p>
      </section>
      <section id="worth-saying-too-but-not-a-fixed-evening-item" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Worth Saying Too — But Not a Fixed Evening Item"}</h2>
        <p><strong>{"Allahumma inni a'udhu bika minal-hammi wal-hazan"}</strong>{" — \"O Allah, I seek refuge in You from anxiety and grief, from incapacity and laziness, from cowardice and miserliness, and from being overcome by debt and dominated by others.\" Anas ibn Malik (may Allah be pleased with him) reported that the Prophet (peace be upon him) used to say this often (Sahih al-Bukhari 6369). It has no fixed count and no fixed time — say it as often as you like, including in the evening. The story that the Prophet taught it to Abu Umamah specifically for \"every morning and evening\" is weak (Ibn Hajar, Nata'ij al-Afkar 2/376), so do not present it as a numbered evening item."}</p>
        <p><strong>{"Allahumma inni as'alukal-jannah x7"}</strong>{" — \"O Allah, I ask You for Paradise and I seek Your protection from the Fire.\" Seven times a day, morning or evening (authenticated by al-Albani in as-Silsilah as-Sahihah 2506). The exact wording is not compulsory — any wording asking for Paradise and refuge from the Fire works."}</p>
      </section>
      <section id="common-mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes"}</h2>
        <p><strong>{"Reading them after Maghrib and thinking they don't count."}</strong>{" The best window is Asr to sunset, but they can be read after sunset if missed. Late is better than never."}</p>
        <p><strong>{"Rushing through the hundred-count items."}</strong>{" Subhanallahi wa bihamdihi x100 and Astaghfirullah x100 are the two places people mumble fastest. Use a counter and say them at a pace where you hear each word."}</p>
        <p><strong>{"Treating the counts as magic numbers."}</strong>{" The counts come from the narrations — 3, 7, 10, 100 — but the reward is tied to saying the words with understanding, not to hitting a number. There is no authentic hadith promising a result for reading the evening adhkar 41 or 313 times, or for any other invented count."}</p>
        <p><strong>{"Skipping the meaning."}</strong>{" The adhkar work on the heart when you know what you are saying. Read the translations in this guide until the Arabic starts to carry its meaning for you."}</p>
        <p><strong>{"Adding fixed counts to duas that have none."}</strong>{" The hammi wal-hazan dua and the 'afiyah dua have no fixed count in the narrations — saying them once is what the Prophet did. Do not invent a count for them."}</p>
        <p><strong>{"Reading the morning wording in the evening."}</strong>{" The most common slip is saying \"asbahna\" after Asr out of habit. The evening words are \"amsayna\", \"hadhihil-laylah\" (this night), and \"wa ilaykal-masir\". If you catch yourself, just correct it and carry on."}</p>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"What are evening adhkar?"}</h3>
        <p>{"Evening adhkar (Adhkar al-Masa) are the remembrances the Prophet Muhammad (peace be upon him) taught his companions to recite after Asr prayer until sunset — Quranic verses like Ayat al-Kursi and the three Quls, plus short duas and tasbih formulas, collected most famously in Hisnul Muslim (Fortress of the Muslim)."}</p>
        <h3 className="font-display text-2xl">{"When should I read the evening adhkar?"}</h3>
        <p>{"After Asr prayer until sunset (Maghrib) is the best time. If you miss that window, read them after Maghrib — the preferred time is before sunset, but a late reading is better than none."}</p>
        <h3 className="font-display text-2xl">{"What time do evening adhkar start and end?"}</h3>
        <p>{"They start after Asr and end at sunset. Many people read them right after Asr prayer. If Asr was prayed late or you forgot, read them after Maghrib; scholars allow that when the window is missed."}</p>
        <h3 className="font-display text-2xl">{"Can I read the evening adhkar after Maghrib?"}</h3>
        <p>{"Yes. The preferred time is before sunset, but they can be read after sunset if missed. Do not skip them entirely because the ideal window passed."}</p>
        <h3 className="font-display text-2xl">{"How long do the evening adhkar take?"}</h3>
        <p>{"About 10 to 12 minutes read slowly, or under four minutes for the four core items (Ayat al-Kursi, the three Quls, Sayyidul Istighfar, A'udhu bi kalimatillah x3). The hundred-count tasbih takes the most time — use a counter."}</p>
        <h3 className="font-display text-2xl">{"Are morning and evening adhkar the same?"}</h3>
        <p>{"Mostly, yes. The same core items appear in both, with the opening duas changed from \"asbahna\" (morning) to \"amsayna\" (evening). Two items differ: A'udhu bi kalimatillah x3 is evening-only, and 'ilman nafi'an is morning-only. The timing differs too — Fajr to sunrise in the morning, Asr to sunset in the evening."}</p>
        <h3 className="font-display text-2xl">{"Is there an evening adhkar PDF?"}</h3>
        <p>{"TasbihHub does not offer a PDF file. You can print this page or save it as PDF from your browser (Ctrl+P or Cmd+P, then \"Save as PDF\") — that gives you the full set with Arabic, transliteration and translation to keep offline."}</p>
        <h3 className="font-display text-2xl">{"Is there evening adhkar audio?"}</h3>
        <p>{"TasbihHub has no audio yet, and this page does not include anyone else's recitation. The Mufti Menk, Mishary and Omar Hisham recordings people search for are on YouTube and audio apps — this page is a text guide you can read and follow along with."}</p>
        <h3 className="font-display text-2xl">{"What is the evening dua after Asr?"}</h3>
        <p>{"The evening set begins after Asr with Ayat al-Kursi, then the three Quls three times each, then \"Amsayna wa amsal-mulku lillah\". There is no single \"dua after Asr\" — the evening adhkar are the set."}</p>
        <h3 className="font-display text-2xl">{"Do I need to read them in order?"}</h3>
        <p>{"No fixed order is commanded. The order in this guide follows Hisnul Muslim, which is the order most Muslims use. What matters is saying them, not the sequence."}</p>
        <h3 className="font-display text-2xl">{"Can I read the evening adhkar in English only?"}</h3>
        <p>{"The reward and the wording are tied to the Arabic as the Prophet taught it. If you cannot read Arabic yet, read the transliteration and the translation together — learn the Arabic a little at a time. The translation alone is not the dhikr itself."}</p>
        <h3 className="font-display text-2xl">{"What if I forget some of the evening adhkar?"}</h3>
        <p>{"Say what you remember. The core four — Ayat al-Kursi, the three Quls, Sayyidul Istighfar, A'udhu bi kalimatillah x3 — cover the most important protection and forgiveness. Add the rest as you memorize them; nobody learns sixteen items in a day."}</p>
        <h3 className="font-display text-2xl">{"Do the evening adhkar really protect me?"}</h3>
        <p>{"The narrations promise protection — from the jinn, from sudden calamity, from poisonous stings, from Satan, from \"everything\" — for the one who says them. The promises are attached to saying them with conviction and understanding, not to rushing through them. The grading of each promise is stated next to its item in this guide."}</p>
        <h3 className="font-display text-2xl">{"Can children read the evening adhkar?"}</h3>
        <p>{"Yes. Teach them the short ones first — A'udhu bi kalimatillah x3, the three Quls, Subhanallahi wa bihamdihi — and add the longer ones as they grow. There is no age limit on dhikr."}</p>
        <h3 className="font-display text-2xl">{"What should I read before sleeping?"}</h3>
        <p>{"After the evening adhkar, read Ayat al-Kursi (Bukhari 2311 — a guardian from Allah until morning) and the last two verses of Surah al-Baqarah (Bukhari 5009 — \"they will suffice him\"). Those two are the night's own adhkar."}</p>
      </section>
      <section id="print-or-save-this-page-as-pdf" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Print or Save This Page as PDF"}</h2>
        <p>{"There is no PDF file to download — and no website should ask you to download one for the evening adhkar. Use your browser: press Ctrl+P (Windows) or Cmd+P (Mac), choose \"Save as PDF\", and you have the full set with Arabic, transliteration and translation to keep on your phone or print and keep by your prayer mat."}</p>
        <PrintPdfButton />
      </section>
      <section id="related-duas-on-tasbihhub" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Related Duas on TasbihHub"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>{" — the morning set, with the same detail"}</li>
          <li><TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{" — Quran 2:255, word by word, with its benefits"}</li>
          <li><TextLink href="/duas/dua-after-salah">{"Dua After Salah"}</TextLink>{" — the complete adhkar after every fard prayer"}</li>
          <li><TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{" — the master dua for forgiveness"}</li>
          <li><TextLink href="/duas">{"All Duas"}</TextLink>{" — the daily duas hub"}</li>
          <li><TextLink href="/adhkar">{"Adhkar"}</TextLink>{" — the adhkar collections hub, with the counter"}</li>
        </ul>
      </section>
      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Sources"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>{"Hisnul Muslim (Fortress of the Muslim) by Sa'id ibn Ali al-Qahtani, ch. 27 (morning and evening), items 75-94"}</li>
          <li>{"Sahih al-Bukhari 3293, 5009, 6306, 6369, 6405"}</li>
          <li>{"Sahih Muslim 2691, 2692, 2702, 2709, 2723, 2726"}</li>
          <li>{"Sunan Abi Dawud 5067, 5068, 5069, 5073, 5074, 5077, 5081, 5082, 5088, 5090"}</li>
          <li>{"Jami' at-Tirmidhi 3388, 3389, 3391, 3524, 3529, 3575, 3604"}</li>
          <li>{"Sunan Ibn Majah 3871"}</li>
          <li>{"Musnad Ahmad 8719, 15363"}</li>
          <li>{"an-Nasa'i, as-Sunan al-Kubra 9848, 10406"}</li>
          <li>{"al-Tabarani, al-Mu'jam al-Kabir 838"}</li>
          <li>{"al-Hakim, al-Mustadrak 1/562"}</li>
          <li>{"Quran 2:255, 2:285-286, 20:130, 33:42, 50:39"}</li>
          <li>{"Grading references: al-Albani, as-Silsilah as-Sahihah 2506, 2563, 2686 and Sahih at-Targhib 662; Ibn Hajar, Nata'ij al-Afkar 2/376; Shu'ayb al-Arna'ut (Raditu, Hasbiyallahu)"}</li>
        </ul>
      </section>
      <p className="text-sm">
        <TextLink href="/adhkar">More adhkar</TextLink>
      </p>
    </PageShell>
  );
}
