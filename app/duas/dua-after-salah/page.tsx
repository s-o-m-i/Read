import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "../dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title =
  "Dua After Salah: What to Say After Prayer — Arabic, Transliteration, Translation & Tasbih Fatima";
const metaTitle = "Dua After Salah: What to Say After Prayer";
const description =
  "What to say after Salah: the complete Sunnah adhkar after every fard prayer — Arabic, transliteration and English translation, Ayat al-Kursi, Tasbih Fatima (33/33/34) and the Fajr duas.";
const canonical = `${SITE_URL}/duas/dua-after-salah`;

export const metadata: Metadata = {
  title: metaTitle,
  description:
    "What to say after Salah: the complete Sunnah adhkar after every fard prayer — Arabic, transliteration, translation, Tasbih Fatima and Fajr duas.",
  alternates: { canonical },
  openGraph: {
    title: metaTitle,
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

const ASTAGHFIR_AR = "أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ";
const ASTAGHFIR_TR = "Astaghfirullah, Astaghfirullah, Astaghfirullah.";
const SALAM_AR = "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ";
const SALAM_TR = "Allahumma antas-salam, wa minkas-salam, tabarakta ya dhal-jalali wal-ikram.";
const MUGHIRAH_AR =
  "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ";
const MUGHIRAH_TR =
  "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shay'in qadir. Allahumma la mani'a lima a'tayt, wa la mu'tiya lima mana't, wa la yanfa'u dhal-jaddi minkal-jadd.";
const ZUBAYR_AR =
  "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ";
const ZUBAYR_TR =
  "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shay'in qadir. La hawla wa la quwwata illa billah. La ilaha illallah, wa la na'budu illa iyyah, lahun-ni'matu wa lahul-fadlu wa lahuth-thana'ul-hasan. La ilaha illallahu mukhlisina lahud-din wa law karihal-kafirun.";
const MUADH_AR = "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ";
const MUADH_TR = "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik.";
const TASBIH_AR = "سُبْحَانَ اللَّهِ (٣٣) · الْحَمْدُ لِلَّهِ (٣٣) · اللَّهُ أَكْبَرُ (٣٣)";
const TASBIH_TR = "SubhanAllah (33 times) · Alhamdulillah (33 times) · Allahu Akbar (33 times)";
const HUNDRED_AR = "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ";
const HUNDRED_TR = "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shay'in qadir.";
const KURSI_AR =
  "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلْأَرْضِۗ مَن ذَا ٱلَّذِي يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَاۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ";
const KURSI_TR =
  "Allahu la ilaha illa huwal-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bi-shay'in min 'ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa huwal-'Aliyyul-'Azim.";
const IKHLAS_AR = "قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ";
const IKHLAS_TR = "Qul huwa-llahu ahad. Allahu-s-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.";
const FALAQ_AR = "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِن شَرِّ مَا خَلَقَ، وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ";
const FALAQ_TR = "Qul a'udhu bi-rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-'uqad. Wa min sharri hasidin idha hasad.";
const NAS_AR = "قُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَٰهِ النَّاسِ، مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ";
const NAS_TR = "Qul a'udhu bi-rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.";
const SAD_AR =
  "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ";
const SAD_TR =
  "Allahumma inni a'udhu bika minal-bukhl, wa a'udhu bika minal-jubn, wa a'udhu bika an uradda ila ardhalil-'umur, wa a'udhu bika min fitnatid-dunya, wa a'udhu bika min 'adhab-il-qabr.";
const KNOWLEDGE_AR = "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا";
const KNOWLEDGE_TR = "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.";
const FAJR_TAHLIL_AR = "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ";
const FAJR_TAHLIL_TR = "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, yuhyi wa yumit, wa huwa 'ala kulli shay'in qadir.";
const JANNAH_AR = "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَأَعُوذُ بِكَ مِنَ النَّارِ";
const JANNAH_TR = "Allahumma inni as'aluka al-jannah, wa a'udhu bika min an-nar.";

const toc = [
  { id: "glance", label: "Dua After Salah at a Glance" },
  { id: "sequence", label: "The Complete Sequence After Salah" },
  { id: "tasbih-fatima", label: "Tasbih Fatima" },
  { id: "duas-after-fajr", label: "Duas After Fajr" },
  { id: "quick-reference", label: "What to Say After Prayer — Quick Reference" },
  { id: "mistakes", label: "Common Mistakes After Salah" },
  { id: "authenticity-notes", label: "Authenticity Notes: What Is Strong, and What Is Not" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "print", label: "Print or Save as PDF" },
  { id: "related", label: "Related Duas on TasbihHub" },
  { id: "sources", label: "Sources" },
] as const;

const glance: [string, string, string, string][] = [
  ["1", "Astaghfirullah, then Allahumma antas-salam", "3, then 1", "Sahih Muslim 591, 592"],
  ["2", "La ilaha illallahu wahdahu… (al-Mughirah's tahlil)", "1", "Sahih al-Bukhari 844; Sahih Muslim 593"],
  ["3", "La ilaha illallahu wahdahu… (Ibn az-Zubayr's longer tahlil)", "1", "Sahih Muslim 594"],
  ["4", "Allahumma a'inni 'ala dhikrika (the Mu'adh dua)", "1", "Sunan Abi Dawud 1522"],
  ["5", "SubhanAllah, Alhamdulillah, Allahu Akbar", "33, 33, 33", "Sahih Muslim 597"],
  ["6", "La ilaha illallahu wahdahu… (to complete 100)", "1", "Sahih Muslim 597"],
  ["7", "Ayat al-Kursi (Quran 2:255)", "1", "Sunan an-Nasa'i, al-Kubra 9848"],
  ["8", "Surah al-Ikhlas, al-Falaq, an-Nas (the three Quls)", "1 each", "Sunan Abi Dawud 1523"],
  ["9", "Allahumma inni a'udhu bika minal-bukhl… (Sa'd's five refuges)", "1", "Sahih al-Bukhari 6370"],
  ["10", "Your own dua, in any language", "As long as you like", "Jami' at-Tirmidhi 3499"],
];

const counts: [string, string, string, string][] = [
  ["Tasbih Fatima (bedtime)", "Allahu Akbar 34, Alhamdulillah 33, SubhanAllah 33", "Before sleep", "Sahih al-Bukhari 3705; Sahih Muslim 2727"],
  ["After every prayer", "SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 33, then the tahlil to complete 100", "After each fard prayer", "Sahih Muslim 597"],
  ["After every prayer (variant)", "SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34", "After each fard prayer", "Sahih Muslim 596"],
  ["Short form", "Each phrase 10 times", "After each prayer, when short on time", "Sunan Abi Dawud 5065; Jami' at-Tirmidhi 3410"],
];

const words: [string, string, string][] = [
  ["سُبْحَانَ اللَّهِ", "SubhanAllah", "Glory be to Allah (Allah is free of every imperfection)"],
  ["الْحَمْدُ لِلَّهِ", "Alhamdulillah", "All praise is for Allah"],
  ["اللَّهُ أَكْبَرُ", "Allahu Akbar", "Allah is the Greatest"],
];

const quick: [string, string, string][] = [
  ["Right after the salam", "Astaghfirullah, then Allahumma antas-salam", "3, then 1"],
  ["After every fard prayer", "The tahlil (al-Mughirah)", "1"],
  ["After every fard prayer", "Tasbih Fatima: SubhanAllah, Alhamdulillah, Allahu Akbar", "33, 33, 33 (+ tahlil to complete 100)"],
  ["After every fard prayer", "Ayat al-Kursi", "1"],
  ["After every fard prayer", "The three Quls (Ikhlas, Falaq, Nas)", "1 each"],
  ["After every fard prayer", "Allahumma a'inni (the Mu'adh dua)", "1"],
  ["After Fajr", "Allahumma inni as'aluka 'ilman nafi'an…", "1"],
  ["After Fajr and Maghrib", 'The tahlil with "yuhyi wa yumit"', "10"],
  ["After Fajr and Maghrib", "The three Quls", "3 each"],
  ["Before sleep", "Tasbih Fatima", "34 Allahu Akbar, 33 Alhamdulillah, 33 SubhanAllah"],
  ["Short on time", "Tasbih Fatima, short form", "10 each"],
  ["Any time", "Ask for Paradise, seek refuge from the Fire", "3 each"],
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is the Sunni dua after namaz?",
    answer:
      'The Sunni dua after namaz is the set of adhkar reported from the Prophet Muhammad (peace be upon him) in the authentic collections — Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Jami\' at-Tirmidhi and Sunan an-Nasa\'i. "Sunni" here simply means following the Sunnah: Astaghfirullah three times, Allahumma antas-salam, the tahlil, Tasbih Fatima (33/33/33), Ayat al-Kursi and the three Quls. Nothing in this guide comes from a sectarian source — the whole sequence is in the standard hadith books, and the page cites each hadith by book and number so you can check it yourself.',
  },
  {
    question: "What do you say after Salah?",
    answer:
      "Start with Astaghfirullah three times, then Allahumma antas-salam. Then say the tahlil (La ilaha illallahu wahdahu la sharika lah), the Mu'adh dua (Allahumma a'inni), SubhanAllah 33 times, Alhamdulillah 33 times, Allahu Akbar 33 times, the closing tahlil to complete 100, Ayat al-Kursi, and the three Quls. The full sequence with Arabic, transliteration and translation is above, and it takes about three minutes.",
  },
  {
    question: "What is the dua after Fard Salah?",
    answer:
      "The adhkar in this guide are the duas after fard salah — the reports say \"after every prayer\" or \"after every obligatory prayer.\" After the fard prayer, say the sequence in the table above, then pray the sunnah prayer, then make your own dua. In the Hanafi school, the practice is to say only Allahumma antas-salam after Dhuhr, Maghrib and Isha, then pray the sunnah, then complete the rest of the adhkar.",
  },
  {
    question: "Can I make dua after Salah?",
    answer:
      'Yes. The Prophet (peace be upon him) said supplication is most likely to be heard "in the last part of the night, and at the end of the obligatory prayers" (Jami\' at-Tirmidhi 3499). Ask for what you need, in any language, after the fixed adhkar. What scholars say is not from the Sunnah is the practice of raising the hands together in a collective dua after every obligatory prayer (IslamQA, answer 21976, citing Fatawa al-Lajnah ad-Daimah 7/103–104). Making your own dua quietly, on your own, is fine — and encouraged.',
  },
  {
    question: "What is Tasbih Fatima?",
    answer:
      'Tasbih Fatima is the tasbih the Prophet (peace be upon him) taught his daughter Fatima (may Allah be pleased with her) when she asked for a servant to help with the housework: Allahu Akbar 34 times, Alhamdulillah 33 times, SubhanAllah 33 times — "better for you than a servant" (Sahih al-Bukhari 3705; Sahih Muslim 2727). It is said both before sleep (the original context of the hadith) and after every prayer (in the form 33/33/33 plus the closing tahlil to complete 100, Sahih Muslim 597).',
  },
  {
    question: "How many times is Tasbih Fatima?",
    answer:
      "In the bedtime narration: Allahu Akbar 34 times, Alhamdulillah 33 times, SubhanAllah 33 times (Bukhari 3705; Muslim 2727). After prayer: 33 of each, plus the tahlil to complete 100 (Muslim 597) — or 33/33/34 (Muslim 596). Short on time: 10 of each after prayer (Abu Dawud 5065; Tirmidhi 3410). All forms are authentic; the 33-or-34 difference comes from different narrations of the same practice.",
  },
  {
    question: "Should I say Ayat al-Kursi after Salah?",
    answer:
      'Yes — it is one of the best-established post-prayer adhkar. "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death" (Sunan an-Nasa\'i, al-Kubra 9848; graded sahih by al-Albani, as-Silsilah as-Sahihah 972). One full recitation after each fard prayer. See the authenticity note above for the full grading history.',
  },
  {
    question: "What do I say after Fajr prayer?",
    answer:
      'After Fajr, do the full sequence, then add the Fajr-specific items: the dua for beneficial knowledge (Allahumma inni as\'aluka \'ilman nafi\'an…, Ibn Majah 925), the tahlil ten times (Tirmidhi 3474), and the three Quls three times each (Abu Dawud 5082). The "Allahumma ajirni min an-nar" seven times, often listed after Fajr, rests on a weak narration (Abu Dawud 5079) — ask for Paradise and refuge from the Fire with the authentic wording (Tirmidhi 2572, three times) instead.',
  },
  {
    question: "What is the dua after Tahajjud Salah?",
    answer:
      'After Tahajjud, there is no separate fixed adhkar sequence like the one after fard prayers. Tahajjud itself is the dua time: the Prophet (peace be upon him) said supplication is most likely to be heard in the last part of the night (Tirmidhi 3499). Make your own dua, at length, in any language — and you can say any of the adhkar in this guide (the istighfar, the tasbih, Ayat al-Kursi) after Tahajjud too, since they are general adhkar.',
  },
  {
    question: "What is the zikr after namaz?",
    answer:
      'The zikr (dhikr) after namaz is the same sequence on this page: istighfar, the tahlil, Tasbih Fatima (33/33/33), Ayat al-Kursi and the three Quls. "Zikr after namaz" and "dua after salah" are two names for the same practice — the remembrances the Prophet (peace be upon him) said after prayer. The word adhkar is the plural of dhikr.',
  },
  {
    question: "Should I do the adhkar before or after the Sunnah prayer?",
    answer:
      "Scholars differ. The safer and more common practice is to say the adhkar first, right after the salam, then pray the sunnah. The Hanafi school says: say only Allahumma antas-salam after Dhuhr, Maghrib and Isha, pray the sunnah, then complete the rest. This rests on A'ishah's report that the Prophet (peace be upon him) stayed seated after the salam only as long as it takes to say those words (Sahih Muslim 592). Either way is acceptable — do not let the question stop you doing the adhkar at all.",
  },
  {
    question: "Is saying dua after Salah obligatory?",
    answer:
      "No. The adhkar after Salah are Sunnah — strongly encouraged and richly rewarded, but not obligatory. The prayer itself is complete without them. That said, they are the most consistent habit the Prophet (peace be upon him) kept after every prayer, and several of them carry explicit promises of forgiveness and protection. Three minutes, five times a day, is a small price.",
  },
  {
    question: "Can I count tasbih on my fingers or beads?",
    answer:
      "Yes, both. Abdullah ibn Amr (may Allah be pleased with him) said he saw the Prophet (peace be upon him) counting tasbih on his fingers (Sunan Abi Dawud 1502). Most scholars also allow prayer beads (tasbih), and a counter app works the same way. What matters is saying each phrase clearly, not how you count it. On TasbihHub you can practise the counts on the Dhikr after Salah counter.",
  },
  {
    question: "Is there a PDF of the dua after Salah?",
    answer:
      "There is no official downloadable PDF from TasbihHub for this page. The simplest way to keep it: open this page in your browser and use Print → Save as PDF, or print it out and keep it by your prayer mat. That gives you the full sequence, with Arabic, transliteration and translation, in one document.",
  },
  {
    question: "What is the dua after prayer in English?",
    answer:
      'The English translations of every dua in the sequence are given next to the Arabic and transliteration above — for example: "O Allah, You are Peace, and from You comes peace. Blessed are You, O Possessor of majesty and honour" (Allahumma antas-salam), and "O Allah, help me to remember You, to thank You, and to worship You in the best manner" (the Mu\'adh dua). You may make your own dua in English or any language; the fixed adhkar are best learned in Arabic, but their meaning is always in English next to them.',
  },
];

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

function FaqAnswer({ item }: { item: (typeof faqs)[number] }) {
  if (item.question === "What is the dua after Fard Salah?") {
    return (
      <p>
        {`The adhkar in this guide `}
        <em>are</em>
        {` the duas after fard salah — the reports say "after every prayer" or "after every obligatory prayer." After the fard prayer, say the sequence in the table above, then pray the sunnah prayer, then make your own dua. In the Hanafi school, the practice is to say only Allahumma antas-salam after Dhuhr, Maghrib and Isha, then pray the sunnah, then complete the rest of the adhkar.`}
      </p>
    );
  }
  if (item.question === "Can I make dua after Salah?") {
    return (
      <p>
        {`Yes. The Prophet (peace be upon him) said supplication is most likely to be heard "in the last part of the night, and at the end of the obligatory prayers" (Jami' at-Tirmidhi 3499). Ask for what you need, in any language, after the fixed adhkar. What scholars say is not from the Sunnah is the practice of raising the hands together in a `}
        <em>collective</em>
        {` dua after every obligatory prayer (IslamQA, answer 21976, citing Fatawa al-Lajnah ad-Daimah 7/103–104). Making your own dua quietly, on your own, is fine — and encouraged.`}
      </p>
    );
  }
  if (item.question === "What is the zikr after namaz?") {
    return (
      <p>
        {`The zikr (dhikr) after namaz is the same sequence on this page: istighfar, the tahlil, Tasbih Fatima (33/33/33), Ayat al-Kursi and the three Quls. "Zikr after namaz" and "dua after salah" are two names for the same practice — the remembrances the Prophet (peace be upon him) said after prayer. The word `}
        <em>adhkar</em>
        {` is the plural of `}
        <em>dhikr</em>
        {`.`}
      </p>
    );
  }
  if (item.question === "Can I count tasbih on my fingers or beads?") {
    return (
      <p>
        {`Yes, both. Abdullah ibn Amr (may Allah be pleased with him) said he saw the Prophet (peace be upon him) counting tasbih on his fingers (Sunan Abi Dawud 1502). Most scholars also allow prayer beads (tasbih), and a counter app works the same way. What matters is saying each phrase clearly, not how you count it. On TasbihHub you can practise the counts on the `}
        <TextLink href="/dhikr-after-salah">Dhikr after Salah counter</TextLink>
        {`.`}
      </p>
    );
  }
  if (item.question === "Is there a PDF of the dua after Salah?") {
    return (
      <p>
        {`There is no official downloadable PDF from TasbihHub for this page. The simplest way to keep it: open this page in your browser and use `}
        <strong>Print → Save as PDF</strong>
        {`, or print it out and keep it by your prayer mat. That gives you the full sequence, with Arabic, transliteration and translation, in one document.`}
      </p>
    );
  }
  return <p>{item.answer}</p>;
}

export default function DuaAfterSalahPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua After Salah" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <PrintPdfButton />
        <p>
          <TextLink href="/duas">← All Duas</TextLink>
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p>
          <strong>
            After Salah, the Prophet Muhammad (peace be upon him) stayed seated and said a short set of adhkar (remembrances):
            Astaghfirullah three times, Allahumma antas-salam, the tahlil, SubhanAllah 33 times, Alhamdulillah 33 times, Allahu Akbar 33
            times, then Ayat al-Kursi and the three Quls.
          </strong>
          {` The whole routine takes about three minutes, and every part of it is reported in the authentic collections — Sahih al-Bukhari and Sahih Muslim, Sunan Abi Dawud, Jami' at-Tirmidhi, Sunan Ibn Majah and Sunan an-Nasa'i. This guide gives you the complete sequence in order, with the Arabic, transliteration and English translation of every dua, plus Tasbih Fatima and the duas that are specific to Fajr.`}
        </p>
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

      <section id="glance" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Dua After Salah at a Glance</h2>
        <p>
          This is the full sequence in the order most people say it. Only the first step has a fixed place — right after the salam. For the
          rest, the narrations say the Prophet (peace be upon him) said them &quot;after every prayer&quot; without fixing an order, so treat
          this as a well-worn path rather than a rigid rule.
        </p>
        <ScrollTable label="Dua after Salah at a glance" minClass="min-w-[52rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>#</th>
              <th scope="col" className={th}>What to say</th>
              <th scope="col" className={th}>Count</th>
              <th scope="col" className={th}>Source</th>
            </tr>
          </thead>
          <tbody>
            {glance.map(([number, what, count, source]) => (
              <tr key={number}>
                <td className={td}>{number}</td>
                <td className={td}>{what}</td>
                <td className={td}>{count}</td>
                <td className={td}>{source}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          {`After Fajr (and Maghrib), three more items are added: the tahlil ten times (Jami' at-Tirmidhi 3474), the three Quls three times each (Sunan Abi Dawud 5082), and the Fajr knowledge dua (Sunan Ibn Majah 925). See the `}
          <InPageLink href="#duas-after-fajr">Fajr section</InPageLink>
          {` below.`}
        </p>
      </section>

      <section id="sequence" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">The Complete Sequence After Salah</h2>

        <h3 className="font-display text-2xl">1. Astaghfirullah (three times), then Allahumma Antas-Salam</h3>
        <p>
          Thawban (may Allah be pleased with him) reported that when the Prophet (peace be upon him) finished his prayer, he asked Allah for
          forgiveness three times and then said these words (Sahih Muslim 591, 592).
        </p>
        <ArabicBlock text={ASTAGHFIR_AR} />
        <TransliterationBlock text={ASTAGHFIR_TR} />
        <TranslationBlock text={'"I seek Allah\'s forgiveness." (three times)'} />
        <ArabicBlock text={SALAM_AR} />
        <TransliterationBlock text={SALAM_TR} />
        <TranslationBlock text={'"O Allah, You are Peace, and from You comes peace. Blessed are You, O Possessor of majesty and honour."'} />
        <p>
          Asking for forgiveness straight after worship can feel odd — until you remember where your mind went during the prayer. You ask
          As-Salam, the Source of Peace, for peace before you walk back into the day.
        </p>
        <p>
          <strong>Optional, before this:</strong>
          {` some of the companions reported that they knew the prayer had ended when they heard the Prophet (peace be upon him) say `}
          <em>Allahu Akbar</em>
          {` once after the salam (Ibn Abbas, Sahih al-Bukhari 841; Sahih Muslim 583). You may say it once on finishing; it is not part of the fixed sequence.`}
        </p>

        <h3 className="font-display text-2xl">2. The Tahlil of al-Mughirah (once)</h3>
        <p>
          {`Al-Mughirah ibn Shu'bah (may Allah be pleased with him) wrote to Mu'awiyah that the Prophet (peace be upon him) used to say this after every obligatory prayer (Sahih al-Bukhari 844; Sahih Muslim 593).`}
        </p>
        <ArabicBlock text={MUGHIRAH_AR} />
        <TransliterationBlock text={MUGHIRAH_TR} />
        <TranslationBlock text={'"There is no god but Allah alone, with no partner. To Him belongs sovereignty and praise, and He has power over all things. O Allah, none can withhold what You give, and none can give what You withhold, and the wealth of the wealthy will not benefit them against You."'} />
        <p>
          Say the second half slowly. Whatever you carried into the prayer sits in His hand: what He gives, nobody can block, and what He
          holds back, nobody can hand you.
        </p>

        <h3 className="font-display text-2xl">3. The Longer Tahlil of Ibn az-Zubayr (once)</h3>
        <p>
          {`Abdullah ibn az-Zubayr (may Allah be pleased with him) used to say this after every prayer, and reported that the Prophet (peace be upon him) did the same (Sahih Muslim 594).`}
        </p>
        <ArabicBlock text={ZUBAYR_AR} />
        <TransliterationBlock text={ZUBAYR_TR} />
        <TranslationBlock text={'"There is no god but Allah alone, with no partner. To Him belongs sovereignty and praise, and He has power over all things. There is no power and no strength except through Allah. There is no god but Allah, and we worship none but Him. To Him belongs all grace, bounty, and the most beautiful praise. There is no god but Allah. We sincerely devote our religion to Him, even if the disbelievers dislike it."'} />

        <h3 className="font-display text-2xl">4. Allahumma A&apos;inni — the Dua of Mu&apos;adh (once)</h3>
        <p>
          {`The Prophet (peace be upon him) took Mu'adh ibn Jabal (may Allah be pleased with him) by the hand and said: "O Mu'adh, by Allah, I love you." Then he advised him never to leave saying this at the end of every prayer (Sunan Abi Dawud 1522, graded sahih by al-Albani).`}
        </p>
        <ArabicBlock text={MUADH_AR} />
        <TransliterationBlock text={MUADH_TR} />
        <TranslationBlock text={'"O Allah, help me to remember You, to thank You, and to worship You in the best manner."'} />
        <p>
          You have just finished worshipping, and you ask for help to do it again — and better. It is an honest dua: it admits you cannot
          manage any of it alone.
        </p>
        <p>
          <strong>Before or after the salam?</strong>
          {` Scholars differ on whether "the end of every prayer" in this hadith means the final sitting before the salam or the moments after it. Both are practised; saying it after the salam, with the rest of the adhkar, is the more common practice.`}
        </p>

        <h3 className="font-display text-2xl">5. Tasbih: SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 33</h3>
        <p>
          {`Abu Hurayrah (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Whoever glorifies Allah thirty-three times, praises Allah thirty-three times, and magnifies Allah thirty-three times after every prayer, then completes one hundred by saying, 'There is no god but Allah alone…' will have his sins forgiven, even if they are as abundant as the foam of the sea" (Sahih Muslim 597).`}
        </p>
        <ArabicBlock text={TASBIH_AR} />
        <TransliterationBlock text={TASBIH_TR} />
        <TranslationBlock text={'"Glory be to Allah. All praise is for Allah. Allah is the Greatest."'} />
        <p>
          {`Count on your fingers — Abdullah ibn Amr (may Allah be pleased with him) said he saw the Prophet (peace be upon him) counting tasbih on his fingers (Sunan Abi Dawud 1502). Most scholars also allow prayer beads, and a counter app works the same way: say the phrase, then tap. This is the part people rush. Go at the pace where you can still hear each word.`}
        </p>
        <p>
          <strong>33 or 34?</strong>
          {` Both are authentic. One narration has 33 of each plus the closing line to make 100 (Sahih Muslim 597, above). Another has Allahu Akbar 34 times, after 33 SubhanAllah and 33 Alhamdulillah (Sahih Muslim 596). The 34-times form is the one the Prophet (peace be upon him) taught his daughter Fatima (may Allah be pleased with her) — see the `}
          <InPageLink href="#tasbih-fatima">Tasbih Fatima section</InPageLink>
          {` below. You can use either.`}
        </p>

        <h3 className="font-display text-2xl">6. The Closing Line to Complete One Hundred (once)</h3>
        <ArabicBlock text={HUNDRED_AR} />
        <TransliterationBlock text={HUNDRED_TR} />
        <TranslationBlock text={'"There is no god but Allah alone, with no partner. To Him belongs sovereignty and praise, and He is over all things capable."'} />
        <p>
          This is the line that completes the hundred in the hadith of Muslim 597 — and it is the line that carries the promise: sins
          forgiven, even if they are like the foam of the sea.
        </p>

        <h3 className="font-display text-2xl">7. Ayat al-Kursi (once)</h3>
        <p>
          {`Abu Umamah al-Bahili (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death" (Sunan an-Nasa'i, as-Sunan al-Kubra 9848; also Ibn Hibban. Graded sahih by al-Albani in as-Silsilah as-Sahihah 972 — see the `}
          <InPageLink href="#authenticity-notes">authenticity note</InPageLink>
          {` below).`}
        </p>
        <ArabicBlock text={KURSI_AR} />
        <TransliterationBlock text={KURSI_TR} />
        <TranslationBlock text={'"Allah — there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great." (Quran 2:255)'} />
        <p>
          Five times a day, you remind yourself that neither drowsiness nor sleep overtakes Him. You will get tired today. He won&apos;t.
        </p>

        <h3 className="font-display text-2xl">8. The Three Quls (once each)</h3>
        <p>
          {`Uqbah ibn Amir (may Allah be pleased with him) said the Prophet (peace be upon him) told him to recite the mu'awwidhat (the surahs of seeking refuge) after every prayer (Sunan Abi Dawud 1523). Most scholars include Surah al-Ikhlas with them, so most people recite all three.`}
        </p>
        <ArabicBlock text={IKHLAS_AR} />
        <TransliterationBlock text={IKHLAS_TR} />
        <TranslationBlock text={'"Say, \'He is Allah, [who is] One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent.\'" (Quran 112:1–4)'} />
        <ArabicBlock text={FALAQ_AR} />
        <TransliterationBlock text={FALAQ_TR} />
        <TranslationBlock text={'"Say, \'I seek refuge in the Lord of daybreak. From the evil of that which He created. And from the evil of darkness when it settles. And from the evil of the blowers in knots. And from the evil of an envier when he envies.\'" (Quran 113:1–5)'} />
        <ArabicBlock text={NAS_AR} />
        <TransliterationBlock text={NAS_TR} />
        <TranslationBlock text={'"Say, \'I seek refuge in the Lord of mankind. The Sovereign of mankind. The God of mankind. From the evil of the retreating whisperer. Who whispers [evil] into the breasts of mankind. From among the jinn and mankind.\'" (Quran 114:1–6)'} />
        <p>
          {`After Fajr and Maghrib, recite each of the three surahs `}
          <strong>three times</strong>
          {` instead of once (Sunan Abi Dawud 5082; Jami' at-Tirmidhi 3575 — "it will suffice you in all respects").`}
        </p>

        <h3 className="font-display text-2xl">9. Sa&apos;d&apos;s Five Refuges (once)</h3>
        <p>
          {`Mus'ab ibn Sa'd reported that his father, Sa'd ibn Abi Waqqas (may Allah be pleased with him), used to recommend these five statements, saying the Prophet (peace be upon him) said them (Sahih al-Bukhari 6370).`}
        </p>
        <ArabicBlock text={SAD_AR} />
        <TransliterationBlock text={SAD_TR} />
        <TranslationBlock text={'"O Allah, I seek refuge in You from miserliness, and I seek refuge in You from cowardice, and I seek refuge in You from being brought back to the worst stage of old age, and I seek refuge in You from the trials of this world, and I seek refuge in You from the punishment of the grave."'} />

        <h3 className="font-display text-2xl">10. Your Own Dua — Ask for What You Need</h3>
        <p>
          {`After the fixed adhkar, ask Allah for whatever you need, in any language. The Prophet (peace be upon him) was asked which supplication is most likely to be heard, and he said: "In the last part of the night, and at the end of the obligatory prayers" (Jami' at-Tirmidhi 3499, graded hasan by at-Tirmidhi).`}
        </p>
        <p>
          So five times a day, you are handed one of those moments. Ask for the small thing and the big thing, for your parents, for the
          person you keep thinking about, for the decision you are carrying. You do not need special words. Then stand up.
        </p>
      </section>

      <section id="tasbih-fatima" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Tasbih Fatima</h2>
        <p>
          Tasbih Fatima is the same three phrases from step 5 — SubhanAllah, Alhamdulillah, Allahu Akbar — in the form the Prophet (peace be
          upon him) taught his daughter Fatima (may Allah be pleased with her). It is the most-searched part of the post-prayer adhkar, and
          it deserves its own section, because its story, its counts, and its rewards are often told in a mixed-up way.
        </p>
        <h3 className="font-display text-2xl">The story: a servant, and something better</h3>
        <p>
          {`Fatima (may Allah be pleased with her) complained about the marks the hand-mill left on her hands from grinding flour. Some captives had been brought to the Prophet (peace be upon him), so she went to ask him for a servant — but she did not find him, and told A'ishah (may Allah be pleased with her) instead. When the Prophet (peace be upon him) came home, A'ishah told him Fatima had come. He went to Fatima and Ali (may Allah be pleased with them) after they had gone to bed. They started to get up, but he said, "Stay where you are." He sat between them — Ali said he could feel the coolness of the Prophet's feet on his chest — and said:`}
        </p>
        <blockquote className="rounded-3xl border border-[var(--line)] bg-[var(--band)] p-5 not-italic">
          <p className="ink leading-relaxed">
            {`"Shall I not teach you something better than what you asked for? When you go to your bed, say Allahu Akbar thirty-four times, Alhamdulillah thirty-three times, and SubhanAllah thirty-three times. That is better for you than a servant."`}
          </p>
          <p className="ink mt-3 leading-relaxed">
            {`— Sahih al-Bukhari 3705 (also 3113); Sahih Muslim 2727. Ali (may Allah be pleased with him) added: "I have never failed to recite it ever since." Somebody asked, "Even on the night of the battle of Siffin?" He said, "Not even on the night of Siffin."`}
          </p>
        </blockquote>
        <h3 className="font-display text-2xl">The counts — and why you see two versions</h3>
        <ScrollTable label="Tasbih Fatima counts" minClass="min-w-[48rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Form</th>
              <th scope="col" className={th}>Counts</th>
              <th scope="col" className={th}>When</th>
              <th scope="col" className={th}>Source</th>
            </tr>
          </thead>
          <tbody>
            {counts.map(([form, count, when, source]) => (
              <tr key={form}>
                <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>{form}</th>
                <td className={td}>{count}</td>
                <td className={td}>{when}</td>
                <td className={td}>{source}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <p>
          <strong>The honest answer to &quot;33 or 34?&quot;:</strong>
          {` both are authentic. The bedtime narration (Fatima's story) has 34 takbirs. The after-prayer narration in Muslim 597 has 33 of each plus the closing tahlil to make 100. Muslim 596 has 34 takbirs after prayer. Different narrations, same practice — use whichever form you learned; you are not doing it wrong either way.`}
        </p>
        <p>
          <strong>One detail to notice:</strong>
          {` in the bedtime narration, the Prophet (peace be upon him) lists the phrases in the order `}
          <em>takbir first</em>
          {` (Allahu Akbar 34, then Alhamdulillah 33, then SubhanAllah 33). In other narrations the order is `}
          <em>tasbih first</em>
          {` (SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34). The order is not fixed — the counts are what matter.`}
        </p>
        <h3 className="font-display text-2xl">Tasbih Fatima word by word</h3>
        <ScrollTable label="Tasbih Fatima word by word" minClass="min-w-[36rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Arabic</th>
              <th scope="col" className={th}>Transliteration</th>
              <th scope="col" className={th}>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {words.map(([arabic, roman, meaning]) => (
              <tr key={arabic}>
                <td className={`${td} font-arabic text-xl`} dir="rtl" lang="ar">{arabic}</td>
                <td className={td}>{roman}</td>
                <td className={td}>{meaning}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
        <h3 className="font-display text-2xl">The rewards the sources actually promise</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>&quot;A hundred on the tongue, a thousand in the balance.&quot;</strong>
            {` In another narration of the same story, the Prophet (peace be upon him) said the 33/33/34 makes "a hundred on the tongue and a thousand in the balance" (Musnad Ahmad 1250).`}
          </li>
          <li>
            <strong>Sins forgiven like the foam of the sea.</strong>
            {` For the after-prayer form (33/33/33 plus the tahlil to complete 100), the promise is forgiveness of sins, even if they are like the foam of the sea (Sahih Muslim 597).`}
          </li>
          <li>
            <strong>The short form still counts.</strong>
            {` The Prophet (peace be upon him) said there are two deeds that are easy and few people do: saying each of the three phrases ten times after every prayer, and saying them 33 times before sleep (Sunan Abi Dawud 5065; Jami' at-Tirmidhi 3410, graded sahih by al-Albani). If you are busy and cannot complete the full count, ten of each still earns the reward.`}
          </li>
        </ul>
        <h3 className="font-display text-2xl">Tasbih Fatima before sleeping</h3>
        <p>
          The story itself is a bedtime teaching: the Prophet (peace be upon him) taught it to Fatima and Ali for when they went to bed. So
          the same tasbih does double duty — after every prayer, and before sleep. Many people use it as their nightly dhikr before they
          sleep, exactly as the Prophet (peace be upon him) taught it.
        </p>
      </section>

      <section id="duas-after-fajr" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Duas After Fajr</h2>
        <p>Fajr has its own additions to the sequence above. After the Fajr salam, add these:</p>
        <h3 className="font-display text-2xl">1. The dua for beneficial knowledge (once)</h3>
        <p>
          {`Umm Salamah (may Allah be pleased with her) reported that when the Prophet (peace be upon him) performed the Fajr prayer, as soon as he said the salam he would say (Sunan Ibn Majah 925, graded sahih by al-Albani):`}
        </p>
        <ArabicBlock text={KNOWLEDGE_AR} />
        <TransliterationBlock text={KNOWLEDGE_TR} />
        <TranslationBlock text={'"O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds."'} />
        <p>Three requests that define a good day: what to learn, what to earn, and what to do with the time.</p>
        <h3 className="font-display text-2xl">2. The tahlil ten times (after Fajr — and Maghrib)</h3>
        <p>
          {`Abu Dharr (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Whoever says at the end of every Fajr prayer, while his feet are still folded, before speaking: 'None has the right to be worshipped but Allah, alone without partner, to Him belongs all that exists, and to Him is the praise, He gives life and causes death, and He is powerful over all things,' ten times — then ten good deeds shall be written for him, ten evil deeds shall be wiped away, ten degrees shall be raised up for him, and he shall be in security all that day from every disliked thing, and in protection from Shaytan, and no sin will meet him or destroy him that day, except for associating partners with Allah" (Jami' at-Tirmidhi 3474; at-Tirmidhi graded it hasan sahih gharib).`}
        </p>
        <ArabicBlock text={FAJR_TAHLIL_AR} />
        <TransliterationBlock text={FAJR_TAHLIL_TR} />
        <TranslationBlock text={'"There is no god but Allah alone, without partner. To Him belongs sovereignty and praise. He gives life and causes death, and He is powerful over all things."'} />
        <p>
          {`The same wording ten times after Maghrib is reported from 'Umarah ibn Shabib, with angels assigned to protect the reciter until morning and a reward like freeing ten slaves (Jami' at-Tirmidhi, graded hasan by at-Tirmidhi). Abu Ayyub al-Ansari (may Allah be pleased with him) reported the same ten-times tahlil as equal to freeing four slaves from the children of Isma'il (Jami' at-Tirmidhi 3553).`}
        </p>
        <h3 className="font-display text-2xl">3. The three Quls three times each</h3>
        <p>
          {`After Fajr and Maghrib, recite Surah al-Ikhlas, al-Falaq and an-Nas `}
          <strong>three times each</strong>
          {` instead of once. Abdullah ibn Khubayb (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Recite Surat al-Ikhlas, Surat al-Falaq and Surat an-Nas, three times at dawn and dusk. It will suffice you in all respects" (Sunan Abi Dawud 5082; Jami' at-Tirmidhi 3575).`}
        </p>
        <h3 className="font-display text-2xl">4. Asking for Paradise — three times, not seven</h3>
        <p>
          {`Anas (may Allah be pleased with him) reported that the Prophet (peace be upon him) said: "Whoever asks Allah for Paradise three times, Paradise will say, 'O Allah, admit him to Paradise.' Whoever seeks protection from the Fire three times, Hell will say, 'O Allah, protect him from the Fire'" (Jami' at-Tirmidhi 2572; Sunan Ibn Majah 4340 — graded sahih by al-Albani).`}
        </p>
        <ArabicBlock text={JANNAH_AR} />
        <TransliterationBlock text={JANNAH_TR} />
        <TranslationBlock text={'"O Allah, I ask You for Paradise, and I seek refuge in You from the Fire."'} />
        <p>
          <strong>A correction worth knowing:</strong>
          {` many websites list a dua "Allahumma ajirni min an-nar" (O Allah, protect me from the Fire) to be said `}
          <strong>seven times</strong>
          {` after Fajr and Maghrib, citing Sunan Abi Dawud 5079. That narration is `}
          <strong>not sahih</strong>
          {` — al-Albani graded it weak (as-Silsilah ad-Da'ifah 1624), and IslamQA's verdict is that it is not recommended to recite it as a fixed practice after Fajr and Maghrib. Asking for Paradise and refuge from the Fire is still good — do it with the authentic wording above, three times, at any time. See the `}
          <InPageLink href="#authenticity-notes">authenticity notes</InPageLink>
          {` for the full picture.`}
        </p>
      </section>

      <section id="quick-reference" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">What to Say After Prayer — Quick Reference</h2>
        <ScrollTable label="What to say after prayer" minClass="min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className={th}>Situation</th>
              <th scope="col" className={th}>What to say</th>
              <th scope="col" className={th}>Count</th>
            </tr>
          </thead>
          <tbody>
            {quick.map(([situation, what, count], index) => (
              <tr key={`${situation}-${index}`}>
                <td className={td}>{situation}</td>
                <td className={td}>{what}</td>
                <td className={td}>{count}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>

      <section id="mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Common Mistakes After Salah</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Leaving straight after the salam.</strong>
            {` The adhkar take about three minutes. The Prophet (peace be upon him) stayed seated after the prayer — the reward is in those minutes.`}
          </li>
          <li>
            <strong>Rushing the 33s.</strong>
            {` Counting fast without hearing the words turns dhikr into noise. Say each phrase clearly, at a pace where you can still hear yourself.`}
          </li>
          <li>
            <strong>Arguing over 33 or 34.</strong>
            {` Both forms are authentic (Muslim 596 and 597). Use the one you learned; neither is wrong.`}
          </li>
          <li>
            <strong>Treating the order as a fixed rule.</strong>
            {` Only the first step — Astaghfirullah, then Allahumma antas-salam — has a fixed place right after the salam. The rest is a well-worn path, not a law.`}
          </li>
          <li>
            <strong>Doing the adhkar before the sunnah prayer, or after — and worrying about it.</strong>
            {` Scholars differ. Many say: do the adhkar first, then pray the sunnah. The Hanafi school, followed in Turkey and much of South Asia, says: say only Allahumma antas-salam after Dhuhr, Maghrib and Isha, pray the sunnah, then complete the rest. This rests on A'ishah's report that the Prophet (peace be upon him) stayed seated after the salam only as long as it takes to say those words (Sahih Muslim 592). Either way is fine.`}
          </li>
          <li>
            <strong>Making a loud collective dua with raised hands after every prayer.</strong>
            {` The fixed adhkar are said individually. Scholars state that raising the hands together in a collective dua after the obligatory prayers is not from the Sunnah; making your own dua quietly, without raising the hands in congregation, is fine (see the FAQ below).`}
          </li>
          <li>
            <strong>Using weak narrations as if they were certain.</strong>
            {` The seven-times "ajirni" dua, the "way out of every distress" virtue for istighfar — both are weak (see below). The authentic adhkar need no weak support.`}
          </li>
        </ul>
      </section>

      <section id="authenticity-notes" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Authenticity Notes: What Is Strong, and What Is Not</h2>
        <p>
          A guide on this topic should be honest about its sources, because several popular post-prayer duas rest on weak narrations that
          other websites present without any grading. Here is the full picture:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Ayat al-Kursi after prayer — sahih, with a history.</strong>
            {` The hadith ("Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death") is recorded by an-Nasa'i (as-Sunan al-Kubra 9848) and Ibn Hibban. Ibn al-Jawzi once listed it among the fabricated reports, but Ibn Hajar answered that this was an oversight — the narrator was declared reliable by Yahya ibn Ma'in and al-Bukhari includes him in his Sahih — and al-Albani graded it sahih (as-Silsilah as-Sahihah 972). A `}
            <em>different</em>
            {` wording from at-Tabarani — that the reciter is "under Allah's care until the next prayer" — was graded weak by Ibn Hajar and al-Albani. We use the an-Nasa'i wording only.`}
          </li>
          <li>
            <strong>&quot;Allahumma ajirni min an-nar&quot; seven times — not sahih.</strong>
            {` Reported in Sunan Abi Dawud 5079 and Musnad Ahmad 17362. Al-Albani graded it weak (as-Silsilah ad-Da'ifah 1624). Imam an-Nawawi included it in al-Adhkar, and some scholars (e.g. Faraz Rabbani) say it has some weakness but is certainly not fabricated. The safe course: ask for Paradise and refuge from the Fire with the authentic wording (Tirmidhi 2572, three times), and do not treat the seven-times form as a fixed Sunnah.`}
          </li>
          <li>
            <strong>&quot;Whoever constantly seeks forgiveness, Allah will appoint for him a way out of every distress…&quot; — weak.</strong>
            {` Reported in Sunan Abi Dawud 1518, graded da'if by al-Albani. Several competitor sites quote it as the virtue of saying Astaghfirullah three times after prayer. The meaning is supported by the Quran (Surah Nuh 71:10–12), but the narration itself is weak, so we do not attach it to the post-prayer istighfar.`}
          </li>
          <li>
            <strong>The ten-times tahlil after Fajr — hasan, with a grading history.</strong>
            {` At-Tirmidhi graded it hasan sahih gharib (Tirmidhi 3474). Al-Albani first graded it weak, then retracted and graded it sahih (as-Silsilah as-Sahihah 114). We report both facts.`}
          </li>
          <li>
            <strong>The rest of this page is sahih.</strong>
            {` Every other dua in the sequence comes from Sahih al-Bukhari, Sahih Muslim, or a narration graded sahih by al-Albani — and the page says so next to each one.`}
          </li>
        </ul>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Frequently Asked Questions</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <FaqAnswer item={item} />
          </div>
        ))}
      </section>

      <section id="print" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Print or Save as PDF</h2>
        <p>
          There is no downloadable PDF file for this page — and no audio file (TasbihHub has no audio yet). To keep a copy, open this page
          in your browser and use <strong>Print → Save as PDF</strong> (or print it out). The page is laid out to print cleanly: the
          sequence, the Arabic, the transliteration and the translation, all in one place.
        </p>
      </section>

      <section id="related" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Related Duas on TasbihHub</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <TextLink href="/duas/sayyidul-istighfar">Sayyidul Istighfar — the master dua for forgiveness</TextLink>
            {` — the best dua for seeking forgiveness, with Arabic, transliteration, translation and a 7-day memorisation plan.`}
          </li>
          <li>
            <TextLink href="/duas/istikhara-dua">Dua Istikhara — how to pray Salat al-Istikhara</TextLink>
            {` — the dua for seeking Allah's guidance before a decision, with the full 5-step method and the dreams question answered.`}
          </li>
          <li>
            <TextLink href="/duas/dua-qunoot">Dua Qunoot</TextLink>
            {` — the dua of Witr, with both the Hasan and Hanafi wordings, Arabic, transliteration and translation.`}
          </li>
          <li>
            <TextLink href="/duas">All duas</TextLink>
            {` — the full duas hub.`}
          </li>
          <li>
            <TextLink href="/dhikr-after-salah">Dhikr after Salah counter</TextLink>
            {` — the interactive counter tool for practising the post-salah adhkar and Tasbih Fatima on the site.`}
          </li>
        </ul>
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">Sources</h2>
        <p>
          {`Every hadith and verse cited on this page, in one place. Check them yourself on `}
          <a href="https://sunnah.com" className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4" rel="noopener noreferrer" target="_blank">
            Sunnah.com
          </a>
          {` — the numbers below are the Sunnah.com reference numbers.`}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Sahih al-Bukhari 844 — al-Mughirah&apos;s tahlil after the obligatory prayer.</li>
          <li>Sahih al-Bukhari 841 — saying Allahu Akbar once after the salam (Ibn Abbas).</li>
          <li>Sahih al-Bukhari 3113; 3705 — Tasbih Fatima: Fatima asks for a servant, the Prophet teaches the tasbih (Ali: &quot;I never omitted it, not even on the night of Siffin&quot;).</li>
          <li>Sahih al-Bukhari 6370 — Sa&apos;d ibn Abi Waqqas&apos;s five refuges.</li>
          <li>Sahih Muslim 591, 592 — Astaghfirullah x3, then Allahumma antas-salam (Thawban); A&apos;ishah&apos;s report on the length of the sitting.</li>
          <li>Sahih Muslim 593 — al-Mughirah&apos;s tahlil (Muslim&apos;s numbering).</li>
          <li>Sahih Muslim 594 — the longer tahlil of Ibn az-Zubayr.</li>
          <li>Sahih Muslim 596 — the 33/33/34 tasbih variant.</li>
          <li>Sahih Muslim 597 — the 33/33/33 + tahlil to complete 100; &quot;sins forgiven, even if they are like the foam of the sea&quot; (Abu Hurayrah).</li>
          <li>Sahih Muslim 2727 — Tasbih Fatima (Muslim&apos;s numbering).</li>
          <li>Sahih Muslim 583 — Allahu Akbar once after the salam (Ibn Abbas, Muslim&apos;s numbering).</li>
          <li>Sunan Abi Dawud 1502 — counting tasbih on the fingers (Abdullah ibn Amr).</li>
          <li>Sunan Abi Dawud 1518 — &quot;way out of every distress&quot; istighfar narration — graded <strong>da&apos;if</strong> by al-Albani.</li>
          <li>Sunan Abi Dawud 1522 — the Mu&apos;adh dua (Allahumma a&apos;inni) — graded sahih by al-Albani.</li>
          <li>Sunan Abi Dawud 1523 — the three Quls after every prayer (Uqbah ibn Amir).</li>
          <li>Sunan Abi Dawud 5065 — the ten-times short form after prayer (Abdullah ibn Amr) — graded sahih by al-Albani.</li>
          <li>Sunan Abi Dawud 5079 — &quot;Allahumma ajirni min an-nar&quot; seven times — graded <strong>not sahih</strong> by al-Albani (as-Silsilah ad-Da&apos;ifah 1624).</li>
          <li>Sunan Abi Dawud 5082 — the three Quls three times at dawn and dusk — &quot;it will suffice you in all respects&quot; (Abdullah ibn Khubayb).</li>
          <li>Jami&apos; at-Tirmidhi 3410 — the ten-times short form (Tirmidhi&apos;s numbering).</li>
          <li>Jami&apos; at-Tirmidhi 3474 — the ten-times tahlil after Fajr (Abu Dharr) — graded hasan sahih gharib by at-Tirmidhi; al-Albani first graded it weak, then sahih (as-Silsilah as-Sahihah 114).</li>
          <li>Jami&apos; at-Tirmidhi 3499 — dua most likely to be heard: &quot;the last part of the night, and at the end of the obligatory prayers&quot; — graded hasan by at-Tirmidhi.</li>
          <li>Jami&apos; at-Tirmidhi 3553 — the ten-times tahlil equals freeing four slaves (Abu Ayyub al-Ansari).</li>
          <li>Jami&apos; at-Tirmidhi 3575 — the three Quls three times at dawn and dusk (Tirmidhi&apos;s numbering).</li>
          <li>Jami&apos; at-Tirmidhi 2572 — asking for Paradise three times; refuge from the Fire three times (Anas) — graded sahih by al-Albani.</li>
          <li>Sunan Ibn Majah 925 — the Fajr dua for beneficial knowledge (Umm Salamah) — graded sahih by al-Albani.</li>
          <li>Sunan Ibn Majah 4340 — asking for Paradise three times (Ibn Majah&apos;s numbering).</li>
          <li>Sunan an-Nasa&apos;i, as-Sunan al-Kubra 9848 — Ayat al-Kursi after every obligatory prayer (Abu Umamah) — graded sahih by al-Albani (as-Silsilah as-Sahihah 972). Also Ibn Hibban.</li>
          <li>Musnad Ahmad 1250 — Tasbih Fatima: &quot;a hundred on the tongue and a thousand in the balance.&quot;</li>
          <li>Musnad Ahmad 17362 — &quot;Allahumma ajirni min an-nar&quot; (Ahmad&apos;s numbering).</li>
          <li>Quran 2:255 — Ayat al-Kursi.</li>
          <li>Quran 112:1–4, 113:1–5, 114:1–6 — Surah al-Ikhlas, al-Falaq, an-Nas.</li>
          <li>Quran 71:10–12 — the meaning behind the istighfar narration (seek forgiveness and He will send down rain, wealth and children).</li>
          <li>IslamQA, answer 21976 — collective dua with raised hands after fard salah is not from the Sunnah (citing Fatawa al-Lajnah ad-Daimah 7/103–104); individual dua without raising the hands is fine.</li>
        </ul>
      </section>
      <p className="text-sm">
        <TextLink href="/duas">More duas</TextLink>
      </p>
    </PageShell>
  );
}
