import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Rizq: Wealth, Provision & Debt Relief";
const description = "Duas for rizq, wealth, provision and debt relief — Arabic, transliteration and translation, with every source checked and graded.";
const canonical = `${SITE_URL}/duas/dua-for-rizq`;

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
    "question": "1. What is the best dua for rizq?",
    "answer": "The best dua for rizq is the one the Prophet ﷺ said every morning after Fajr: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" — \"O Allah, I ask You for knowledge that benefits, provision that is pure, and deeds that are accepted.\" (Sunan Ibn Majah 925) It asks for provision that is pure — earned halally, spent well, and blessed — which is the definition of rizq worth asking for."
  },
  {
    "question": "2. Is there a dua for money?",
    "answer": "There is no specific \"dua for money\" in the Sunnah. Money is rizq, and the duas for rizq on this page are the ones: the morning dua (Ibn Majah 925), the akfini dua for halal sufficiency (Tirmidhi 3563), and the debt dua (Bukhari 6369). Anyone selling you a special \"money dua\" is selling you something the religion does not teach."
  },
  {
    "question": "3. Is Surah Waqiah for rizq authentic?",
    "answer": "No — not the famous promise. The narration \"whoever recites Surah al-Waqi'ah every night will never be afflicted by poverty\" is weak: al-Albani graded it da'if, al-Munawi called it munkar, and Ahmad, Abu Hatim and ad-Daraqutni agreed its chain is weak. A longer version is fabricated. The authentic hadith about the surah is that it turned the Prophet's hair grey (Tirmidhi 3297). Read the surah for its meanings and for the reward of every letter — but do not quote the poverty promise as the Prophet's words."
  },
  {
    "question": "4. What surah is for rizq?",
    "answer": "No surah is prescribed in the Sunnah specifically for rizq. The Quranic passage most connected to provision is Surah at-Talaq, verses 2-3: \"Whoever fears Allah — He will make for him a way out, and will provide for him from where he does not expect.\" (Quran 65:2-3) And Surah Nuh, verses 10-12, ties istighfar to wealth: \"Ask forgiveness of your Lord... He will give you increase in wealth and children.\" (Quran 71:10-12)"
  },
  {
    "question": "5. What is the dua for debt?",
    "answer": "The dua for debt is: \"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayni wa ghalabatir-rijal\" — \"O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and stinginess, from the burden of debt, and from being overpowered by people.\" (Sahih al-Bukhari 6369) Say it morning and evening. The akfini dua (Tirmidhi 3563) is also a debt dua — \"suffice me with the halal instead of the haram.\""
  },
  {
    "question": "6. What is the dua for halal rizq?",
    "answer": "The dua for halal rizq is: \"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak\" — \"O Allah, suffice me with what You have made lawful instead of what You have made unlawful, and enrich me by Your favour, independent of anyone besides You.\" (Jami at-Tirmidhi 3563 — hasan per al-Albani) The Prophet ﷺ taught it to 'Ali for debt and tight provision."
  },
  {
    "question": "7. What is the dua for wealth?",
    "answer": "The dua for wealth that the Prophet ﷺ himself made for Anas is: \"Allahumma akthir malahu wa waladahu, wa barik lahu fima a'taytah\" — \"O Allah, increase his wealth and his children, and bless for him what You have given him.\" (Sahih al-Bukhari 6378) Notice the last word — bless. More without blessing is a burden; more with blessing is wealth."
  },
  {
    "question": "8. What is the dua for business success?",
    "answer": "For business, say the morning dua (Ibn Majah 925) before you start the day, the akfini dua (Tirmidhi 3563) for halal sufficiency, and after every prayer: \"Allahumma la mani'a lima a'tayta, wa la mu'tiya lima mana'ta\" — \"O Allah, none can withhold what You have given, and none can give what You have withheld.\" (Bukhari 844; Muslim 593) And start early — the Prophet ﷺ prayed for blessing in the early mornings of his ummah (Tirmidhi 1212)."
  },
  {
    "question": "9. How can I increase my rizq?",
    "answer": "The Quran gives three routes: taqwa — \"whoever fears Allah, He will make for him a way out and provide for him from where he does not expect\" (Quran 65:2-3); istighfar — \"ask forgiveness of your Lord... He will give you increase in wealth and children\" (Quran 71:10-12); and gratitude — \"if you are grateful, I will surely give you more\" (Quran 14:7). With those, work honestly — \"tie your camel, then trust in Allah\" (Tirmidhi 2517)."
  },
  {
    "question": "10. Does istighfar increase rizq?",
    "answer": "Yes — the Quran says so directly. Nuh told his people: \"Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in showers, and give you increase in wealth and children, and provide for you gardens and rivers.\" (Quran 71:10-12) Say \"Astaghfirullah\" often, and read Sayyidul Istighfar morning and evening — see our Sayyidul Istighfar guide."
  },
  {
    "question": "11. What is the dua for rizq after Fajr?",
    "answer": "After Fajr, say the morning dua: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Sunan Ibn Majah 925). Umm Salamah reported that the Prophet ﷺ said it after the Fajr prayer. It is the dua for rizq in its purest form, and it belongs to the morning — say it before you open the shop, before you send the first email, before you start the day's work."
  },
  {
    "question": "12. What is the dua for abundance?",
    "answer": "Abundance in the Sunnah is not a number — it is barakah, blessing in what you have. The dua for it is the comprehensive one the Prophet ﷺ taught 'Aishah: \"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam\" — \"O Allah, I ask You for all that is good, in this world and in the Hereafter, what I know and what I do not know.\" (Sunan Ibn Majah 3846 — sahih per al-Albani) And the Anas dua: \"bless for him what You have given him\" (Bukhari 6378)."
  },
  {
    "question": "13. Can I make dua for wealth in English?",
    "answer": "Yes. You can make dua in any language, because Allah understands every language and knows what is in your heart. The best approach is to say the Arabic duas above, then make your own dua in your own words — for the job, the debt, the business, the provision you need. Sincerity matters more than language."
  },
  {
    "question": "14. What is the dua for rizq and success?",
    "answer": "The dua that covers both is the comprehensive one: \"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam\" (Ibn Majah 3846) — all good, in this world and the next, known and unknown. And the morning dua (Ibn Majah 925) asks for knowledge, pure provision and accepted deeds in one breath. For the success side — exams, interviews, jobs — see our dua for success page."
  },
  {
    "question": "15. Does making dua guarantee wealth?",
    "answer": "No. Dua is powerful, but Islam teaches both effort and trust. The Prophet ﷺ said \"tie your camel, then trust in Allah\" (Tirmidhi 2517), and the birds go out hungry in the morning and return full in the evening (Tirmidhi 2344). Work honestly, spend wisely, make sincere dua, and trust Allah with the result. Wealth is a gift from Allah, not a reward for a recitation count."
  }
];

const toc = [
  {
    "id": "the-dua-for-rizq-every-morning-after-fajr",
    "label": "The Dua for Rizq — Every Morning After Fajr"
  },
  {
    "id": "the-dua-for-halal-rizq",
    "label": "The Dua for Halal Rizq"
  },
  {
    "id": "the-dua-for-debt",
    "label": "The Dua for Debt"
  },
  {
    "id": "the-dua-for-wealth",
    "label": "The Dua for Wealth"
  },
  {
    "id": "the-five-in-one-dua",
    "label": "The Five-in-One Dua"
  },
  {
    "id": "the-comprehensive-dua",
    "label": "The Comprehensive Dua"
  },
  {
    "id": "the-rizq-verses-what-the-quran-itself-promises",
    "label": "The Rizq Verses — What the Quran Itself Promises"
  },
  {
    "id": "surah-al-waqiah-an-honest-word",
    "label": "Surah al-Waqi'ah — An Honest Word"
  },
  {
    "id": "the-dua-for-business",
    "label": "The Dua for Business"
  },
  {
    "id": "when-to-make-dua-for-rizq",
    "label": "When to Make Dua for Rizq"
  },
  {
    "id": "rizq-and-effort-tie-your-camel",
    "label": "Rizq and Effort — Tie Your Camel"
  },
  {
    "id": "all-the-duas-at-a-glance",
    "label": "All the Duas at a Glance"
  },
  {
    "id": "a-7-day-plan-for-rizq",
    "label": "A 7-Day Plan for Rizq"
  },
  {
    "id": "common-mistakes-about-rizq-duas",
    "label": "Common Mistakes About Rizq Duas"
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

export default function DuaForRizqPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Rizq" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Rizq: The Complete Guide to Duas for Wealth, Provision & Debt Relief"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The best dua for rizq is the one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said every morning after Fajr: "}<strong>{"\"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\""}</strong>{" — \"O Allah, I ask You for knowledge that benefits, provision that is pure, and deeds that are accepted.\" (Sunan Ibn Majah 925) Rizq is not only money — it is everything Allah provides: knowledge, health, family, a home, a job, and the food on your table. This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, and the other duas for wealth, halal provision, debt relief and business — plus the Quranic verses about rizq, an honest word about Surah al-Waqi'ah, and what to do when the money simply is not coming."}</p>
        <p className="leading-[1.7]"><em>{"One thing to be clear about first: there is no magic dua for money. No single recitation makes wealth appear. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah.\" (Tirmidhi 2517) Dua is half the answer; the other half is honest work, halal earning, and trust in the One who provides."}</em></p>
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
      <section id="the-dua-for-rizq-every-morning-after-fajr" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Rizq — Every Morning After Fajr"}</h2>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا"} />
        <TransliterationBlock text={"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala."} />
        <p>{"\"O Allah, I ask You for knowledge that benefits, provision that is pure, and deeds that are accepted.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Ibn Majah 925 — sahih per al-Albani. Umm Salamah (may Allah be pleased with her) reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said this after the Fajr prayer."}</p>
        <p>{"Notice the order: knowledge first, then provision, then accepted deeds. And notice the word for provision: "}<em>{"tayyiban"}</em>{" — pure, good, wholesome. Not \"a lot of money\", but provision that is pure — earned halally, spent well, and blessed. That is the dua of rizq in its purest form, and it belongs to the morning: say it after Fajr, every day, and let it shape the day's earning before the day begins."}</p>
        <h3 className="font-display text-2xl">{"The Dua for Rizq — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Rizq — Every Morning After Fajr"} minClass="min-w-[40rem]">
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
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"إِنِّي"}</span></td>
              <td className={td}>{"inni"}</td>
              <td className={td}>{"indeed I"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَسْأَلُكَ"}</span></td>
              <td className={td}>{"as'aluka"}</td>
              <td className={td}>{"ask You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"عِلْمًا"}</span></td>
              <td className={td}>{"'ilman"}</td>
              <td className={td}>{"for knowledge"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"نَافِعًا"}</span></td>
              <td className={td}>{"nafi'an"}</td>
              <td className={td}>{"that benefits"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَرِزْقًا"}</span></td>
              <td className={td}>{"wa rizqan"}</td>
              <td className={td}>{"and provision"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"طَيِّبًا"}</span></td>
              <td className={td}>{"tayyiban"}</td>
              <td className={td}>{"that is pure"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَعَمَلًا"}</span></td>
              <td className={td}>{"wa 'amalan"}</td>
              <td className={td}>{"and deeds"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مُتَقَبَّلًا"}</span></td>
              <td className={td}>{"mutaqabbala"}</td>
              <td className={td}>{"that are accepted"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-halal-rizq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Halal Rizq"}</h2>
        <p>{"When the money is tight and the haram looks easy, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught 'Ali a dua for sufficiency:"}</p>
        <ArabicBlock text={"اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ"} />
        <TransliterationBlock text={"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak."} />
        <p>{"\"O Allah, suffice me with what You have made lawful instead of what You have made unlawful, and enrich me by Your favour, independent of anyone besides You.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3563 — hasan per al-Albani."}</p>
        <p>{"It is a dua for sufficiency, not for riches: enough of the halal, so you do not need the haram, and enough of Allah's favour, so you do not need anyone else. That is the definition of wealth that the Sunnah gives you — not a number in a bank account, but a heart that does not need what is forbidden and does not depend on people."}</p>
        <h3 className="font-display text-2xl">{"The Dua for Halal Rizq — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Halal Rizq"} minClass="min-w-[40rem]">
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
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"اكْفِنِي"}</span></td>
              <td className={td}>{"ikfini"}</td>
              <td className={td}>{"suffice me"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"بِحَلَالِكَ"}</span></td>
              <td className={td}>{"bi halalika"}</td>
              <td className={td}>{"with what You have made lawful"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"عَنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"حَرَامِكَ"}</span></td>
              <td className={td}>{"'an haramika"}</td>
              <td className={td}>{"instead of what You have made unlawful"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَأَغْنِنِي"}</span></td>
              <td className={td}>{"wa aghnini"}</td>
              <td className={td}>{"and enrich me"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"بِفَضْلِكَ"}</span></td>
              <td className={td}>{"bi fadlika"}</td>
              <td className={td}>{"by Your favour"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"عَمَّنْ"}</span></td>
              <td className={td}>{"'amman"}</td>
              <td className={td}>{"independent of"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"سِوَاكَ"}</span></td>
              <td className={td}>{"siwak"}</td>
              <td className={td}>{"anyone besides You"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="the-dua-for-debt" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Debt"}</h2>
        <p>{"Debt is the heaviest kind of money worry, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" gave a dua for it — the same one he gave for anxiety, because debt and anxiety travel together:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ"} />
        <TransliterationBlock text={"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayni wa ghalabatir-rijal."} />
        <p>{"\"O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and stinginess, from the burden of debt, and from being overpowered by people.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 6369, narrated by Anas ibn Malik."}</p>
        <p>{"Two phrases in it are about debt directly: "}<em>{"dala'id-dayn"}</em>{" — the burden of debt, the weight of it pressing on you — and "}<em>{"ghalabatir-rijal"}</em>{" — being overpowered by people, the creditors at the door. Say it in the morning and the evening, and say it when the debt feels like it is closing in. (For the full guide to this dua, see our "}<TextLink href="/duas/dua-for-anxiety">{"dua for anxiety"}</TextLink>{" page.)"}</p>
        <p>{"A note on a second debt dua that circulates widely: the story of Abu Umamah, who was sitting in the mosque in grief over his debts, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught him a dua — \"Allahumma inni a'udhu bika minal-hammi wal-hazan...\" in a longer form. That narration is in Sunan Abi Dawud 1555, and "}<strong>{"it is da'if (weak)"}</strong>{". The Bukhari version above is the sound one — use it."}</p>
        <p>{"And the akfini dua above (Tirmidhi 3563) is also a debt dua: \"suffice me with the halal instead of the haram\" is what a person in debt needs most, because debt is what pushes people toward the haram."}</p>
      </section>
      <section id="the-dua-for-wealth" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Wealth"}</h2>
        <p>{"When Anas ibn Malik was a boy, his mother brought him to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" and asked him to supplicate for him. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said:"}</p>
        <ArabicBlock text={"اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ"} />
        <TransliterationBlock text={"Allahumma akthir malahu wa waladahu, wa barik lahu fima a'taytah."} />
        <p>{"\"O Allah, increase his wealth and his children, and bless for him what You have given him.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 6378."}</p>
        <p>{"Anas lived to be over a hundred, had more than a hundred children and grandchildren, and was wealthy — and he said the Prophet's dua was the reason. Notice the last word: "}<em>{"barik"}</em>{" — bless. The dua does not only ask for more; it asks for blessing in what is given. More without blessing is a burden. More with blessing is wealth."}</p>
        <p>{"And a short dua for bounty, from the Quran itself:"}</p>
        <ArabicBlock text={"وَاسْأَلُوا اللَّهَ مِنْ فَضْلِهِ"} />
        <TransliterationBlock text={"Was'alullaha min fadlih."} />
        <p>{"\"And ask Allah of His bounty.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 4:32."}</p>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used the same words when leaving the mosque: \"Allahumma inni as'aluka min fadlik\" — \"O Allah, I ask You of Your bounty.\" (Sunan Abi Dawud 465; Sahih Muslim 713) It is a dua of two words and a whole attitude: ask Allah directly, for His bounty, without shame and without intermediaries."}</p>
      </section>
      <section id="the-five-in-one-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Five-in-One Dua"}</h2>
        <p>{"One of the shortest duas that covers everything, taught by the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" to a man who asked him for a supplication:"}</p>
        <ArabicBlock text={"اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي"} />
        <TransliterationBlock text={"Allahumma ighfir li, warhamni, wahdini, wa 'afini, warzuqni."} />
        <p>{"\"O Allah, forgive me, have mercy on me, guide me, guard me against harm, and provide for me.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih Muslim 2696."}</p>
        <p>{"Five requests in one breath: forgiveness, mercy, guidance, protection, and provision. The man who heard it said it gathered for him the good of this world and the next. It is the dua to say when you do not know what to ask for — it asks for all of it."}</p>
      </section>
      <section id="the-comprehensive-dua" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Comprehensive Dua"}</h2>
        <p>{"When 'Aishah (may Allah be pleased with her) said she could not remember all the duas, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught her one that gathers them all:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ"} />
        <TransliterationBlock text={"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam, wa a'udhu bika minash-sharri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam."} />
        <p>{"\"O Allah, I ask You for all that is good, in this world and in the Hereafter, what I know and what I do not know. And I seek refuge in You from all evil, in this world and in the Hereafter, what I know and what I do not know.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sunan Ibn Majah 3846 and Musnad Ahmad 24498 — sahih per al-Albani (Sahih al-Jami' 1276); Ibn Hibban and al-Hakim declared it authentic, and adh-Dhahabi concurred."}</p>
        <p>{"The full dua goes on: \"O Allah, I ask You for the good that Your slave and Prophet asked You for, and I seek refuge from the evil from which Your slave and Prophet sought refuge. O Allah, I ask You for Paradise and for what brings one closer to it, in word and deed, and I seek refuge from the Fire and from what brings one closer to it, in word and deed. And I ask You to make every decree You decree for me good.\" It is the dua to memorise when you want one dua that covers everything — including rizq, because \"all that is good\" includes provision."}</p>
      </section>
      <section id="the-rizq-verses-what-the-quran-itself-promises" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Rizq Verses — What the Quran Itself Promises"}</h2>
        <h3 className="font-display text-2xl">{"Surah at-Talaq, verses 2-3"}</h3>
        <p>{"The most famous rizq verse in the Quran:"}</p>
        <ArabicBlock text={"وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا، وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ، وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ"} />
        <TransliterationBlock text={"Wa man yattaqillaha yaj'al lahu makhraja, wa yarzuqhu min haythu la yahtasib, wa man yatawakkal 'alallahi fahuwa hasbuh."} />
        <p>{"\"And whoever fears Allah — He will make for him a way out. And He will provide for him from where he does not expect. And whoever relies upon Allah — then He is sufficient for him.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 65:2-3."}</p>
        <p>{"Three promises in one verse, and they come in order: taqwa first (fearing Allah, keeping to the halal), then a way out, then provision from where you do not expect, then sufficiency for the one who relies. The provision is not promised to the one who only asks — it is promised to the one who fears Allah and relies on Him. That is why the verse is the centre of this page: it is the Quran's own answer to \"how do I get rizq?\""}</p>
        <ScrollTable label={"The Rizq Verses — What the Quran Itself Promises"} minClass="min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Arabic"}</th>
              <th scope="col" className={th}>{"Transliteration"}</th>
              <th scope="col" className={th}>{"Meaning"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَمَنْ"}</span></td>
              <td className={td}>{"wa man"}</td>
              <td className={td}>{"and whoever"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"يَتَّقِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهَ"}</span></td>
              <td className={td}>{"yattaqillaha"}</td>
              <td className={td}>{"fears Allah"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"يَجْعَلْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"لَهُ"}</span></td>
              <td className={td}>{"yaj'al lahu"}</td>
              <td className={td}>{"He will make for him"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مَخْرَجًا"}</span></td>
              <td className={td}>{"makhraja"}</td>
              <td className={td}>{"a way out"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَيَرْزُقْهُ"}</span></td>
              <td className={td}>{"wa yarzuqhu"}</td>
              <td className={td}>{"and He will provide for him"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"حَيْثُ"}</span></td>
              <td className={td}>{"min haythu"}</td>
              <td className={td}>{"from where"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"لَا"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"يَحْتَسِبُ"}</span></td>
              <td className={td}>{"la yahtasib"}</td>
              <td className={td}>{"he does not expect"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَمَنْ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"يَتَوَكَّلْ"}</span></td>
              <td className={td}>{"wa man yatawakkal"}</td>
              <td className={td}>{"and whoever relies"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"عَلَى"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"اللَّهِ"}</span></td>
              <td className={td}>{"'alallahi"}</td>
              <td className={td}>{"upon Allah"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"فَهُوَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"حَسْبُهُ"}</span></td>
              <td className={td}>{"fahuwa hasbuh"}</td>
              <td className={td}>{"then He is sufficient for him"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <h3 className="font-display text-2xl">{"Istighfar Brings Rizq"}</h3>
        <p>{"Nuh (peace be upon him) told his people:"}</p>
        <ArabicBlock text={"فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا، يُرْسِلِ السَّمَاءَ عَلَيْكُمْ مِدْرَارًا، وَيُمْدِدْكُمْ بِأَمْوَالٍ وَبَنِينَ وَيَجْعَلْ لَكُمْ جَنَّاتٍ وَيَجْعَلْ لَكُمْ أَنْهَارًا"} />
        <p className="leading-[1.7]"><em>{"\"And I said: Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in showers, and give you increase in wealth and children, and provide for you gardens and rivers.\""}</em></p>
        <p><strong>{"Source:"}</strong>{" Quran 71:10-12."}</p>
        <p>{"Istighfar — asking forgiveness — is the most direct Quranic route to rizq. Not a magic formula, but a promise: seek forgiveness, and Allah sends rain, wealth, children, gardens and rivers. That is why the greatest istighfar, Sayyidul Istighfar, belongs on a rizq page too — see our "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{" guide."}</p>
        <p>{"And gratitude: \"If you are grateful, I will surely give you more.\" (Quran 14:7) Gratitude is the other half of the promise — the one who thanks Allah for what he has is given more, and the one who complains about what he lacks is given less of everything, including peace."}</p>
      </section>
      <section id="surah-al-waqiah-an-honest-word" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Surah al-Waqi'ah — An Honest Word"}</h2>
        <p>{"You will see it everywhere: \"Read Surah al-Waqi'ah every night and you will never be poor.\" It is the most shared claim about rizq on the internet, and it is the one this page must be honest about."}</p>
        <p>{"The narration — \"Whoever recites Surah al-Waqi'ah every night will never be afflicted by poverty\" — is attributed to Ibn Mas'ud and recorded by al-Bayhaqi in Shu'ab al-Iman and others. "}<strong>{"It is weak."}</strong>{" Al-Albani graded it da'if. Al-Munawi called it munkar (rejected). Ahmad ibn Hanbal, Abu Hatim and ad-Daraqutni agreed its chain is weak, and adh-Dhahabi pointed out that two of its narrators are unknown. It does not appear in Sahih al-Bukhari, Sahih Muslim or the four Sunan."}</p>
        <p>{"A second version — \"Teach your women Surah al-Waqi'ah, for it brings sufficiency (wealth)\" — is also weak per al-Albani. And a third, longer version — \"Whoever recites al-Waqi'ah and teaches it, he is not considered among the heedless, and he and his household will not be afflicted with poverty\" — is "}<strong>{"fabricated (mawdu')"}</strong>{" per al-Albani."}</p>
        <p>{"So what IS authentic about Surah al-Waqi'ah? This: \"Hud, al-Waqi'ah, al-Mursalat, an-Naba and at-Takwir have turned my hair grey.\" (Jami at-Tirmidhi 3297 — hasan gharib per at-Tirmidhi, sahih per al-Albani) The surah is about the Day of Judgement, and it weighed on the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{". And reading any part of the Quran is rewarded: \"Whoever recites a letter from the Book of Allah receives a good deed for it, and a good deed is multiplied ten times.\" (Jami at-Tirmidhi 2910 — hasan sahih per at-Tirmidhi, sahih per al-Albani)"}</p>
        <p>{"Read Surah al-Waqi'ah if you love it — for its meanings, for its reminder of the Hereafter, for the reward of every letter. But do not tie your provision to it, and do not quote the poverty promise as the Prophet's words. It is not established."}</p>
      </section>
      <section id="the-dua-for-business" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Business"}</h2>
        <p>{"For business, the same duas apply — the morning dua (Ibn Majah 925), the akfini dua (Tirmidhi 3563), and \"none can withhold what You give\":"}</p>
        <ArabicBlock text={"اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ"} />
        <TransliterationBlock text={"Allahumma la mani'a lima a'tayta, wa la mu'tiya lima mana'ta, wa la yanfa'u dhal-jaddi minkal-jadd."} />
        <p>{"\"O Allah, none can withhold what You have given, and none can give what You have withheld, and the wealth of the wealthy does not benefit him against You.\""}</p>
        <p><strong>{"Source:"}</strong>{" Sahih al-Bukhari 844; Sahih Muslim 593 — part of the adhkar after prayer."}</p>
        <p>{"And the barakah of the early morning: \"O Allah, bless my ummah in its early mornings.\" (Jami at-Tirmidhi 1212 — hasan) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed for blessing in the early hours, and the traders who started early were the ones who found it. If your business is struggling, start earlier — and say the morning dua before you start."}</p>
        <p>{"Self-reliance is the other half of the business dua. Dawud (peace be upon him) \"used not to eat except from the earnings of his manual labour.\" (Sahih al-Bukhari 2073) And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Nobody has ever eaten a better meal than that which one has earned by working with one's own hands.\" (Sahih al-Bukhari 2072) The best rizq is the one you earn yourself, with your own hands, in the halal — and the dua blesses it."}</p>
      </section>
      <section id="when-to-make-dua-for-rizq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When to Make Dua for Rizq"}</h2>
        <p>{"The duas above work at any time, but some times are better than others:"}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"After Fajr."}</strong>{" The morning dua (Ibn Majah 925) belongs here, and the early morning is blessed (Tirmidhi 1212). Say it before you open the shop, before you send the first email, before you start the day's work."}</li>
          <li><strong>{"In the last third of the night (tahajjud)."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said Allah descends to the lowest heaven in the last third of the night and says: \"Who is calling upon Me, that I may answer him?\" (Sahih al-Bukhari 1145; Sahih Muslim 758)"}</li>
          <li><strong>{"In sujood."}</strong>{" \"The closest a servant is to his Lord is when he is prostrating, so make much dua in it.\" (Sahih Muslim 482)"}</li>
          <li><strong>{"Between the adhan and the iqamah."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said dua made between the adhan and the iqamah is not rejected. (Sunan Abi Dawud 521; Jami at-Tirmidhi 212)"}</li>
          <li><strong>{"After every prayer."}</strong>{" The \"la mani'a lima a'tayta\" dua (Bukhari 844) is part of the adhkar after prayer — say it, and mean it, five times a day."}</li>
        </ul>
      </section>
      <section id="rizq-and-effort-tie-your-camel" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Rizq and Effort — Tie Your Camel"}</h2>
        <p>{"A man asked the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{": \"Should I tie my camel and trust in Allah, or leave it untied and trust in Allah?\" He said: \"Tie your camel, then trust in Allah.\" (Jami at-Tirmidhi 2517 — hasan)"}</p>
        <p>{"The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" also said: \"If you were to rely upon Allah with the reliance He is due, you would be given provision like the birds: they go out hungry in the morning and return full in the evening.\" (Jami at-Tirmidhi 2344 — hasan sahih per at-Tirmidhi) The birds do not sit in the nest waiting for food to arrive. They go out. They fly. And they come back full. That is tawakkul: go out, work, earn — and trust Allah for the result."}</p>
        <p>{"And: \"Allah will not change the condition of a people until they change what is in themselves.\" (Quran 13:11) If you want things to change, change something — a skill, a habit, a way of earning, a way of spending. Then make dua, and trust Allah with the rest."}</p>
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
              <td className={td}>{"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban..."}</td>
              <td className={td}>{"Every morning, after Fajr"}</td>
              <td className={td}>{"Ibn Majah 925"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahummak-fini bi halalika 'an haramika..."}</td>
              <td className={td}>{"When money is tight, for halal sufficiency"}</td>
              <td className={td}>{"Tirmidhi 3563"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma inni a'udhu bika minal-hammi wal-hazan..."}</td>
              <td className={td}>{"For debt, morning and evening"}</td>
              <td className={td}>{"Bukhari 6369"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma akthir malahu wa waladahu, wa barik lahu..."}</td>
              <td className={td}>{"For wealth and blessing in it"}</td>
              <td className={td}>{"Bukhari 6378"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma ighfir li, warhamni, wahdini, wa 'afini, warzuqni"}</td>
              <td className={td}>{"When you do not know what to ask for"}</td>
              <td className={td}>{"Muslim 2696"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma inni as'aluka minal-khayri kullihi..."}</td>
              <td className={td}>{"The comprehensive dua, for all good"}</td>
              <td className={td}>{"Ibn Majah 3846"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma inni as'aluka min fadlik"}</td>
              <td className={td}>{"When leaving the mosque; asking for bounty"}</td>
              <td className={td}>{"Abu Dawud 465; Muslim 713"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma la mani'a lima a'tayta..."}</td>
              <td className={td}>{"After every prayer, for business"}</td>
              <td className={td}>{"Bukhari 844; Muslim 593"}</td>
            </tr>
            <tr>
              <td className={td}>{"Wa man yattaqillaha yaj'al lahu makhraja..."}</td>
              <td className={td}>{"The rizq verse — memorise it"}</td>
              <td className={td}>{"Quran 65:2-3"}</td>
            </tr>
            <tr>
              <td className={td}>{"Istighfar (Quran 71:10-12)"}</td>
              <td className={td}>{"For rizq through forgiveness"}</td>
              <td className={td}>{"Quran 71:10-12"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="a-7-day-plan-for-rizq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"A 7-Day Plan for Rizq"}</h2>
        <p>{"One dua a day, built slowly, so it stays. Do not try to memorise everything at once."}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Day 1 — The morning dua."}</strong>{" Memorise \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Ibn Majah 925). Say it after Fajr, every day from now on."}</li>
          <li><strong>{"Day 2 — The rizq verse."}</strong>{" Memorise \"Wa man yattaqillaha yaj'al lahu makhraja, wa yarzuqhu min haythu la yahtasib\" (Quran 65:2-3). Say it when you feel stuck."}</li>
          <li><strong>{"Day 3 — The halal dua."}</strong>{" Memorise \"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak\" (Tirmidhi 3563). Say it when the haram looks easy."}</li>
          <li><strong>{"Day 4 — The debt dua."}</strong>{" Memorise the Bukhari 6369 dua, morning and evening. If you are in debt, write down every debt and make a plan to clear the smallest one first."}</li>
          <li><strong>{"Day 5 — Istighfar."}</strong>{" Say \"Astaghfirullah\" 100 times, and read Sayyidul Istighfar once — morning and evening. (See our "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{" guide.)"}</li>
          <li><strong>{"Day 6 — The five-in-one."}</strong>{" Memorise \"Allahumma ighfir li, warhamni, wahdini, wa 'afini, warzuqni\" (Muslim 2696). Say it after every prayer."}</li>
          <li><strong>{"Day 7 — The comprehensive dua."}</strong>{" Memorise the first line of Ibn Majah 3846: \"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam.\" Then review the whole week's duas, and keep the morning dua as a daily habit."}</li>
        </ul>
      </section>
      <section id="common-mistakes-about-rizq-duas" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes About Rizq Duas"}</h2>
        <p><strong>{"1. Treating the Waqi'ah promise as a hadith."}</strong>{" \"Whoever recites Surah al-Waqi'ah every night will never be afflicted by poverty\" is weak (al-Albani da'if; al-Munawi called it munkar), and a longer version is fabricated. Read the surah for its meanings and for the reward of every letter — but do not quote the promise as the Prophet's words, and do not tie your provision to it."}</p>
        <p><strong>{"2. \"Read Surah al-Waqi'ah 41 times for rizq.\""}</strong>{" There is no source for any fixed count of Waqi'ah — not 41 times, not 7 times, not any number. The same goes for any \"read this surah X times for wealth\" instruction. If a post gives you a number, ask for the source. There is none."}</p>
        <p><strong>{"3. A \"dua for money\" as a magic formula."}</strong>{" There is no specific \"dua for money\" in the Sunnah. Money is rizq, and the duas on this page — the morning dua, the akfini dua, the debt dua — are the ones. Anyone selling you a special \"money dua\" is selling you something the religion does not teach."}</p>
        <p><strong>{"4. \"Dua for good luck.\""}</strong>{" Luck is not an Islamic concept. Rizq comes from Allah, through effort and dua — not from luck, and not from a lucky dua. If a page promises a \"lucky\" dua for wealth, it is selling you something the religion does not teach."}</p>
        <p><strong>{"5. \"Subhanallahi wa bihamdihi 100 times for rizq.\""}</strong>{" Saying \"Subhanallahi wa bihamdihi\" 100 times a day is a real practice — but its reward is the forgiveness of sins, \"even if they are like the foam of the sea\" (Sahih al-Bukhari 6405; Sahih Muslim 2691). It is not a rizq formula. Say it for the reward it actually carries."}</p>
        <p><strong>{"6. Paying for a \"rizq taweez\" or amulet."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"Whoever hangs an amulet has committed shirk.\" (Musnad Ahmad 17422 — sahih per al-Albani) No taweez, no amulet, no \"blessed\" object brings rizq. Dua, work and trust in Allah do."}</p>
        <p><strong>{"7. Dua instead of work."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah\" (Tirmidhi 2517), and the birds go out hungry and come back full (Tirmidhi 2344). A dua said every morning, with no work behind it, is not tawakkul — it is wishful thinking. Earn honestly, spend wisely, and make dua."}</p>
      </section>
      <section id="authenticity-grading-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity & Grading — What Is Sound and What Is Not"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Quran (certain):"}</strong>{" the rizq verse (65:2-3); istighfar → rizq (71:10-12); gratitude → more (14:7); \"ask Allah of His bounty\" (4:32); Rabbana atina (2:201); Rabbi inni lima anzalta (28:24); \"Allah will not change the condition of a people until they change what is in themselves\" (13:11)."}</li>
          <li><strong>{"Sahih (authentic):"}</strong>{" the morning dua (Ibn Majah 925 — sahih per al-Albani); the debt dua (Bukhari 6369); the five-in-one dua (Muslim 2696); the comprehensive dua (Ibn Majah 3846 — sahih per al-Albani; Ibn Hibban and al-Hakim declared it authentic); the Anas wealth dua (Bukhari 6378); \"la mani'a lima a'tayta\" (Bukhari 844; Muslim 593); the tahajjud hadith (Bukhari 1145; Muslim 758); dua in sujood (Muslim 482); \"Subhanallahi wa bihamdihi\" 100x for forgiveness (Bukhari 6405; Muslim 2691); \"whoever hangs an amulet has committed shirk\" (Musnad Ahmad 17422 — sahih per al-Albani); \"whoever recites a letter from the Book of Allah receives a good deed for it, multiplied ten times\" (Tirmidhi 2910 — hasan sahih per at-Tirmidhi, sahih per al-Albani)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" the akfini dua (Tirmidhi 3563 — hasan per al-Albani); the early-morning barakah dua (Tirmidhi 1212 — hasan); the birds hadith (Tirmidhi 2344 — hasan sahih per at-Tirmidhi); \"tie your camel\" (Tirmidhi 2517 — hasan); the grey-hair hadith about al-Waqi'ah (Tirmidhi 3297 — hasan gharib per at-Tirmidhi, sahih per al-Albani)."}</li>
          <li><strong>{"Da'if (weak):"}</strong>{" the Abu Umamah debt dua (Abu Dawud 1555); the Waqi'ah poverty narration (al-Bayhaqi, Shu'ab al-Iman — da'if per al-Albani; munkar per al-Munawi); \"teach your women Surah al-Waqi'ah, for it brings wealth\" (da'if per al-Albani)."}</li>
          <li><strong>{"Fabricated (mawdu'):"}</strong>{" the longer Waqi'ah narration — \"whoever recites al-Waqi'ah and teaches it, he is not considered among the heedless, and he and his household will not be afflicted with poverty\" (fabricated per al-Albani)."}</li>
          <li><strong>{"No source:"}</strong>{" any fixed count for Waqi'ah (41 times, 7 times); a specific \"dua for money\"; \"dua for good luck\"."}</li>
          <li><strong>{"Misapplied:"}</strong>{" \"Allahumma inni as'aluka min fadlik\" is the dua for leaving the mosque (Abu Dawud 465; Muslim 713) — its wording fits rizq, and Quran 4:32 commands asking Allah of His bounty, but it is not a dedicated \"wealth dua\" in the Sunnah."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the best dua for rizq?"}</h3>
        <p>{"The best dua for rizq is the one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said every morning after Fajr: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" — \"O Allah, I ask You for knowledge that benefits, provision that is pure, and deeds that are accepted.\" (Sunan Ibn Majah 925) It asks for provision that is pure — earned halally, spent well, and blessed — which is the definition of rizq worth asking for."}</p>
        <h3 className="font-display text-2xl">{"2. Is there a dua for money?"}</h3>
        <p>{"There is no specific \"dua for money\" in the Sunnah. Money is rizq, and the duas for rizq on this page are the ones: the morning dua (Ibn Majah 925), the akfini dua for halal sufficiency (Tirmidhi 3563), and the debt dua (Bukhari 6369). Anyone selling you a special \"money dua\" is selling you something the religion does not teach."}</p>
        <h3 className="font-display text-2xl">{"3. Is Surah Waqiah for rizq authentic?"}</h3>
        <p>{"No — not the famous promise. The narration \"whoever recites Surah al-Waqi'ah every night will never be afflicted by poverty\" is weak: al-Albani graded it da'if, al-Munawi called it munkar, and Ahmad, Abu Hatim and ad-Daraqutni agreed its chain is weak. A longer version is fabricated. The authentic hadith about the surah is that it turned the Prophet's hair grey (Tirmidhi 3297). Read the surah for its meanings and for the reward of every letter — but do not quote the poverty promise as the Prophet's words."}</p>
        <h3 className="font-display text-2xl">{"4. What surah is for rizq?"}</h3>
        <p>{"No surah is prescribed in the Sunnah specifically for rizq. The Quranic passage most connected to provision is Surah at-Talaq, verses 2-3: \"Whoever fears Allah — He will make for him a way out, and will provide for him from where he does not expect.\" (Quran 65:2-3) And Surah Nuh, verses 10-12, ties istighfar to wealth: \"Ask forgiveness of your Lord... He will give you increase in wealth and children.\" (Quran 71:10-12)"}</p>
        <h3 className="font-display text-2xl">{"5. What is the dua for debt?"}</h3>
        <p>{"The dua for debt is: \"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayni wa ghalabatir-rijal\" — \"O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and stinginess, from the burden of debt, and from being overpowered by people.\" (Sahih al-Bukhari 6369) Say it morning and evening. The akfini dua (Tirmidhi 3563) is also a debt dua — \"suffice me with the halal instead of the haram.\""}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for halal rizq?"}</h3>
        <p>{"The dua for halal rizq is: \"Allahummak-fini bi halalika 'an haramika, wa aghnini bi fadlika 'amman siwak\" — \"O Allah, suffice me with what You have made lawful instead of what You have made unlawful, and enrich me by Your favour, independent of anyone besides You.\" (Jami at-Tirmidhi 3563 — hasan per al-Albani) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught it to 'Ali for debt and tight provision."}</p>
        <h3 className="font-display text-2xl">{"7. What is the dua for wealth?"}</h3>
        <p>{"The dua for wealth that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" himself made for Anas is: \"Allahumma akthir malahu wa waladahu, wa barik lahu fima a'taytah\" — \"O Allah, increase his wealth and his children, and bless for him what You have given him.\" (Sahih al-Bukhari 6378) Notice the last word — bless. More without blessing is a burden; more with blessing is wealth."}</p>
        <h3 className="font-display text-2xl">{"8. What is the dua for business success?"}</h3>
        <p>{"For business, say the morning dua (Ibn Majah 925) before you start the day, the akfini dua (Tirmidhi 3563) for halal sufficiency, and after every prayer: \"Allahumma la mani'a lima a'tayta, wa la mu'tiya lima mana'ta\" — \"O Allah, none can withhold what You have given, and none can give what You have withheld.\" (Bukhari 844; Muslim 593) And start early — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed for blessing in the early mornings of his ummah (Tirmidhi 1212)."}</p>
        <h3 className="font-display text-2xl">{"9. How can I increase my rizq?"}</h3>
        <p>{"The Quran gives three routes: taqwa — \"whoever fears Allah, He will make for him a way out and provide for him from where he does not expect\" (Quran 65:2-3); istighfar — \"ask forgiveness of your Lord... He will give you increase in wealth and children\" (Quran 71:10-12); and gratitude — \"if you are grateful, I will surely give you more\" (Quran 14:7). With those, work honestly — \"tie your camel, then trust in Allah\" (Tirmidhi 2517)."}</p>
        <h3 className="font-display text-2xl">{"10. Does istighfar increase rizq?"}</h3>
        <p>{"Yes — the Quran says so directly. Nuh told his people: \"Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in showers, and give you increase in wealth and children, and provide for you gardens and rivers.\" (Quran 71:10-12) Say \"Astaghfirullah\" often, and read Sayyidul Istighfar morning and evening — see our "}<TextLink href="/duas/sayyidul-istighfar">{"Sayyidul Istighfar"}</TextLink>{" guide."}</p>
        <h3 className="font-display text-2xl">{"11. What is the dua for rizq after Fajr?"}</h3>
        <p>{"After Fajr, say the morning dua: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala\" (Sunan Ibn Majah 925). Umm Salamah reported that the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said it after the Fajr prayer. It is the dua for rizq in its purest form, and it belongs to the morning — say it before you open the shop, before you send the first email, before you start the day's work."}</p>
        <h3 className="font-display text-2xl">{"12. What is the dua for abundance?"}</h3>
        <p>{"Abundance in the Sunnah is not a number — it is barakah, blessing in what you have. The dua for it is the comprehensive one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught 'Aishah: \"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam\" — \"O Allah, I ask You for all that is good, in this world and in the Hereafter, what I know and what I do not know.\" (Sunan Ibn Majah 3846 — sahih per al-Albani) And the Anas dua: \"bless for him what You have given him\" (Bukhari 6378)."}</p>
        <h3 className="font-display text-2xl">{"13. Can I make dua for wealth in English?"}</h3>
        <p>{"Yes. You can make dua in any language, because Allah understands every language and knows what is in your heart. The best approach is to say the Arabic duas above, then make your own dua in your own words — for the job, the debt, the business, the provision you need. Sincerity matters more than language."}</p>
        <h3 className="font-display text-2xl">{"14. What is the dua for rizq and success?"}</h3>
        <p>{"The dua that covers both is the comprehensive one: \"Allahumma inni as'aluka minal-khayri kullihi, 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam\" (Ibn Majah 3846) — all good, in this world and the next, known and unknown. And the morning dua (Ibn Majah 925) asks for knowledge, pure provision and accepted deeds in one breath. For the success side — exams, interviews, jobs — see our "}<TextLink href="/duas/dua-for-success">{"dua for success"}</TextLink>{" page."}</p>
        <h3 className="font-display text-2xl">{"15. Does making dua guarantee wealth?"}</h3>
        <p>{"No. Dua is powerful, but Islam teaches both effort and trust. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said \"tie your camel, then trust in Allah\" (Tirmidhi 2517), and the birds go out hungry in the morning and return full in the evening (Tirmidhi 2344). Work honestly, spend wisely, make sincere dua, and trust Allah with the result. Wealth is a gift from Allah, not a reward for a recitation count."}</p>
        <p>{"Start with one dua: \"Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala.\" Say it after Fajr tomorrow, and every morning after that. Then add the others, one at a time, until the set is yours. And remember the verse: whoever fears Allah, He will make a way out — and provide from where he does not expect. "}<TextLink href="/duas">{"← All Duas"}</TextLink></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
