import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Travelling: Arabic, Transliteration & Meaning";
const description = "Dua for travelling in Arabic, transliteration and English translation — the Prophet's travel dua, plus duas for leaving home, plane, car and returning.";
const canonical = `${SITE_URL}/duas/dua-for-travelling`;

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
    "question": "1. What is the dua for travelling?",
    "answer": "The dua for travelling is the supplication the Prophet Muhammad ﷺ said every time he mounted his ride: \"Allahu Akbar\" three times, then \"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Allahumma inna nas'aluka fi safarina hadha al-birra wat-taqwa...\" — asking Allah for righteousness, ease, companionship and protection. The full text is at the top of this page, and it is recorded in Sahih Muslim 1342."
  },
  {
    "question": "2. What is the dua for travelling in English?",
    "answer": "In English it is: \"Glory be to Him who has subjected this to us, and we could never have subdued it ourselves. And to our Lord we shall surely return. O Allah, we ask You in this journey of ours for righteousness and God-consciousness, and for deeds that please You. O Allah, make this journey easy for us and fold up its distance for us. O Allah, You are the Companion on the journey and the Guardian over the family. O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return concerning wealth and family.\" Saying it in English is valid — Allah understands every language — but learning the Arabic carries the exact words of the Prophet ﷺ."
  },
  {
    "question": "3. Is there a different dua for travelling by plane?",
    "answer": "No. There is no separate \"plane dua\" in the Sunnah. The same safar dua covers plane, car, train and ship, because the verse it quotes (Quran 43:12–13) mentions ships and riding animals in one passage. On a flight, say \"Allahu Akbar\" three times when you sit down, then the dua; say \"Allahu Akbar\" on the climb and \"SubhanAllah\" on the descent (Sahih al-Bukhari 2993)."
  },
  {
    "question": "4. What is the dua for travelling by car?",
    "answer": "The same dua for travel (Sahih Muslim 1342), said when you sit in the driver's seat before starting the engine. The mounting dua from Ali (may Allah be pleased with him) — \"Bismillah, alhamdulillah, Subhanalladhi sakhkhara lana hadha...\" (Jami at-Tirmidhi 3446) — fits a car especially well, since you are literally mounting a ride. Say \"Bismillah\" as you turn the key."
  },
  {
    "question": "5. What should I say before starting a journey?",
    "answer": "Four things, in order: pray two light rak'ahs at home; say the leaving-home dua at the door (\"Bismillahi, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah\" — Abu Dawud 5095); say \"Allahu Akbar\" three times when you settle into your seat; then recite the full travel dua (Sahih Muslim 1342). That is the complete Sunnah sequence for starting a journey."
  },
  {
    "question": "6. What is the dua for a safe journey?",
    "answer": "The dua for a safe journey is the main travel dua itself — it ends with \"O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return concerning wealth and family.\" Add the leaving-home dua for protection at the door, and Ayat al-Kursi (Surah al-Baqarah 2:255) before you leave — the Prophet ﷺ said a guardian from Allah remains over the one who recites it (Sahih al-Bukhari 2311)."
  },
  {
    "question": "7. What dua should I say for someone travelling?",
    "answer": "Say to the traveller: \"Astawdi'ullaha dinaka wa amanataka wa khawatima 'amalik\" — \"I entrust your religion, your trustworthiness, and the final outcomes of your deeds to Allah.\" (Jami at-Tirmidhi 3443) You can also say: \"Zawwadakallahu at-taqwa, wa ghafara dhanbaka, wa yassara lakal-khayra haythuma kunt\" — \"May Allah provide you with God-consciousness, forgive your sins, and make goodness easy for you wherever you are.\" (Jami at-Tirmidhi 3444)"
  },
  {
    "question": "8. What is the dua when returning from travel?",
    "answer": "On the way back, say the same travel dua again and add: \"Ayibuna, ta'ibuna, 'abiduna, li-Rabbina hamidun\" — \"We return, repentant, worshipping, and praising our Lord.\" (Sahih Muslim 1342) When you reach home, the Prophet ﷺ would go straight to the mosque and pray two rak'ahs (Sahih al-Bukhari 3088; Sahih Muslim 716)."
  },
  {
    "question": "9. Can I say the travel dua in English only?",
    "answer": "Yes. Allah hears dua in every language, and a sincere dua in English is better than Arabic words recited without understanding. But the Arabic is short — one paragraph — and the 7-day plan on this page memorises it in a week. Learn the Arabic for the blessing of the Prophet's ﷺ exact words, and keep the English meaning alongside it so you know what you are asking for."
  },
  {
    "question": "10. Do I say the travel dua for short trips too?",
    "answer": "Yes. The Prophet ﷺ said it on every journey, and the scholars do not limit it to long travel. A trip to the next town, a drive to work, a short flight — the dua takes ten seconds, and the habit is what matters. The short Quranic version (Subhanalladhi sakhkhara lana hadha...) is enough for a short trip; save the full version for longer journeys."
  },
  {
    "question": "11. What is the dua for travelling in Arabic?",
    "answer": "The full Arabic is: \"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ وَكَآبَةِ الْمَنْظَرِ وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ\" — with \"Allahu Akbar\" three times before it. The full text with transliteration and translation is at the top of this page."
  },
  {
    "question": "12. Is the traveller's dua answered?",
    "answer": "Yes. The Prophet ﷺ said: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — hasan) That is why the journey is not only a time for the fixed travel duas — it is a time to make your own duas, for your family, your work and your future, while the road is empty and your heart is turned to Allah."
  },
  {
    "question": "13. What is safar ki dua?",
    "answer": "\"Safar ki dua\" is the Urdu name for the same dua for travelling — safar means journey. It is the dua from Sahih Muslim 1342 given in full on this page: \"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin...\" There is no separate \"safar dua\" — safar ki dua, dua for travel, dua for travelling and dua for journey are all the same supplication in different words."
  },
  {
    "question": "14. How do I pray while travelling?",
    "answer": "Shorten the four-rak'ah prayers — Zuhr, Asr and Isha become two rak'ahs each; Fajr and Maghrib stay as they are. Allah says: \"When you travel in the land, there is no blame upon you for shortening the prayer.\" (Quran 4:101) On a long or pressing journey, Zuhr and Asr can be combined, and Maghrib and Isha can be combined, as the Prophet ﷺ did (Sahih Muslim 705). Pray on the plane or in the car park if you cannot reach a mosque — the prayer does not wait for arrival."
  },
  {
    "question": "15. What dua protects you while travelling?",
    "answer": "Three layers protect a traveller: the leaving-home dua (\"Bismillahi, tawakkaltu 'alallah...\" — Abu Dawud 5095, \"you have been sufficed and protected\"), Ayat al-Kursi before setting out (Sahih al-Bukhari 2311), and the overnight-stop dua at every halt (\"A'udhu bi kalimatillahit-tammati min sharri ma khalaq\" — Sahih Muslim 2708, \"nothing will harm him until he leaves that place\"). Add the morning and evening adhkar as your daily routine — see our Morning Adhkar and Evening Adhkar guides — and the travel dua itself, which asks Allah directly for protection from the hardship of travel and an evil return."
  }
];

const toc = [
  {
    "id": "the-dua-for-travelling-full-text",
    "label": "The Dua for Travelling (Full Text)"
  },
  {
    "id": "dua-for-travelling-word-by-word",
    "label": "Dua for Travelling — Word by Word"
  },
  {
    "id": "the-7-moments-of-the-journey-every-dua-for-travel-in-order",
    "label": "The 7 Moments of the Journey: Every Dua for Travel in Order"
  },
  {
    "id": "dua-for-travelling-by-plane",
    "label": "Dua for Travelling by Plane"
  },
  {
    "id": "dua-for-travelling-by-car",
    "label": "Dua for Travelling by Car"
  },
  {
    "id": "dua-for-someone-travelling-dua-for-a-safe-journey-for-a-loved-one",
    "label": "Dua for Someone Travelling — Dua for a Safe Journey for a Loved One"
  },
  {
    "id": "why-the-travellers-dua-is-answered",
    "label": "Why the Traveller's Dua Is Answered"
  },
  {
    "id": "the-travellers-prayer-qasr-a-short-practical-box",
    "label": "The Traveller's Prayer (Qasr) — a Short Practical Box"
  },
  {
    "id": "protection-while-travelling-ayat-al-kursi",
    "label": "Protection While Travelling: Ayat al-Kursi"
  },
  {
    "id": "common-mistakes-when-saying-the-dua-for-travel",
    "label": "Common Mistakes When Saying the Dua for Travel"
  },
  {
    "id": "authenticity-and-grading-what-is-certain-what-is-disputed",
    "label": "Authenticity and Grading — What Is Certain, What Is Disputed"
  },
  {
    "id": "7-day-plan-memorise-the-dua-for-travelling",
    "label": "7-Day Plan: Memorise the Dua for Travelling"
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

export default function DuaForTravellingPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Travelling" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Travelling: The Complete Guide to the Prophet's Travel Duas"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — Sahih Muslim, Jami at-Tirmidhi, Sunan Abi Dawud or Hisnul Muslim — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The dua for travelling is the supplication the Prophet Muhammad "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said every time he mounted his ride to set out on a journey: three takbirs, then the words of Surah Az-Zukhruf (43:13–14), then four requests for righteousness, ease, companionship and protection. It is recorded in Sahih Muslim 1342, and it covers every kind of travel — plane, car, train or ship — because the Sunnah has no separate \"plane dua\" or \"car dua\"."}</p>
        <p>{"This guide gives you the full dua in Arabic, transliteration and English translation, a word-by-word breakdown so you understand every phrase, and the six other duas of the journey — leaving home, mounting, on the road, stopping overnight, entering a town, and returning home — plus the dua to say for someone else who is travelling."}</p>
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
      <section id="the-dua-for-travelling-full-text" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Travelling (Full Text)"}</h2>
        <p>{"Say this once you are settled in your seat — in a car, on a plane, on a train — before the journey starts. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" began with \"Allahu Akbar\" three times, then recited it."}</p>
        <p><strong>{"Say three times:"}</strong></p>
        <ArabicBlock text={"اللَّهُ أَكْبَرُ"} />
        <TransliterationBlock text={"Allahu Akbar — Allah is the Greatest."} />
        <p><strong>{"Then say:"}</strong></p>
        <ArabicBlock text={"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ وَكَآبَةِ الْمَنْظَرِ وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ"} />
        <TransliterationBlock text={"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Allahumma inna nas'aluka fi safarina hadha al-birra wat-taqwa, wa minal-'amali ma tarda. Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah. Allahumma antas-sahibu fis-safar, wal-khalifatu fil-ahl. Allahumma inni a'udhu bika min wa'tha'is-safar, wa ka'abatil-manzar, wa su'il-munqalabi fil-mali wal-ahl."} />
        <p><strong>Translation:</strong></p>
        <TranslationBlock text={"\"Glory be to Him who has subjected this to us, and we could never have subdued it ourselves. And to our Lord we shall surely return. O Allah, we ask You in this journey of ours for righteousness and God-consciousness, and for deeds that please You. O Allah, make this journey easy for us and fold up its distance for us. O Allah, You are the Companion on the journey and the Guardian over the family. O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return concerning wealth and family.\""} />
        <p><strong>{"Source:"}</strong>{" Abdullah ibn Umar (may Allah be pleased with him) narrated that whenever the Messenger of Allah "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" mounted his camel to set out on a journey, he said \"Allahu Akbar\" three times, then recited this dua. (Sahih Muslim 1342)"}</p>
        <h3 className="font-display text-2xl">{"The short version"}</h3>
        <p>{"If you are in a rush — boarding a plane, starting the car — the first two lines alone are a complete, authentic dua for travel. They are the words of the Quran itself:"}</p>
        <ArabicBlock text={"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ"} />
        <TransliterationBlock text={"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun."} />
        <p>{"\"Glory be to Him who has subjected this to us, and we could never have subdued it ourselves. And to our Lord we shall surely return.\" (Surah Az-Zukhruf 43:13–14)"}</p>
        <p>{"Say the short version when you board, and the full version when you have a quiet minute. Both are from the Sunnah — the short one is the Quranic core, the full one is the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" own extension of it."}</p>
      </section>
      <section id="dua-for-travelling-word-by-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Travelling — Word by Word"}</h2>
        <p>{"Understanding the words is what turns recitation into a dua. Here is the full travel dua broken down phrase by phrase:"}</p>
        <ScrollTable label={"Dua for Travelling — Word by Word"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سُبْحَانَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الَّذِي"}</span></td>
              <td className={td}>{"Subhanalladhi"}</td>
              <td className={td}>{"Glory be to the One who"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سَخَّرَ"}</span></td>
              <td className={td}>{"sakhkhara"}</td>
              <td className={td}>{"subjected / put at our service"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَذَا"}</span></td>
              <td className={td}>{"lana hadha"}</td>
              <td className={td}>{"this (vehicle) for us"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَمَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"كُنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَهُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مُقْرِنِينَ"}</span></td>
              <td className={td}>{"wa ma kunna lahu muqrinin"}</td>
              <td className={td}>{"and we could never have subdued it"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَإِنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"إِلَى"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"رَبِّنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَمُنْقَلِبُونَ"}</span></td>
              <td className={td}>{"wa inna ila Rabbina lamunqalibun"}</td>
              <td className={td}>{"and to our Lord we shall surely return"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"إِنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"نَسْأَلُكَ"}</span></td>
              <td className={td}>{"Allahumma inna nas'aluka"}</td>
              <td className={td}>{"O Allah, we ask You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَفَرِنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَذَا"}</span></td>
              <td className={td}>{"fi safarina hadha"}</td>
              <td className={td}>{"in this journey of ours"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْبِرَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَالتَّقْوَى"}</span></td>
              <td className={td}>{"al-birra wat-taqwa"}</td>
              <td className={td}>{"for righteousness and God-consciousness"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَمِنَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْعَمَلِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"تَرْضَى"}</span></td>
              <td className={td}>{"wa minal-'amali ma tarda"}</td>
              <td className={td}>{"and for deeds that please You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"هَوِّنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"عَلَيْنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَفَرَنَا"}</span></td>
              <td className={td}>{"hawwin 'alayna safarana"}</td>
              <td className={td}>{"make our journey easy for us"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَاطْوِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"عَنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"بُعْدَهُ"}</span></td>
              <td className={td}>{"watwi 'anna bu'dah"}</td>
              <td className={td}>{"and fold up its distance for us"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَنْتَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الصَّاحِبُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"السَّفَرِ"}</span></td>
              <td className={td}>{"antas-sahibu fis-safar"}</td>
              <td className={td}>{"You are the Companion in travel"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْخَلِيفَةُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْأَهْلِ"}</span></td>
              <td className={td}>{"wal-khalifatu fil-ahl"}</td>
              <td className={td}>{"and the Guardian over the family"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَعُوذُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"بِكَ"}</span></td>
              <td className={td}>{"a'udhu bika"}</td>
              <td className={td}>{"I seek refuge in You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَعْثَاءِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"السَّفَرِ"}</span></td>
              <td className={td}>{"min wa'tha'is-safar"}</td>
              <td className={td}>{"from the hardship of travel"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَكَآبَةِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمَنْظَرِ"}</span></td>
              <td className={td}>{"wa ka'abatil-manzar"}</td>
              <td className={td}>{"and from distressing sights"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَسُوءِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمُنْقَلَبِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمَالِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَالْأَهْلِ"}</span></td>
              <td className={td}>{"wa su'il-munqalabi fil-mali wal-ahl"}</td>
              <td className={td}>{"and from an evil return concerning wealth and family"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"Three things in this breakdown are worth noticing. First, the dua does not start by asking for safety — it starts by asking for righteousness (al-birr) and God-consciousness (at-taqwa). Safety matters, but the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" put character first. Second, \"You are the Companion in travel and the Guardian over the family\" covers both directions of a traveller's worry at once: who is with me on the road, and who is looking after the people I left behind. Third, the last request — \"an evil return concerning wealth and family\" — is the fear every traveller carries quietly: coming home to bad news. The dua names it directly."}</p>
      </section>
      <section id="the-7-moments-of-the-journey-every-dua-for-travel-in-order" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The 7 Moments of the Journey: Every Dua for Travel in Order"}</h2>
        <p>{"The Sunnah does not give you one dua for travel. It gives you a dua for each moment of the journey. Learn them in order and they are easy to keep, because each one is attached to something you physically do."}</p>
        <h3 className="font-display text-2xl">{"1. Before leaving home — two rak'ahs"}</h3>
        <p>{"Before you leave, pray two light rak'ahs at home. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"When you leave your house, perform two rak'ahs and they will safeguard you against evil. When you return home, perform another two rak'ahs and they will safeguard you against evil.\" (Musnad al-Bazzar; also reported by al-Bayhaqi)"}</p>
        <p><strong>{"A note on grading:"}</strong>{" scholars differ on this narration. Ibn Hajar graded it hasan, and al-Albani called its chain good (jayyid) in al-Silsilah as-Sahihah (1323). It is a recommended practice, not an obligation — and it costs two minutes."}</p>
        <h3 className="font-display text-2xl">{"2. Leaving the house — the dua for leaving home"}</h3>
        <p>{"Step out of the door and say:"}</p>
        <ArabicBlock text={"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"} />
        <TransliterationBlock text={"Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah."} />
        <p>{"\"In the name of Allah, I place my trust in Allah, and there is no power and no strength except with Allah.\""}</p>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said that whoever says this when leaving his house, it is said to him: \"You have been sufficed and protected, and the devil will go far away from you.\" (Sunan Abi Dawud 5095; Jami at-Tirmidhi 3426 — sahih)"}</p>
        <h3 className="font-display text-2xl">{"3. Mounting the vehicle — the boarding dua"}</h3>
        <p>{"When you settle into your seat or mount your ride, there is a second, longer dua reported from Ali ibn Abi Talib (may Allah be pleased with him). It begins with the same Quranic verse as the main travel dua, then adds a confession and a request for forgiveness:"}</p>
        <ArabicBlock text={"بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ"} />
        <TransliterationBlock text={"Bismillah, alhamdulillah. Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Alhamdulillah, alhamdulillah, alhamdulillah. Allahu Akbar, Allahu Akbar, Allahu Akbar. Subhanaka Allahumma inni zalamtu nafsi faghfir li, fa innahu la yaghfirudh-dhunuba illa anta."} />
        <p>{"\"In the name of Allah. All praise is for Allah. Glory be to Him who has subjected this to us, and we could never have subdued it ourselves. And to our Lord we shall surely return. All praise is for Allah (x3). Allah is the Greatest (x3). Glory be to You, O Allah, I have wronged myself, so forgive me — for none forgives sins but You.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3446 (hasan sahih); Sunan Abi Dawud 2602. This is a separate dua from the main travel dua in Sahih Muslim 1342 — do not merge the two. The Muslim dua is the one to say on every journey; this one is an additional dua for mounting, and it is especially fitting when you first board."}</p>
        <h3 className="font-display text-2xl">{"4. The main dua for travel"}</h3>
        <p>{"Once you are settled and the journey has begun, recite the full dua for travelling from Sahih Muslim 1342 — the one given in full at the top of this page. This is the central dua of the journey, and the one most people mean when they search for \"dua for travel\"."}</p>
        <h3 className="font-display text-2xl">{"5. On the road — going up and going down"}</h3>
        <p>{"Jabir ibn Abdullah (may Allah be pleased with him) said: \"Whenever we ascended a height, we would say Allahu Akbar, and whenever we descended, we would say SubhanAllah.\" (Sahih al-Bukhari 2993)"}</p>
        <p>{"On a plane that is the climb after take-off and the descent before landing. On a mountain road it is every hill. It is a small, constant dhikr that keeps the journey connected to Allah, and it is the reason the travel dua itself begins with three takbirs."}</p>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" also advised travelling by night when possible: \"Keep to travelling by night, for the earth is folded up at night.\" (Sunan Abi Dawud 2569 — hasan) The nights are cooler, the roads are emptier, and the distance feels shorter — a practical Sunnah, not just a spiritual one."}</p>
        <h3 className="font-display text-2xl">{"6. Stopping overnight — the dua for a safe stop"}</h3>
        <p>{"If you stop for the night — a hotel, a rest house, a roadside stop — say, on arriving at the place:"}</p>
        <ArabicBlock text={"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"} />
        <TransliterationBlock text={"A'udhu bi kalimatillahit-tammati min sharri ma khalaq."} />
        <p>{"\"I seek refuge in the perfect words of Allah from the evil of what He has created.\""}</p>
        <p>{"Khawlah bint Hakim (may Allah be pleased with her) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Whoever stops at a place and says this, nothing will harm him until he leaves that place.\" (Sahih Muslim 2708) It is the same dua we give in our guide to "}<TextLink href="/duas/dua-for-sleeping">{"Dua for Sleeping"}</TextLink>{" for the night — and it belongs here too, because a traveller's night is spent in a strange place."}</p>
        <h3 className="font-display text-2xl">{"7. Entering a town or city — the dua on arrival"}</h3>
        <p>{"When you enter a town or city, say:"}</p>
        <ArabicBlock text={"اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الْأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، وَرَبَّ الشَّيَاطِينِ وَمَا أَضْلَلْنَ، وَرَبَّ الرِّيَاحِ وَمَا ذَرَيْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ وَخَيْرَ أَهْلِهَا وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ أَهْلِهَا وَشَرِّ مَا فِيهَا"} />
        <TransliterationBlock text={"Allahumma Rabbas-samawatis-sab'i wa ma azlalna, wa Rabbal-aradinas-sab'i wa ma aqalalna, wa Rabbas-shayatini wa ma adlalna, wa Rabbar-riyahi wa ma dharayna, as'aluka khayra hadhihil-qaryati wa khayra ahliha wa khayra ma fiha, wa a'udhu bika min sharriha wa sharri ahliha wa sharri ma fiha."} />
        <p>{"\"O Allah, Lord of the seven heavens and all that they shade, Lord of the seven earths and all that they carry, Lord of the devils and all whom they misguide, Lord of the winds and all that they scatter — I ask You for the good of this town, the good of its people, and the good of what is in it, and I seek refuge in You from its evil, the evil of its people, and the evil of what is in it.\""}</p>
        <p><strong>{"Source:"}</strong>{" Reported by an-Nasa'i and al-Hakim; al-Hakim graded it sahih. (Hisnul Muslim 85) Say it when the plane lands, when the car enters a new city, or when you arrive in a place you have never been."}</p>
        <h3 className="font-display text-2xl">{"Returning home — the return dua"}</h3>
        <p>{"On the way back, say the same travel dua again, and add these words at the end:"}</p>
        <ArabicBlock text={"آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ"} />
        <TransliterationBlock text={"Ayibuna, ta'ibuna, 'abiduna, li-Rabbina hamidun."} />
        <p>{"\"We return, repentant, worshipping, and praising our Lord.\""}</p>
        <p>{"(Sahih Muslim 1342 — the same hadith; the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" added these words on the return journey.)"}</p>
        <p>{"And when you reach home, follow the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" own habit: Ka'b ibn Malik reported that whenever the Messenger of Allah "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" returned from a journey, he would go straight to the mosque and pray two rak'ahs. (Sahih al-Bukhari 3088; Sahih Muslim 716) If the mosque is not on your way, the two rak'ahs at home carry the same meaning — the journey ends the way it began, with prayer."}</p>
      </section>
      <section id="dua-for-travelling-by-plane" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Travelling by Plane"}</h2>
        <p>{"There is no separate \"plane dua\" in the Sunnah — and that is the honest answer to the most searched question in this topic. \"Dua for traveling by plane\" (480 searches a month), \"dua for traveling on a plane\" (480), \"dua for airplane travel\" (210), \"dua for flight\" (90): all of them are answered by the same safar dua."}</p>
        <p>{"The evidence is in the verse the dua quotes. Surah Az-Zukhruf 43:12–13 speaks of ships and riding animals in the same passage: \"And He created for you ships and animals on which you ride... that you may settle yourselves upon their backs and then remember the favour of your Lord.\" The Quran itself puts sea travel and land travel under one verse, and the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" dua built on that verse covers every vehicle that carries you — camel, car, train, ship or plane."}</p>
        <p>{"So on a flight, do this:"}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"At the gate, before boarding:"}</strong>{" the leaving-home dua is already said; if you have a minute, say the full travel dua."}</li>
          <li><strong>{"When you sit down and fasten your seatbelt:"}</strong>{" say \"Allahu Akbar\" three times, then the short Quranic dua (Subhanalladhi sakhkhara lana hadha...). That is the moment the Sunnah marks — "}<em>{"when you have settled upon it"}</em>{"."}</li>
          <li><strong>{"During the climb:"}</strong>{" \"Allahu Akbar\" — the ascent dhikr from Bukhari 2993."}</li>
          <li><strong>{"During the descent:"}</strong>{" \"SubhanAllah\" — the descent dhikr from the same hadith."}</li>
          <li><strong>{"On landing:"}</strong>{" the town dua (entering a new city), if you have landed somewhere new."}</li>
        </ol>
        <p>{"If you are a nervous flyer, add Ayat al-Kursi — the verse of protection (see below) — and the overnight-stop dua's words work for any place you arrive at, not only overnight stops."}</p>
      </section>
      <section id="dua-for-travelling-by-car" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Travelling by Car"}</h2>
        <p>{"The same dua covers car travel, and the car is actually the closest modern match to the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" own journeys: you mount, you settle, you set off. \"Dua for traveling by car\" (210), \"dua for travelling in car\" (210), \"dua for car journey\" (210) and \"dua for journey by car\" (210) are all the same request."}</p>
        <p>{"On a car journey, do this:"}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Before you start the engine:"}</strong>{" the two rak'ahs at home, then the leaving-home dua at the door."}</li>
          <li><strong>{"When you sit in the driver's seat:"}</strong>{" the mounting dua from Ali (may Allah be pleased with him) — Tirmidhi 3446 — fits a car perfectly, because you are literally mounting a ride. Say \"Bismillah\" as you turn the key."}</li>
          <li><strong>{"When you pull out:"}</strong>{" \"Allahu Akbar\" three times, then the full travel dua from Sahih Muslim 1342."}</li>
          <li><strong>{"On hills:"}</strong>{" \"Allahu Akbar\" going up, \"SubhanAllah\" coming down (Bukhari 2993)."}</li>
          <li><strong>{"If you feel fear on the road:"}</strong>{" the leaving-home dua again — \"You have been sufficed and protected\" — and Ayat al-Kursi."}</li>
        </ol>
        <p>{"One practical note the Sunnah also gives: do not travel alone at night on empty roads without need, and keep your family informed of your route. Dua is the spiritual seatbelt; the seatbelt itself, the car check and the phone call home are the physical ones. Islam asks for both."}</p>
      </section>
      <section id="dua-for-someone-travelling-dua-for-a-safe-journey-for-a-loved-one" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua for Someone Travelling — Dua for a Safe Journey for a Loved One"}</h2>
        <p>{"A whole cluster of searches — \"dua for someone travelling\", \"dua for safe travel for a loved one\", \"dua for someone going on a journey\", \"dua for a traveling person\" — asks what to say when someone "}<em>{"else"}</em>{" is travelling. The Sunnah has specific words for this moment, said by the person staying behind to the traveller:"}</p>
        <ArabicBlock text={"أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ"} />
        <TransliterationBlock text={"Astawdi'ullaha dinaka wa amanataka wa khawatima 'amalik."} />
        <p>{"\"I entrust your religion, your trustworthiness, and the final outcomes of your deeds to Allah.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3443 (hasan sahih); Sunan Abi Dawud 2600; Sunan Ibn Majah 2825."}</p>
        <p>{"And the traveller can be sent off with a second dua:"}</p>
        <ArabicBlock text={"زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُمَا كُنْتَ"} />
        <TransliterationBlock text={"Zawwadakallahu at-taqwa, wa ghafara dhanbaka, wa yassara lakal-khayra haythuma kunt."} />
        <p>{"\"May Allah provide you with God-consciousness, forgive your sins, and make goodness easy for you wherever you are.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3444 (hasan)."}</p>
        <p>{"Say the first one as you hug them goodbye at the door or the airport; the second one works as a message or a call before they board. \"I entrust your religion to Allah\" is a deeper goodbye than \"have a safe flight\" — it says: I am not only worried about your body arriving, I am worried about your faith returning intact. That is why the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught these words, and why they belong on this page when no competitor page carries them."}</p>
      </section>
      <section id="why-the-travellers-dua-is-answered" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Why the Traveller's Dua Is Answered"}</h2>
        <p>{"There is a second reason to learn the travel duas, beyond protection: while you are travelling, your own duas are answered. Abu Hurayrah (may Allah be pleased with him) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — Tirmidhi said it is hasan; al-Albani graded it hasan in as-Sahihah 596)"}</p>
        <p>{"A traveller is cut off from home, routine and comfort — and that state of need is exactly what makes dua powerful. So do not only recite the fixed duas of the journey. Use the journey itself: on the plane, in the car, at the rest stop, ask Allah for the things you have been putting off — your family, your work, your sins, your future. The road is one of the few places in a busy life where you have long, empty hours and nothing to do but turn to Allah. The Sunnah is telling you that those hours are not wasted time; they are accepted-dua time."}</p>
      </section>
      <section id="the-travellers-prayer-qasr-a-short-practical-box" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Traveller's Prayer (Qasr) — a Short Practical Box"}</h2>
        <p>{"Prayer does not stop on a journey — it shortens. Allah says: \"And when you travel in the land, there is no blame upon you for shortening the prayer.\" (Quran 4:101) The four-rak'ah prayers — Zuhr, Asr and Isha — become two rak'ahs while travelling, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed two rak'ahs on every journey until he returned. (Sunan Abi Dawud 1198 — sahih)"}</p>
        <p>{"In short: shorten Zuhr, Asr and Isha to two rak'ahs each; Fajr and Maghrib stay as they are. When the journey is long or pressing, Zuhr and Asr can be combined, and Maghrib and Isha can be combined — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" did this on journeys. (Sahih Muslim 705) For the full detail, see our guide to "}<TextLink href="/duas/dua-after-salah">{"Dua After Salah"}</TextLink>{" and the prayer section of our "}<TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>{" guide — the point here is simple: the journey has its own prayer rules, and knowing them is part of travelling well."}</p>
      </section>
      <section id="protection-while-travelling-ayat-al-kursi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Protection While Travelling: Ayat al-Kursi"}</h2>
        <p>{"If you want one verse to carry with you on a journey, it is Ayat al-Kursi (Surah al-Baqarah 2:255). Abu Hurayrah (may Allah be pleased with him) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Whoever recites Ayat al-Kursi when he goes to bed, a guardian from Allah remains over him and no devil comes near him until morning.\" (Sahih al-Bukhari 2311) The scholars extend the same protection to the traveller who recites it before setting out and at every stop."}</p>
        <p>{"Recite it once before you leave, once when you board, and once when you stop for the night. The full Arabic, transliteration, translation and word-by-word breakdown are in our pillar guide to "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{" — and the "}<TextLink href="/adhkar/morning-adhkar">{"Morning and Evening Adhkar"}</TextLink>{" are the daily protection routine that frames any journey. A traveller who starts the day with the morning adhkar and ends it with the evening adhkar has already built the protection the travel duas complete."}</p>
      </section>
      <section id="common-mistakes-when-saying-the-dua-for-travel" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes When Saying the Dua for Travel"}</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>{"Saying it before you board, then forgetting it."}</strong>{" The Sunnah ties the dua to settling into your seat — \"when you have settled upon them\" (Quran 43:13). Say it in the seat, not at the packing stage."}</li>
          <li><strong>{"Merging two duas into one."}</strong>{" The main travel dua (Sahih Muslim 1342) and the mounting dua (Tirmidhi 3446) are two separate narrations. Many travel-dua images online stitch them together. Keep them separate — say one or the other, or both in order, but know which is which."}</li>
          <li><strong>{"Searching for a \"plane dua\" as if the plane needs its own words."}</strong>{" It does not. The same safar dua covers every vehicle. What changes is the moment you say it, not the words."}</li>
          <li><strong>{"Reciting without understanding."}</strong>{" The dua asks for righteousness before safety. If you do not know what \"al-birr wat-taqwa\" means, use the word-by-word table above for one journey — after that, the words will mean something every time you say them."}</li>
          <li><strong>{"Forgetting the return dua."}</strong>{" The journey has two halves. \"Ayibuna, ta'ibuna, 'abiduna, li-Rabbina hamidun\" — we return, repentant, worshipping, praising our Lord — is part of the same hadith as the outward dua. Say it on the way home."}</li>
          <li><strong>{"Treating dua as a replacement for precautions."}</strong>{" Check the car, wear the seatbelt, confirm the flight, tell your family your route — then make dua. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" tied his camel and trusted Allah; he did not do one without the other."}</li>
        </ol>
      </section>
      <section id="authenticity-and-grading-what-is-certain-what-is-disputed" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity and Grading — What Is Certain, What Is Disputed"}</h2>
        <p>{"This page keeps the gradings honest, because a dua page that hides its weak points is not trustworthy:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Sahih (authentic), no dispute:"}</strong>{" the main travel dua (Sahih Muslim 1342); the leaving-home dua (Abu Dawud 5095, Tirmidhi 3426 — sahih); the overnight-stop dua (Sahih Muslim 2708); the return dua (Sahih Muslim 1342); the ascent/descent dhikr (Sahih al-Bukhari 2993); Ayat al-Kursi's protection (Sahih al-Bukhari 2311); the traveller's prayer (Abu Dawud 1198 — sahih); the return-to-mosque habit (Bukhari 3088, Muslim 716)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" the mounting dua (Tirmidhi 3446 — hasan sahih); the dua said to a traveller (Tirmidhi 3443 — hasan sahih; Tirmidhi 3444 — hasan); the traveller's dua being answered (Tirmidhi 1905, Abu Dawud 1536 — hasan); travelling by night (Abu Dawud 2569 — hasan); the town dua (an-Nasa'i, al-Hakim — sahih per al-Hakim)."}</li>
          <li><strong>{"Differed upon:"}</strong>{" the two rak'ahs before leaving home (Musnad al-Bazzar). Ibn Hajar graded it hasan and al-Albani called its chain good (jayyid) in al-Silsilah as-Sahihah (1323); other scholars weakened it. We present it as a recommended practice with the difference noted, not as a certain Sunnah."}</li>
          <li><strong>{"Not from the Sunnah:"}</strong>{" there is no specific \"dua for plane travel\", \"dua for car travel\" or \"dua for flight\" as a separate text. Any page or image that presents one as a Prophetic dua is inventing it. The general safar dua is the answer for every vehicle."}</li>
          <li><strong>{"Merged texts:"}</strong>{" several popular travel-dua images combine the Muslim 1342 dua, the Tirmidhi 3446 mounting dua and the return dua into a single block without saying so. The words are all authentic — but they are three separate duas from three separate moments, and presenting them as one narration is inaccurate."}</li>
        </ul>
      </section>
      <section id="7-day-plan-memorise-the-dua-for-travelling" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"7-Day Plan: Memorise the Dua for Travelling"}</h2>
        <p>{"You do not need a month. The main dua is one paragraph, and a week of short repetition fixes it:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Day 1:"}</strong>{" Read the translation twice. Understand the four requests: righteousness, ease, companionship, protection."}</li>
          <li><strong>{"Day 2:"}</strong>{" Memorise the first line only — the Quranic verse (Subhanalladhi sakhkhara lana hadha...). Say it before every car ride today."}</li>
          <li><strong>{"Day 3:"}</strong>{" Add \"Allahumma inna nas'aluka fi safarina hadha al-birra wat-taqwa, wa minal-'amali ma tarda.\""}</li>
          <li><strong>{"Day 4:"}</strong>{" Add \"Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah. Allahumma antas-sahibu fis-safar, wal-khalifatu fil-ahl.\""}</li>
          <li><strong>{"Day 5:"}</strong>{" Add the final refuge — \"Allahumma inni a'udhu bika min wa'tha'is-safar, wa ka'abatil-manzar, wa su'il-munqalabi fil-mali wal-ahl.\" Now you have the whole dua."}</li>
          <li><strong>{"Day 6:"}</strong>{" Say the full dua from memory three times — once in the morning, once at noon, once at night. Add the leaving-home dua."}</li>
          <li><strong>{"Day 7:"}</strong>{" Say the full dua on a real journey, even a short one — to the shops, to work. The seat is the classroom. From now on, it is a habit, not a memorisation task."}</li>
        </ul>
        <p>{"Children learn it the same way: start with the short Quranic verse only, one line, before every car ride. Within a month they will say it without being asked."}</p>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the dua for travelling?"}</h3>
        <p>{"The dua for travelling is the supplication the Prophet Muhammad "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said every time he mounted his ride: \"Allahu Akbar\" three times, then \"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Allahumma inna nas'aluka fi safarina hadha al-birra wat-taqwa...\" — asking Allah for righteousness, ease, companionship and protection. The full text is at the top of this page, and it is recorded in Sahih Muslim 1342."}</p>
        <h3 className="font-display text-2xl">{"2. What is the dua for travelling in English?"}</h3>
        <p>{"In English it is: \"Glory be to Him who has subjected this to us, and we could never have subdued it ourselves. And to our Lord we shall surely return. O Allah, we ask You in this journey of ours for righteousness and God-consciousness, and for deeds that please You. O Allah, make this journey easy for us and fold up its distance for us. O Allah, You are the Companion on the journey and the Guardian over the family. O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return concerning wealth and family.\" Saying it in English is valid — Allah understands every language — but learning the Arabic carries the exact words of the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{"."}</p>
        <h3 className="font-display text-2xl">{"3. Is there a different dua for travelling by plane?"}</h3>
        <p>{"No. There is no separate \"plane dua\" in the Sunnah. The same safar dua covers plane, car, train and ship, because the verse it quotes (Quran 43:12–13) mentions ships and riding animals in one passage. On a flight, say \"Allahu Akbar\" three times when you sit down, then the dua; say \"Allahu Akbar\" on the climb and \"SubhanAllah\" on the descent (Sahih al-Bukhari 2993)."}</p>
        <h3 className="font-display text-2xl">{"4. What is the dua for travelling by car?"}</h3>
        <p>{"The same dua for travel (Sahih Muslim 1342), said when you sit in the driver's seat before starting the engine. The mounting dua from Ali (may Allah be pleased with him) — \"Bismillah, alhamdulillah, Subhanalladhi sakhkhara lana hadha...\" (Jami at-Tirmidhi 3446) — fits a car especially well, since you are literally mounting a ride. Say \"Bismillah\" as you turn the key."}</p>
        <h3 className="font-display text-2xl">{"5. What should I say before starting a journey?"}</h3>
        <p>{"Four things, in order: pray two light rak'ahs at home; say the leaving-home dua at the door (\"Bismillahi, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah\" — Abu Dawud 5095); say \"Allahu Akbar\" three times when you settle into your seat; then recite the full travel dua (Sahih Muslim 1342). That is the complete Sunnah sequence for starting a journey."}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for a safe journey?"}</h3>
        <p>{"The dua for a safe journey is the main travel dua itself — it ends with \"O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return concerning wealth and family.\" Add the leaving-home dua for protection at the door, and Ayat al-Kursi (Surah al-Baqarah 2:255) before you leave — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said a guardian from Allah remains over the one who recites it (Sahih al-Bukhari 2311)."}</p>
        <h3 className="font-display text-2xl">{"7. What dua should I say for someone travelling?"}</h3>
        <p>{"Say to the traveller: \"Astawdi'ullaha dinaka wa amanataka wa khawatima 'amalik\" — \"I entrust your religion, your trustworthiness, and the final outcomes of your deeds to Allah.\" (Jami at-Tirmidhi 3443) You can also say: \"Zawwadakallahu at-taqwa, wa ghafara dhanbaka, wa yassara lakal-khayra haythuma kunt\" — \"May Allah provide you with God-consciousness, forgive your sins, and make goodness easy for you wherever you are.\" (Jami at-Tirmidhi 3444)"}</p>
        <h3 className="font-display text-2xl">{"8. What is the dua when returning from travel?"}</h3>
        <p>{"On the way back, say the same travel dua again and add: \"Ayibuna, ta'ibuna, 'abiduna, li-Rabbina hamidun\" — \"We return, repentant, worshipping, and praising our Lord.\" (Sahih Muslim 1342) When you reach home, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would go straight to the mosque and pray two rak'ahs (Sahih al-Bukhari 3088; Sahih Muslim 716)."}</p>
        <h3 className="font-display text-2xl">{"9. Can I say the travel dua in English only?"}</h3>
        <p>{"Yes. Allah hears dua in every language, and a sincere dua in English is better than Arabic words recited without understanding. But the Arabic is short — one paragraph — and the 7-day plan on this page memorises it in a week. Learn the Arabic for the blessing of the Prophet's "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" exact words, and keep the English meaning alongside it so you know what you are asking for."}</p>
        <h3 className="font-display text-2xl">{"10. Do I say the travel dua for short trips too?"}</h3>
        <p>{"Yes. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said it on every journey, and the scholars do not limit it to long travel. A trip to the next town, a drive to work, a short flight — the dua takes ten seconds, and the habit is what matters. The short Quranic version (Subhanalladhi sakhkhara lana hadha...) is enough for a short trip; save the full version for longer journeys."}</p>
        <h3 className="font-display text-2xl">{"11. What is the dua for travelling in Arabic?"}</h3>
        <p>{"The full Arabic is: \""}<span className="font-arabic" dir="rtl" lang="ar">{"سُبْحَانَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الَّذِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَخَّرَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَذَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَمَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"كُنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَهُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مُقْرِنِينَ،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَإِنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"إِلَى"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"رَبِّنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَمُنْقَلِبُونَ،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"إِنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"نَسْأَلُكَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَفَرِنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَذَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْبِرَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَالتَّقْوَى،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَمِنَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْعَمَلِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"تَرْضَى،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَوِّنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"عَلَيْنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"سَفَرَنَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"هَذَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَاطْوِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"عَنَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"بُعْدَهُ،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"أَنْتَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الصَّاحِبُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"السَّفَرِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَالْخَلِيفَةُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْأَهْلِ،"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهُمَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"إِنِّي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"أَعُوذُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"بِكَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَعْثَاءِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"السَّفَرِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَكَآبَةِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمَنْظَرِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَسُوءِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمُنْقَلَبِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"فِي"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْمَالِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"وَالْأَهْلِ"}</span>{"\" — with \"Allahu Akbar\" three times before it. The full text with transliteration and translation is at the top of this page."}</p>
        <h3 className="font-display text-2xl">{"12. Is the traveller's dua answered?"}</h3>
        <p>{"Yes. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Three supplications are answered, there is no doubt about them: the supplication of the oppressed, the supplication of the traveller, and the supplication of a parent for his child.\" (Jami at-Tirmidhi 1905; Sunan Abi Dawud 1536 — hasan) That is why the journey is not only a time for the fixed travel duas — it is a time to make your own duas, for your family, your work and your future, while the road is empty and your heart is turned to Allah."}</p>
        <h3 className="font-display text-2xl">{"13. What is safar ki dua?"}</h3>
        <p>{"\"Safar ki dua\" is the Urdu name for the same dua for travelling — safar means journey. It is the dua from Sahih Muslim 1342 given in full on this page: \"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin...\" There is no separate \"safar dua\" — safar ki dua, dua for travel, dua for travelling and dua for journey are all the same supplication in different words."}</p>
        <h3 className="font-display text-2xl">{"14. How do I pray while travelling?"}</h3>
        <p>{"Shorten the four-rak'ah prayers — Zuhr, Asr and Isha become two rak'ahs each; Fajr and Maghrib stay as they are. Allah says: \"When you travel in the land, there is no blame upon you for shortening the prayer.\" (Quran 4:101) On a long or pressing journey, Zuhr and Asr can be combined, and Maghrib and Isha can be combined, as the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" did (Sahih Muslim 705). Pray on the plane or in the car park if you cannot reach a mosque — the prayer does not wait for arrival."}</p>
        <h3 className="font-display text-2xl">{"15. What dua protects you while travelling?"}</h3>
        <p>{"Three layers protect a traveller: the leaving-home dua (\"Bismillahi, tawakkaltu 'alallah...\" — Abu Dawud 5095, \"you have been sufficed and protected\"), Ayat al-Kursi before setting out (Sahih al-Bukhari 2311), and the overnight-stop dua at every halt (\"A'udhu bi kalimatillahit-tammati min sharri ma khalaq\" — Sahih Muslim 2708, \"nothing will harm him until he leaves that place\"). Add the morning and evening adhkar as your daily routine — see our "}<TextLink href="/adhkar/morning-adhkar">{"Morning Adhkar"}</TextLink>{" and "}<TextLink href="/adhkar/evening-adhkar">{"Evening Adhkar"}</TextLink>{" guides — and the travel dua itself, which asks Allah directly for protection from the hardship of travel and an evil return."}</p>
        <p className="leading-[1.7]"><em>{"Next on TasbihHub: the duas for parents, for Ramadan, and for anxiety — and the full "}<TextLink href="/duas">{"daily duas hub"}</TextLink>{" where every pillar in this series lives."}</em></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
