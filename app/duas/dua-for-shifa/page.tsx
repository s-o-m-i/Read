import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Shifa: Healing, Health & Recovery";
const description = "Duas for shifa, healing and good health — Arabic, transliteration and translation, with every source checked and graded.";
const canonical = `${SITE_URL}/duas/dua-for-shifa`;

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
    "question": "1. What is the best dua for shifa?",
    "answer": "The best dua for shifa is the one the Prophet ﷺ said over his own family, wiping them with his right hand: \"Allahumma Rabban-nas, adhhibil-ba's, ishfi Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" — \"O Allah, Lord of mankind, remove the harm and heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.\" (Sahih al-Bukhari 5743; Sahih Muslim 2191)"
  },
  {
    "question": "2. What dua should I say for a sick person?",
    "answer": "When you visit a sick person, say \"La ba'sa, tahurun in sha' Allah\" — \"No harm, it is a purification, if Allah wills\" (Bukhari 5656) — and then say seven times: \"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak\" — \"I ask Allah the Mighty, Lord of the Mighty Throne, to cure you.\" (Tirmidhi 2083; Abu Dawud 3106) Rest your right hand on them as you say the shifa dua (Bukhari 5743)."
  },
  {
    "question": "3. What is the dua for pain?",
    "answer": "Place your hand on the part of your body that hurts, say \"Bismillah\" three times, then say seven times: \"A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir\" — \"I seek refuge in Allah and His power from the evil of what I feel and what I fear.\" (Sahih Muslim 2202) The Prophet ﷺ taught this to 'Uthman ibn Abi al-'As for a pain in his body."
  },
  {
    "question": "4. What are the ayat e shifa?",
    "answer": "The ayat e shifa are six verses of the Quran that speak of healing: 9:14, 10:57, 16:69, 17:82, 26:80 and 41:44. The verses are real Quran, and reading them for healing is good. But no hadith names these six as a set, and no hadith gives a number of times to read them — reading them together as \"ayat e shifa\" is a family custom, especially in South Asia, not a prescription from the Prophet ﷺ."
  },
  {
    "question": "5. Can I make dua for someone else's health?",
    "answer": "Yes. The Prophet ﷺ made dua for the sick himself, and the best duas for a sick person are the ones on this page — the shifa dua (Bukhari 5743), the seven-times bedside dua (Tirmidhi 2083), and \"La ba'sa, tahurun in sha' Allah\" (Bukhari 5656). Visiting them, sitting with them, and making dua for them is itself an act of worship (Muslim 2568)."
  },
  {
    "question": "6. What is the dua for my mother's health?",
    "answer": "For your mother — or your father, or your child — say the Prophet's shifa dua with her in mind: \"Allahumma Rabban-nas, adhhibil-ba's, ishfiha wa antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" (Bukhari 5743). Say \"ishfiha\" for a woman and \"ishfihi\" for a man. And say the Quranic dua for parents: \"Rabbir hamhuma kama rabbayani saghira\" (Quran 17:24). (See our dua for parents page for the full guide.)"
  },
  {
    "question": "7. What is the dua for good health?",
    "answer": "For good health, say every morning and evening, three times: \"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa anta\" — \"O Allah, grant me health in my body, in my hearing, in my sight.\" (Sunan Abi Dawud 5090) And: \"Allahumma inni as'aluka al-'afwa wal-'afiyah fid-dunya wal-akhirah\" (Abu Dawud 5074). The Prophet ﷺ told his uncle al-'Abbas: \"Ask Allah for 'afiyah in this world and the Hereafter.\" (Tirmidhi 3558)"
  },
  {
    "question": "8. What is the dua for recovery after surgery?",
    "answer": "There is no separate \"after surgery\" dua in the Sunnah. Use the same duas: the shifa dua (Bukhari 5743), the seven-times bedside dua (Tirmidhi 2083), Ayyub's dua (Quran 21:83) for the long recovery, and the pain dua (Muslim 2202) for the pain itself. And follow your doctor's instructions — \"seek treatment, O servants of Allah\" (Abu Dawud 3855)."
  },
  {
    "question": "9. Does dua replace medicine?",
    "answer": "No. The Prophet ﷺ said \"seek treatment, O servants of Allah\" (Abu Dawud 3855), and \"Allah has not sent down a disease except that He has also sent down its cure\" (Bukhari 5678). He used medicine himself. Dua and medicine are partners: see the doctor, take the medicine, follow the treatment — and make dua alongside it."
  },
  {
    "question": "10. What is the dua of Prophet Ayyub for illness?",
    "answer": "Ayyub's dua is: \"Anni massaniyad-durru wa anta arhamur-rahimin\" — \"Indeed, adversity has touched me, and You are the Most Merciful of the merciful.\" (Quran 21:83) He did not ask for a cure or complain — he stated the fact and named Allah by the name that fits the moment. It is the dua for the long illness, when you are tired of asking and just want to say the truth of it."
  },
  {
    "question": "11. How do I do ruqyah for myself?",
    "answer": "Recite Surah al-Ikhlas, Surah al-Falaq and Surah an-Nas, blow into your hands, and wipe over your body — the Prophet ﷺ did this when he was ill (Bukhari 5017). You can also recite Surah al-Fatiha over yourself (Bukhari 5736), and say the shifa dua (Bukhari 5743) with your right hand on the painful place. The best ruqyah is the one you do yourself."
  },
  {
    "question": "12. Is it okay to ask someone else to do ruqyah for me?",
    "answer": "Yes, it is permitted — the Companions did ruqyah for others, and Jibril did ruqyah for the Prophet ﷺ (Muslim 2186). But the hadith about the 70,000 who enter Paradise without reckoning includes \"those who do not seek ruqyah\" (Bukhari 6472; Muslim 220) — meaning those who do it themselves and trust in Allah rather than asking others. Be careful of anyone who sells ruqyah as a service, charges large sums, or claims to know the unseen."
  },
  {
    "question": "13. What should I say when someone is in the hospital?",
    "answer": "Say \"La ba'sa, tahurun in sha' Allah\" (Bukhari 5656), then the seven-times dua (Tirmidhi 2083), then the shifa dua with your right hand on them (Bukhari 5743). Keep the visit short and gentle — the Prophet ﷺ sat briefly, made dua, and left. Your presence is the visit; the dua is the gift."
  },
  {
    "question": "14. Does sickness remove sins?",
    "answer": "Yes. The Prophet ﷺ said: \"No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim — even if it were the prick he receives from a thorn — but that Allah expiates some of his sins for that.\" (Sahih al-Bukhari 5641; Sahih Muslim 2573) That is why the words to a sick person are \"la ba'sa, tahurun\" — \"no harm, it is a purification.\""
  },
  {
    "question": "15. What is the dua for protection from disease?",
    "answer": "The dua for protection from disease is: \"Allahumma inni a'udhu bika minal-barasi wal-jununi wal-judhami wa min sayyi'il-asqam\" — \"O Allah, I seek refuge in You from leprosy, madness, elephantiasis, and from evil diseases.\" (Sunan Abi Dawud 1554 — sahih per al-Albani) Say it in the morning and evening adhkar, and when disease is spreading."
  }
];

const toc = [
  {
    "id": "the-dua-for-shifa",
    "label": "The Dua for Shifa"
  },
  {
    "id": "the-dua-when-you-visit-someone-who-is-sick",
    "label": "The Dua When You Visit Someone Who Is Sick"
  },
  {
    "id": "the-dua-for-pain",
    "label": "The Dua for Pain"
  },
  {
    "id": "the-dua-of-prophet-ayyub",
    "label": "The Dua of Prophet Ayyub"
  },
  {
    "id": "the-dua-for-good-health-afiyah",
    "label": "The Dua for Good Health — 'Afiyah"
  },
  {
    "id": "the-dua-for-protection-from-disease",
    "label": "The Dua for Protection from Disease"
  },
  {
    "id": "ruqyah-with-the-quran",
    "label": "Ruqyah with the Quran"
  },
  {
    "id": "the-dua-for-your-parents-and-childrens-health",
    "label": "The Dua for Your Parents' and Children's Health"
  },
  {
    "id": "sickness-as-purification",
    "label": "Sickness as Purification"
  },
  {
    "id": "dua-and-medicine-seek-treatment",
    "label": "Dua and Medicine — Seek Treatment"
  },
  {
    "id": "when-to-make-dua-for-healing",
    "label": "When to Make Dua for Healing"
  },
  {
    "id": "all-the-duas-at-a-glance",
    "label": "All the Duas at a Glance"
  },
  {
    "id": "a-7-day-plan-for-healing",
    "label": "A 7-Day Plan for Healing"
  },
  {
    "id": "common-mistakes-about-shifa-duas",
    "label": "Common Mistakes About Shifa Duas"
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

export default function DuaForShifaPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Shifa" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Shifa: The Complete Guide to Duas for Healing, Health & Recovery"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The best dua for shifa is the one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said over his own family when they were ill, wiping them with his right hand: "}<strong>{"\"Allahumma Rabban-nas, adhhibil-ba's, ishfi Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\""}</strong>{" — \"O Allah, Lord of mankind, remove the harm and heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.\" (Sahih al-Bukhari 5743; Sahih Muslim 2191) This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, and the other duas for sickness, pain, recovery and good health — plus what to say when you visit someone who is ill, the ruqyah of the Quran, and an honest word about which healing practices are actually from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" and which are not."}</p>
        <p className="leading-[1.7]"><em>{"One thing to be clear about first: this page is spiritual guidance, not medical advice. See a doctor, take your medicine, and make dua alongside treatment. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Seek treatment, O servants of Allah.\" (Sunan Abi Dawud 3855) Dua and medicine are not rivals — they are partners."}</em></p>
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
      <section id="the-dua-for-shifa" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Shifa"}</h2>
        <ArabicBlock text={"اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا"} />
        <TransliterationBlock text={"Allahumma Rabban-nas, adhhibil-ba's, ishfihi wa antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama."} />
        <p>{"\"O Allah, Lord of mankind, remove the harm and heal him, for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 5743; Sahih Muslim 2191. 'Aishah (may Allah be pleased with her) reported that when one of his family was ill, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would pass his right hand over the place of the ailment and say this."}</p>
        <p>{"The dua comes in slightly different forms in the authentic narrations, all with the same meaning. When the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" visited a sick person (rather than his own family), he said it without \"Allahumma\" at the start and with \"ishfi\" (heal) instead of \"ishfihi\" (heal him): \"Adhhibil-ba's, Rabban-nas, washfi antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama.\" (Sahih al-Bukhari 5675; Sahih Muslim 2191) For a woman, say \"ishfiha\" (heal her). For yourself, say \"ishfini\" (heal me). The meaning does not change: there is no healing except Allah's healing, and the healing asked for is one that leaves no illness behind."}</p>
        <p>{"The practice matters as much as the words: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" passed his right hand over the sick person as he said it. If you are visiting someone who is ill, rest your right hand gently on them — on the shoulder, on the hand — and say the dua. It is the Sunnah of visiting the sick, and it is also the most human thing you can do at a bedside."}</p>
        <h3 className="font-display text-2xl">{"The Dua for Shifa — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Shifa"} minClass="min-w-[40rem]">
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
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"رَبَّ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"النَّاسِ"}</span></td>
        <td className={td}>{"Rabban-nas"}</td>
        <td className={td}>{"Lord of mankind"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَذْهِبِ"}</span></td>
        <td className={td}>{"adhhibil"}</td>
        <td className={td}>{"remove"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الْبَاسَ"}</span></td>
        <td className={td}>{"al-ba's"}</td>
        <td className={td}>{"the harm"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اشْفِهِ"}</span></td>
        <td className={td}>{"ishfihi"}</td>
        <td className={td}>{"heal him"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَأَنْتَ"}</span></td>
        <td className={td}>{"wa anta"}</td>
        <td className={td}>{"and You are"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الشَّافِي"}</span></td>
        <td className={td}>{"ash-Shafi"}</td>
        <td className={td}>{"the Healer"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"شِفَاءَ"}</span></td>
        <td className={td}>{"la shifa'a"}</td>
        <td className={td}>{"there is no healing"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِلَّا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"شِفَاؤُكَ"}</span></td>
        <td className={td}>{"illa shifa'uk"}</td>
        <td className={td}>{"except Your healing"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"شِفَاءً"}</span></td>
        <td className={td}>{"shifa'an"}</td>
        <td className={td}>{"a healing"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"يُغَادِرُ"}</span></td>
        <td className={td}>{"la yughadiru"}</td>
        <td className={td}>{"that leaves behind"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سَقَمًا"}</span></td>
        <td className={td}>{"saqama"}</td>
        <td className={td}>{"no illness"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-when-you-visit-someone-who-is-sick" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua When You Visit Someone Who Is Sick"}</h2>
        <p>{"When you visit a sick person whose time has not come, say this seven times:"}</p>
        <ArabicBlock text={"أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ"} />
        <TransliterationBlock text={"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak."} />
        <p>{"\"I ask Allah the Mighty, Lord of the Mighty Throne, to cure you.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 2083; Sunan Abi Dawud 3106 — sahih per al-Albani. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Whoever visits a sick person whose time of death has not come and says this seven times, Allah will cure him of that illness.\""}</p>
        <p>{"And the first words the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said to every patient he visited:"}</p>
        <ArabicBlock text={"لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ"} />
        <TransliterationBlock text={"La ba'sa, tahurun in sha' Allah."} />
        <p>{"\"No harm; it is a purification, if Allah wills.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 5656 (also 5662, 3616)."}</p>
        <p>{"Two things about these words. First, they carry "}<em>{"in sha' Allah"}</em>{" — \"if Allah wills\" — so they are said as a hope, not a guarantee. Second, the story behind them is honest: when the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said them to a sick bedouin, the man answered back, \"You say purification? No, it is but a fever that is boiling and will lead me to my grave.\" And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" replied, \"Then, yes, it is so.\" (Bukhari 5656) Words matter — and so does the sick person's own attitude. Say \"la ba'sa, tahurun in sha' Allah\" gently, as comfort, not as an argument."}</p>
        <p>{"Visiting the sick is itself an act of worship. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said the one who visits a sick person is like one who is in the fruit garden of Paradise, so long as he does not return. (Sahih Muslim 2568) And Allah will say on the Day of Resurrection: \"O son of Adam, I fell ill and you did not visit Me.\" The man will say, \"My Lord, how could I visit You when You are the Lord of the worlds?\" And Allah will say, \"Did you not know that My servant so-and-so fell ill and you did not visit him? Did you not know that had you visited him, you would have found Me with him?\" (Sahih Muslim 2568) Go. Sit. Say the dua. Stay a little while."}</p>
      </section>
      <section id="the-dua-for-pain" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Pain"}</h2>
        <p>{"When the pain is in your own body, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught 'Uthman ibn Abi al-'As a practice for it. Place your hand on the part of your body that hurts, say \"Bismillah\" three times, then say seven times:"}</p>
        <ArabicBlock text={"أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ"} />
        <TransliterationBlock text={"A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir."} />
        <p>{"\"I seek refuge in Allah and His power from the evil of what I feel and what I fear.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih Muslim 2202."}</p>
        <p>{"'Uthman had a pain in his body since he became Muslim, and he complained about it to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". The answer was not a long dua — it was a hand, three Bismillahs, and seven repetitions of one short sentence. Do it exactly as taught: hand on the spot, \"Bismillah\" three times, then the sentence seven times. It is the most practical dua on this page, and the one you will use most often."}</p>
      </section>
      <section id="the-dua-of-prophet-ayyub" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua of Prophet Ayyub"}</h2>
        <p>{"Ayyub (peace be upon him) endured years of illness with patience, and his dua is the one every patient knows by heart:"}</p>
        <ArabicBlock text={"وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ"} />
        <TransliterationBlock text={"Anni massaniyad-durru wa anta arhamur-rahimin."} />
        <p>{"\"Indeed, adversity has touched me, and You are the Most Merciful of the merciful.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 21:83."}</p>
        <p>{"Ayyub did not ask for a cure. He did not complain. He simply stated the fact — adversity has touched me — and named Allah by the name that fits the moment: the Most Merciful of the merciful. Allah answered him, removed his affliction, and restored his family. It is the dua for the long illness, the one that has gone on for months or years, when you are tired of asking and just want to say the truth of it. Say it often. It is short, and it is enough."}</p>
        <h3 className="font-display text-2xl">{"Ayyub's Dua — Word by Word"}</h3>
        <ScrollTable label={"The Dua of Prophet Ayyub"} minClass="min-w-[40rem]">
        <thead>
        <tr>
        <th scope="col" className={th}>{"Arabic"}</th>
        <th scope="col" className={th}>{"Transliteration"}</th>
        <th scope="col" className={th}>{"Meaning"}</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَنِّي"}</span></td>
        <td className={td}>{"anni"}</td>
        <td className={td}>{"indeed, I"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مَسَّنِيَ"}</span></td>
        <td className={td}>{"massaniya"}</td>
        <td className={td}>{"has touched me"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الضُّرُّ"}</span></td>
        <td className={td}>{"ad-durru"}</td>
        <td className={td}>{"adversity"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَأَنْتَ"}</span></td>
        <td className={td}>{"wa anta"}</td>
        <td className={td}>{"and You are"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَرْحَمُ"}</span></td>
        <td className={td}>{"arhamu"}</td>
        <td className={td}>{"the Most Merciful"}</td>
        </tr>
        <tr>
        <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"الرَّاحِمِينَ"}</span></td>
        <td className={td}>{"ar-rahimin"}</td>
        <td className={td}>{"of the merciful"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-good-health-afiyah" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Good Health — 'Afiyah"}</h2>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said to his uncle al-'Abbas: \"Ask Allah for 'afiyah in this world and the Hereafter.\" (Jami at-Tirmidhi 3558 — sahih per al-Albani) 'Afiyah is well-being — health of body, safety from trials, and pardon. It is the thing to ask for before you are sick, not only after."}</p>
        <p>{"Every morning and evening, three times:"}</p>
        <ArabicBlock text={"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ"} />
        <TransliterationBlock text={"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa anta."} />
        <p>{"\"O Allah, grant me health in my body. O Allah, grant me health in my hearing. O Allah, grant me health in my sight. There is no god but You.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 5090 — hasan per al-Albani. (See our "}<TextLink href="/adhkar/morning-adhkar">{"morning adhkar"}</TextLink>{" and "}<TextLink href="/adhkar/evening-adhkar">{"evening adhkar"}</TextLink>{" pages for the full routine.)"}</p>
        <p>{"And the comprehensive 'afiyah dua, morning and evening:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ"} />
        <TransliterationBlock text={"Allahumma inni as'aluka al-'afwa wal-'afiyah fid-dunya wal-akhirah."} />
        <p>{"\"O Allah, I ask You for pardon and well-being in this world and the Hereafter.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 5074; Sunan Ibn Majah 3871 — sahih per al-Albani."}</p>
      </section>
      <section id="the-dua-for-protection-from-disease" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Protection from Disease"}</h2>
        <p>{"For protection from serious illness, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَمِنْ سَيِّئِ الْأَسْقَامِ"} />
        <TransliterationBlock text={"Allahumma inni a'udhu bika minal-barasi wal-jununi wal-judhami wa min sayyi'il-asqam."} />
        <p>{"\"O Allah, I seek refuge in You from leprosy, madness, elephantiasis, and from evil diseases.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Abi Dawud 1554 — sahih per al-Albani."}</p>
        <p>{"Say it in the morning and evening adhkar, and say it when disease is spreading — in an epidemic, in a hospital, when someone near you is ill. It is a dua of refuge, not of fear: you are asking the One who sends the disease to keep it from you."}</p>
      </section>
      <section id="ruqyah-with-the-quran" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Ruqyah with the Quran"}</h2>
        <p>{"Ruqyah is reciting the Quran (and the duas above) over the sick person, or over yourself, seeking healing from Allah. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" did it himself, and he taught it to his family."}</p>
        <p><strong>{"The three Quls."}</strong>{" When the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" was ill, he would recite Surah al-Ikhlas, Surah al-Falaq and Surah an-Nas, blow into his hands, and wipe over his body. (Sahih al-Bukhari 5017) 'Aishah said that when anyone from his family was ill, he would blow over them with these three surahs. Say them three times in the morning and evening, three times before sleeping, once after every prayer, and when you are sick."}</p>
        <p><strong>{"Surah al-Fatiha."}</strong>{" A Companion recited al-Fatiha over a tribal chief who had been stung by a scorpion, and the chief recovered. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" approved and said, \"How did you know that it is a ruqyah?\" (Sahih al-Bukhari 5736) The Fatiha is a proven ruqyah. One note: no number is given in the hadith. Some scholars advise reciting it seven times and blowing on the patient — that is a scholar's advice, not the Prophet's instruction. Recite it with sincerity; the number is not the point."}</p>
        <p><strong>{"Jibril's ruqyah."}</strong>{" When the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" was ill, Jibril came and said:"}</p>
        <ArabicBlock text={"بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ، أَوْ عَيْنٍ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ"} />
        <TransliterationBlock text={"Bismillahi arqika, min kulli shay'in yu'dhik, min sharri kulli nafsin aw 'aynin hasid, Allahu yashfik, Bismillahi arqik."} />
        <p>{"\"In the name of Allah, I perform ruqyah for you, from everything that harms you, from the evil of every soul or envious eye. May Allah cure you; in the name of Allah, I perform ruqyah for you.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih Muslim 2186."}</p>
        <p><strong>{"The dust of the earth."}</strong>{" 'Aishah reported that when a person complained of an ailment or a sore, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would touch the ground with his forefinger, then raise it, and say:"}</p>
        <ArabicBlock text={"بِسْمِ اللَّهِ، تُرْبَةُ أَرْضِنَا، بِرِيقَةِ بَعْضِنَا، يُشْفَى بِهِ سَقِيمُنَا، بِإِذْنِ رَبِّنَا"} />
        <TransliterationBlock text={"Bismillah, turbatu ardina, bi-riqati ba'dina, yushfa bihi saqimuna, bi-idhni Rabbina."} />
        <p>{"\"In the name of Allah, the dust of our land, mixed with the saliva of one of us, cures our sick, by the permission of our Lord.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 5745; Sahih Muslim 2194."}</p>
        <h3 className="font-display text-2xl">{"Ayat e Shifa — An Honest Word"}</h3>
        <p>{"Six verses of the Quran speak of shifa, healing, and many Muslim families — especially in South Asia — read them together as \"ayat e shifa\":"}</p>
        <ul className="list-disc space-y-2 pl-5">
        <li>{"\"And He will heal the breasts of a believing people.\" (Quran 9:14)"}</li>
        <li>{"\"And a healing for what is in the breasts.\" (Quran 10:57)"}</li>
        <li>{"\"There emerges from their bellies a drink in which there is healing for people.\" (Quran 16:69 — about honey)"}</li>
        <li>{"\"And We send down of the Quran that which is a healing and a mercy for the believers.\" (Quran 17:82)"}</li>
        <li>{"\"And when I am ill, it is He who cures me.\" (Quran 26:80)"}</li>
        <li>{"\"Say: For those who believe, it is guidance and a cure.\" (Quran 41:44)"}</li>
        </ul>
        <p>{"The verses are real Quran, and reading them for healing is good. But here is the honest part: "}<strong>{"no hadith names these six as a set, and no hadith gives a number of times to read them."}</strong>{" Reading them together as \"ayat e shifa\" is a custom of many families, not a prescription from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". Read them — they are the Quran, and the Quran is a healing (17:82) — but do not treat the set, or a count like \"read them 7 times\", as something the Sunnah prescribed. It did not."}</p>
      </section>
      <section id="the-dua-for-your-parents-and-childrens-health" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Your Parents' and Children's Health"}</h2>
        <p>{"For your mother, your father, your child — the same duas, with the name changed. The Prophet's shifa dua takes the person's name: \"ishfihi\" for him, \"ishfiha\" for her. And the seven-times dua — \"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak\" — is said at the bedside of the person you are visiting."}</p>
        <p>{"For parents specifically, the Quran gives you the dua that covers everything, including their health:"}</p>
        <ArabicBlock text={"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"} />
        <TransliterationBlock text={"Rabbir hamhuma kama rabbayani saghira."} />
        <p>{"\"My Lord, have mercy upon them as they brought me up when I was small.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 17:24. (See our "}<TextLink href="/duas/dua-for-parents">{"dua for parents"}</TextLink>{" page for the full guide, including the duas for a parent's health and the seven-times healing dua.)"}</p>
        <p>{"And for a child who is ill, the Prophet's practice is the same: the three Quls, blown into the hands and wiped over the child's body (Bukhari 5017), and the shifa dua with your right hand on the child. Children do not need a different dua — they need the same duas, said by the people who love them."}</p>
      </section>
      <section id="sickness-as-purification" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Sickness as Purification"}</h2>
        <p>{"Illness is not only a problem to be solved. In Islam, it is also a purification. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim — even if it were the prick he receives from a thorn — but that Allah expiates some of his sins for that.\" (Sahih al-Bukhari 5641; Sahih Muslim 2573) That is why the words to a sick person are \"la ba'sa, tahurun\" — \"no harm, it is a purification.\""}</p>
        <p>{"And: \"The greatest reward comes with the greatest trial. And when Allah loves a people, He tests them.\" (Jami at-Tirmidhi 2396 — hasan per al-Albani) The illness that brings you back to Allah, that makes you pray when you had stopped praying, that makes you say Ayyub's dua in the dark — that illness has already given you something. The cure is asked for, and it should be asked for. But the illness itself is not meaningless."}</p>
      </section>
      <section id="dua-and-medicine-seek-treatment" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Dua and Medicine — Seek Treatment"}</h2>
        <p>{"\"Seek treatment, O servants of Allah, for Allah has not sent down a disease except that He has also sent down its cure — except for one disease: old age.\" (Sunan Abi Dawud 3855 — sahih per al-Albani; Sahih al-Bukhari 5678)"}</p>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used medicine. He cupped. He used honey. He told the sick to seek treatment. Dua does not replace the doctor, and the doctor does not replace dua. The right order is: see the doctor, take the medicine, follow the treatment — and make dua alongside it, morning and evening, at the bedside and in sujood. Anyone who tells you to stop your medicine and rely on dua alone is giving you advice the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" never gave."}</p>
      </section>
      <section id="when-to-make-dua-for-healing" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When to Make Dua for Healing"}</h2>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"At the bedside."}</strong>{" The seven-times dua (Tirmidhi 2083) and the shifa dua (Bukhari 5743) belong here, with your right hand on the sick person."}</li>
        <li><strong>{"In the last third of the night (tahajjud)."}</strong>{" \"Who is calling upon Me, that I may answer him?\" (Sahih al-Bukhari 1145; Sahih Muslim 758)"}</li>
        <li><strong>{"In sujood."}</strong>{" \"The closest a servant is to his Lord is when he is prostrating, so make much dua in it.\" (Sahih Muslim 482)"}</li>
        <li><strong>{"Morning and evening."}</strong>{" The 'afiyah duas (Abu Dawud 5090, 5074) and the three Quls belong to the morning and evening adhkar."}</li>
        <li><strong>{"When the pain strikes."}</strong>{" The pain dua (Muslim 2202) is for the moment itself — hand on the spot, Bismillah three times, then the sentence seven times."}</li>
        </ul>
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
        <td className={td}>{"Allahumma Rabban-nas, adhhibil-ba's, ishfi..."}</td>
        <td className={td}>{"Over the sick, with your right hand on them"}</td>
        <td className={td}>{"Bukhari 5743; Muslim 2191"}</td>
        </tr>
        <tr>
        <td className={td}>{"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak"}</td>
        <td className={td}>{"Seven times, at the bedside"}</td>
        <td className={td}>{"Tirmidhi 2083; Abu Dawud 3106"}</td>
        </tr>
        <tr>
        <td className={td}>{"La ba'sa, tahurun in sha' Allah"}</td>
        <td className={td}>{"First words to a sick person"}</td>
        <td className={td}>{"Bukhari 5656"}</td>
        </tr>
        <tr>
        <td className={td}>{"Bismillah x3, then A'udhu billahi wa qudratihi x7"}</td>
        <td className={td}>{"For pain in your own body"}</td>
        <td className={td}>{"Muslim 2202"}</td>
        </tr>
        <tr>
        <td className={td}>{"Anni massaniyad-durru wa anta arhamur-rahimin"}</td>
        <td className={td}>{"Ayyub's dua — the long illness"}</td>
        <td className={td}>{"Quran 21:83"}</td>
        </tr>
        <tr>
        <td className={td}>{"Allahumma 'afini fi badani, fi sam'i, fi basari"}</td>
        <td className={td}>{"Morning and evening, x3"}</td>
        <td className={td}>{"Abu Dawud 5090"}</td>
        </tr>
        <tr>
        <td className={td}>{"Allahumma inni as'aluka al-'afwa wal-'afiyah"}</td>
        <td className={td}>{"Morning and evening"}</td>
        <td className={td}>{"Abu Dawud 5074; Ibn Majah 3871"}</td>
        </tr>
        <tr>
        <td className={td}>{"Allahumma inni a'udhu bika minal-barasi..."}</td>
        <td className={td}>{"Protection from disease, morning/evening"}</td>
        <td className={td}>{"Abu Dawud 1554"}</td>
        </tr>
        <tr>
        <td className={td}>{"The three Quls (Ikhlas, Falaq, Nas)"}</td>
        <td className={td}>{"Morning, evening, before sleep, when sick"}</td>
        <td className={td}>{"Bukhari 5017"}</td>
        </tr>
        <tr>
        <td className={td}>{"Bismillahi arqika, min kulli shay'in yu'dhik..."}</td>
        <td className={td}>{"Jibril's ruqyah, over the sick"}</td>
        <td className={td}>{"Muslim 2186"}</td>
        </tr>
        <tr>
        <td className={td}>{"Bismillah, turbatu ardina, bi-riqati ba'dina..."}</td>
        <td className={td}>{"For a sore or wound"}</td>
        <td className={td}>{"Bukhari 5745; Muslim 2194"}</td>
        </tr>
        <tr>
        <td className={td}>{"Surah al-Fatiha as ruqyah"}</td>
        <td className={td}>{"Over the sick"}</td>
        <td className={td}>{"Bukhari 5736"}</td>
        </tr>
        </tbody>
        </ScrollTable>
      </section>
      <section id="a-7-day-plan-for-healing" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"A 7-Day Plan for Healing"}</h2>
        <p>{"One dua a day, built slowly, so it stays. Do not try to memorise everything at once."}</p>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"Day 1 — The shifa dua."}</strong>{" Memorise \"Allahumma Rabban-nas, adhhibil-ba's, ishfi Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" (Bukhari 5743). Say it for yourself and for anyone you know who is ill."}</li>
        <li><strong>{"Day 2 — The bedside dua."}</strong>{" Memorise \"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak\" (Tirmidhi 2083). Say it seven times the next time you visit someone who is sick."}</li>
        <li><strong>{"Day 3 — The pain dua."}</strong>{" Practise the Muslim 2202 method: hand on the spot, \"Bismillah\" three times, then \"A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir\" seven times."}</li>
        <li><strong>{"Day 4 — Ayyub's dua."}</strong>{" Memorise \"Anni massaniyad-durru wa anta arhamur-rahimin\" (Quran 21:83). Say it when the illness feels long."}</li>
        <li><strong>{"Day 5 — The 'afiyah duas."}</strong>{" Add \"Allahumma 'afini fi badani, fi sam'i, fi basari\" (Abu Dawud 5090) to your morning and evening adhkar, three times each."}</li>
        <li><strong>{"Day 6 — Ruqyah."}</strong>{" Learn the three Quls by heart if you have not already, and read them over yourself before sleep, blowing into your hands and wiping over your body (Bukhari 5017)."}</li>
        <li><strong>{"Day 7 — The whole set."}</strong>{" Review the week's duas. Say \"La ba'sa, tahurun in sha' Allah\" to someone who is ill today — and mean the \"in sha' Allah\"."}</li>
        </ul>
      </section>
      <section id="common-mistakes-about-shifa-duas" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes About Shifa Duas"}</h2>
        <p><strong>{"1. Treating \"ayat e shifa\" as a prescribed set."}</strong>{" The six verses are real Quran, and reading them for healing is good. But no hadith names them as a set, and no hadith gives a number of times to read them. It is a family custom, especially in South Asia — not a prescription from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". Read them, but do not teach the set or the count as Sunnah."}</p>
        <p><strong>{"2. \"Treat your sick with charity\" as a promise."}</strong>{" The narration \"Treat your sick with charity\" is weak (recorded by al-Bayhaqi; graded da'if by al-Albani). Giving sadaqah on behalf of a sick person is a good deed, and charity is beloved to Allah — but the specific promise attached to that wording is not established. Give charity because it is good, not because a weak narration promised a cure for it."}</p>
        <p><strong>{"3. \"Recite al-Fatiha 7 times\" as a hadith."}</strong>{" The Fatiha ruqyah is authentic (Bukhari 5736) — a Companion recited it over a scorpion sting and the chief recovered, and the Prophet approved. But no number is given in the hadith. The \"seven times\" is a scholar's advice, not the Prophet's instruction. Recite it with sincerity; the number is not the point."}</p>
        <p><strong>{"4. Saying \"la ba'sa, tahurun\" as a guarantee."}</strong>{" The words carry \"in sha' Allah\" — \"if Allah wills\" — and they are said as a hope, not a promise. The bedouin who heard them argued back, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" let his words stand (Bukhari 5656). Do not use them to argue with a sick person about their illness."}</p>
        <p><strong>{"5. Seeking ruqyah from strangers for money."}</strong>{" Ruqyah for payment is permitted — the Companions accepted a flock of sheep for the Fatiha ruqyah, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" approved and took a share (Bukhari 5736). But the best ruqyah is the one you do yourself, or that a family member does for you. And the hadith about the 70,000 who enter Paradise without reckoning includes \"those who do not seek ruqyah\" (Sahih al-Bukhari 6472; Sahih Muslim 220) — meaning those who do not ask others to do it for them, but do it themselves and trust in Allah. Be careful of anyone who sells ruqyah as a service, charges large sums, or claims to know what is wrong with you through the unseen."}</p>
        <p><strong>{"6. Dua instead of medicine."}</strong>{" \"Seek treatment, O servants of Allah.\" (Abu Dawud 3855) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used medicine, and he told the sick to seek treatment. Stopping your medicine to rely on dua alone is not tawakkul — it is the opposite of what he taught."}</p>
        <p><strong>{"7. Blaming the sick person."}</strong>{" \"You must have done something wrong\" is not in the Sunnah. Illness expiates sins (Bukhari 5641), and the greatest reward comes with the greatest trial (Tirmidhi 2396). Ayyub was the most patient of men and he was ill for years. Do not add guilt to a sick person's pain."}</p>
      </section>
      <section id="authenticity-grading-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity & Grading — What Is Sound and What Is Not"}</h2>
        <ul className="list-disc space-y-2 pl-5">
        <li><strong>{"Quran (certain):"}</strong>{" Ayyub's dua (21:83); \"when I am ill, it is He who cures me\" (26:80); \"We send down of the Quran that which is a healing and a mercy for the believers\" (17:82); the six ayat e shifa verses (9:14, 10:57, 16:69, 17:82, 26:80, 41:44); \"My Lord, have mercy upon them as they brought me up when I was small\" (17:24); \"Allah is sufficient for me\" (9:129)."}</li>
        <li><strong>{"Sahih (authentic):"}</strong>{" the shifa dua (Bukhari 5743, 5675, 5750; Muslim 2191); the seven-times bedside dua (Tirmidhi 2083; Abu Dawud 3106 — sahih per al-Albani); the pain dua (Muslim 2202); La ba'sa tahurun (Bukhari 5656, 5662, 3616); the three Quls ruqyah (Bukhari 5017); the Fatiha ruqyah (Bukhari 5736); Jibril's ruqyah (Muslim 2186); the soil ruqyah (Bukhari 5745; Muslim 2194); the 'afwa wal-'afiyah dua (Abu Dawud 5074; Ibn Majah 3871 — sahih per al-Albani); the al-'Abbas 'afiyah hadith (Tirmidhi 3558 — sahih per al-Albani); the protection-from-disease dua (Abu Dawud 1554 — sahih per al-Albani); \"seek treatment\" (Abu Dawud 3855 — sahih per al-Albani); \"Allah has not sent down a disease except that He has also sent down its cure\" (Bukhari 5678); sickness expiates sins (Bukhari 5641; Muslim 2573); the tahajjud hadith (Bukhari 1145; Muslim 758); dua in sujood (Muslim 482); the 70,000 (Bukhari 6472; Muslim 220)."}</li>
        <li><strong>{"Hasan (good):"}</strong>{" the 'afini fi badani dua (Abu Dawud 5090 — hasan per al-Albani); \"the greatest reward comes with the greatest trial\" (Tirmidhi 2396 — hasan per al-Albani); the visiting-the-sick reward (Muslim 2568)."}</li>
        <li><strong>{"Da'if (weak):"}</strong>{" \"Treat your sick with charity\" (recorded by al-Bayhaqi; da'if per al-Albani)."}</li>
        <li><strong>{"No source:"}</strong>{" the six ayat e shifa as a named set with a fixed number of readings; \"recite al-Fatiha 7 times\" as a Prophetic instruction; any \"shifa taweez\" or amulet for healing."}</li>
        <li><strong>{"Misapplied:"}</strong>{" \"Allahumma inni as'aluka min fadlik\" is the leaving-the-mosque dua, not a healing dua (see the Rizq page); the 'afini fi badani dua is a morning/evening adhkar dua, not a cure for a specific illness."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the best dua for shifa?"}</h3>
        <p>{"The best dua for shifa is the one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said over his own family, wiping them with his right hand: \"Allahumma Rabban-nas, adhhibil-ba's, ishfi Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" — \"O Allah, Lord of mankind, remove the harm and heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.\" (Sahih al-Bukhari 5743; Sahih Muslim 2191)"}</p>
        <h3 className="font-display text-2xl">{"2. What dua should I say for a sick person?"}</h3>
        <p>{"When you visit a sick person, say \"La ba'sa, tahurun in sha' Allah\" — \"No harm, it is a purification, if Allah wills\" (Bukhari 5656) — and then say seven times: \"As'alullahal-'Azim, Rabbal-'Arshil-'Azim, an yashfiyak\" — \"I ask Allah the Mighty, Lord of the Mighty Throne, to cure you.\" (Tirmidhi 2083; Abu Dawud 3106) Rest your right hand on them as you say the shifa dua (Bukhari 5743)."}</p>
        <h3 className="font-display text-2xl">{"3. What is the dua for pain?"}</h3>
        <p>{"Place your hand on the part of your body that hurts, say \"Bismillah\" three times, then say seven times: \"A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir\" — \"I seek refuge in Allah and His power from the evil of what I feel and what I fear.\" (Sahih Muslim 2202) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught this to 'Uthman ibn Abi al-'As for a pain in his body."}</p>
        <h3 className="font-display text-2xl">{"4. What are the ayat e shifa?"}</h3>
        <p>{"The ayat e shifa are six verses of the Quran that speak of healing: 9:14, 10:57, 16:69, 17:82, 26:80 and 41:44. The verses are real Quran, and reading them for healing is good. But no hadith names these six as a set, and no hadith gives a number of times to read them — reading them together as \"ayat e shifa\" is a family custom, especially in South Asia, not a prescription from the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{"."}</p>
        <h3 className="font-display text-2xl">{"5. Can I make dua for someone else's health?"}</h3>
        <p>{"Yes. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" made dua for the sick himself, and the best duas for a sick person are the ones on this page — the shifa dua (Bukhari 5743), the seven-times bedside dua (Tirmidhi 2083), and \"La ba'sa, tahurun in sha' Allah\" (Bukhari 5656). Visiting them, sitting with them, and making dua for them is itself an act of worship (Muslim 2568)."}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for my mother's health?"}</h3>
        <p>{"For your mother — or your father, or your child — say the Prophet's shifa dua with her in mind: \"Allahumma Rabban-nas, adhhibil-ba's, ishfiha wa antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" (Bukhari 5743). Say \"ishfiha\" for a woman and \"ishfihi\" for a man. And say the Quranic dua for parents: \"Rabbir hamhuma kama rabbayani saghira\" (Quran 17:24). (See our "}<TextLink href="/duas/dua-for-parents">{"dua for parents"}</TextLink>{" page for the full guide.)"}</p>
        <h3 className="font-display text-2xl">{"7. What is the dua for good health?"}</h3>
        <p>{"For good health, say every morning and evening, three times: \"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa anta\" — \"O Allah, grant me health in my body, in my hearing, in my sight.\" (Sunan Abi Dawud 5090) And: \"Allahumma inni as'aluka al-'afwa wal-'afiyah fid-dunya wal-akhirah\" (Abu Dawud 5074). The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" told his uncle al-'Abbas: \"Ask Allah for 'afiyah in this world and the Hereafter.\" (Tirmidhi 3558)"}</p>
        <h3 className="font-display text-2xl">{"8. What is the dua for recovery after surgery?"}</h3>
        <p>{"There is no separate \"after surgery\" dua in the Sunnah. Use the same duas: the shifa dua (Bukhari 5743), the seven-times bedside dua (Tirmidhi 2083), Ayyub's dua (Quran 21:83) for the long recovery, and the pain dua (Muslim 2202) for the pain itself. And follow your doctor's instructions — \"seek treatment, O servants of Allah\" (Abu Dawud 3855)."}</p>
        <h3 className="font-display text-2xl">{"9. Does dua replace medicine?"}</h3>
        <p>{"No. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"seek treatment, O servants of Allah\" (Abu Dawud 3855), and \"Allah has not sent down a disease except that He has also sent down its cure\" (Bukhari 5678). He used medicine himself. Dua and medicine are partners: see the doctor, take the medicine, follow the treatment — and make dua alongside it."}</p>
        <h3 className="font-display text-2xl">{"10. What is the dua of Prophet Ayyub for illness?"}</h3>
        <p>{"Ayyub's dua is: \"Anni massaniyad-durru wa anta arhamur-rahimin\" — \"Indeed, adversity has touched me, and You are the Most Merciful of the merciful.\" (Quran 21:83) He did not ask for a cure or complain — he stated the fact and named Allah by the name that fits the moment. It is the dua for the long illness, when you are tired of asking and just want to say the truth of it."}</p>
        <h3 className="font-display text-2xl">{"11. How do I do ruqyah for myself?"}</h3>
        <p>{"Recite Surah al-Ikhlas, Surah al-Falaq and Surah an-Nas, blow into your hands, and wipe over your body — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" did this when he was ill (Bukhari 5017). You can also recite Surah al-Fatiha over yourself (Bukhari 5736), and say the shifa dua (Bukhari 5743) with your right hand on the painful place. The best ruqyah is the one you do yourself."}</p>
        <h3 className="font-display text-2xl">{"12. Is it okay to ask someone else to do ruqyah for me?"}</h3>
        <p>{"Yes, it is permitted — the Companions did ruqyah for others, and Jibril did ruqyah for the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" (Muslim 2186). But the hadith about the 70,000 who enter Paradise without reckoning includes \"those who do not seek ruqyah\" (Bukhari 6472; Muslim 220) — meaning those who do it themselves and trust in Allah rather than asking others. Be careful of anyone who sells ruqyah as a service, charges large sums, or claims to know the unseen."}</p>
        <h3 className="font-display text-2xl">{"13. What should I say when someone is in the hospital?"}</h3>
        <p>{"Say \"La ba'sa, tahurun in sha' Allah\" (Bukhari 5656), then the seven-times dua (Tirmidhi 2083), then the shifa dua with your right hand on them (Bukhari 5743). Keep the visit short and gentle — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" sat briefly, made dua, and left. Your presence is the visit; the dua is the gift."}</p>
        <h3 className="font-display text-2xl">{"14. Does sickness remove sins?"}</h3>
        <p>{"Yes. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim — even if it were the prick he receives from a thorn — but that Allah expiates some of his sins for that.\" (Sahih al-Bukhari 5641; Sahih Muslim 2573) That is why the words to a sick person are \"la ba'sa, tahurun\" — \"no harm, it is a purification.\""}</p>
        <h3 className="font-display text-2xl">{"15. What is the dua for protection from disease?"}</h3>
        <p>{"The dua for protection from disease is: \"Allahumma inni a'udhu bika minal-barasi wal-jununi wal-judhami wa min sayyi'il-asqam\" — \"O Allah, I seek refuge in You from leprosy, madness, elephantiasis, and from evil diseases.\" (Sunan Abi Dawud 1554 — sahih per al-Albani) Say it in the morning and evening adhkar, and when disease is spreading."}</p>
        <p>{"Start with one dua: \"Allahumma Rabban-nas, adhhibil-ba's, ishfi Antash-Shafi.\" Say it for yourself, and say it for someone you love who is ill — with your right hand on them, the way the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" did. And remember: the cure is asked for, the medicine is taken, and the result is left to Allah — the Healer, whose healing leaves no illness behind. "}<TextLink href="/duas">{"← All Duas"}</TextLink></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
