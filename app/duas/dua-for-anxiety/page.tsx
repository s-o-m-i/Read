import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "./PrintPdfButton";

const title = "Dua for Anxiety: Arabic, Transliteration & Meaning";
const description = "Dua for anxiety in Arabic, transliteration and English translation — worry, stress, depression, fear, overthinking, hardship and peace of mind.";
const canonical = `${SITE_URL}/duas/dua-for-anxiety`;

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
    "question": "1. What is the dua for anxiety?",
    "answer": "The dua for anxiety is \"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayn, wa ghalabatir-rijal\" — \"O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from cowardice and miserliness, from being heavily in debt and from being overpowered by men.\" It is in Sahih al-Bukhari 6369, narrated by Anas ibn Malik, who said the Prophet ﷺ used to say it very often."
  },
  {
    "question": "2. What is the dua for anxiety and stress?",
    "answer": "The same dua — the hammi wal-hazan dua (Sahih al-Bukhari 6369) — is the dua for anxiety and stress, because hamm is worry about the future and hazan is grief about the past, and stress is usually one of the two. For sudden stress, add the distress dua: \"La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim\" (Bukhari 6346; Muslim 2730)."
  },
  {
    "question": "3. What is the dua for anxiety and depression?",
    "answer": "For anxiety and depression together, the 'abduk dua is the one the Prophet ﷺ taught with a promise: \"Allahumma inni 'abduk, ibnu 'abdika, ibnu amatika... an taj'alal-Qur'ana rabi'a qalbi, wa nura sadri, wa jala'a huzni, wa dhahaba hammi\" — \"make the Quran the spring of my heart, the light of my chest, the departure of my sorrow, and the release of my anxiety.\" (Musnad Ahmad 3712, sahih per al-Albani) Say it alongside the hammi wal-hazan dua (Bukhari 6369)."
  },
  {
    "question": "4. What is the dua for stress and anxiety?",
    "answer": "\"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) is the dua for stress and anxiety. For the feeling of being overwhelmed by everything at once, add \"Ya Hayyu ya Qayyum, bi rahmatika astaghith, aslih li sha'ni kullahu, wa la takilni ila nafsi tarfata 'ayn\" (Tirmidhi 3524, hasan)."
  },
  {
    "question": "5. What is the dua for fear and anxiety?",
    "answer": "For fear and anxiety, say \"Hasbunallahu wa ni'mal-wakil\" — \"Allah is sufficient for us, and He is the best Disposer of affairs.\" (Quran 3:173) It is what the believers said at Uhud when they were told to fear, and what Ibrahim said when he was thrown into the fire. (Sahih al-Bukhari 4563) For worry about something you cannot control, say \"La hawla wa la quwwata illa billah\" (Bukhari 4205; Muslim 2704)."
  },
  {
    "question": "6. What is the dua for anxiety and overthinking?",
    "answer": "For anxiety and overthinking, the bedtime routine is the practice: make wudu, lie on your right side, and say \"Allahumma aslamtu wajhi ilayka, wa fawwadtu amri ilayka...\" — \"I entrust my affairs to You\" — as your last words before sleep. (Sahih al-Bukhari 247) During the day, say the hammi wal-hazan dua (Bukhari 6369) when the thoughts start looping, and \"La hawla wa la quwwata illa billah\" when you catch yourself worrying about something you cannot fix."
  },
  {
    "question": "7. What is the dua for worry?",
    "answer": "The dua for worry is \"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) — hamm literally means worry, the heaviness about what might come. For worry about a specific task, say Musa's dua: \"Rabbish-rah li sadri, wa yassir li amri\" — \"My Lord, expand my chest for me, and ease my task for me.\" (Quran 20:25-26)"
  },
  {
    "question": "8. What is the dua for peace of mind?",
    "answer": "For peace of mind, the Quran gives the answer directly: \"Verily, in the remembrance of Allah do hearts find rest.\" (Quran 13:28) The duas for peace of mind are the hammi wal-hazan dua (Bukhari 6369), the Yunus dua (Quran 21:87), and the morning and evening adhkar — especially \"Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu, wa huwa Rabbul-'Arshil-'Azim\" (Quran 9:129). See our morning adhkar and evening adhkar pages."
  },
  {
    "question": "9. What is the dua for sadness?",
    "answer": "The dua for sadness is the hammi wal-hazan dua (Bukhari 6369) — hazan is sorrow about what has already happened — and the 'abduk dua (Musnad Ahmad 3712), which asks Allah to make the Quran \"the departure of my sorrow\". The Prophet ﷺ himself grieved: when his son Ibrahim died he said \"the eyes shed tears, and the heart grieves.\" (Bukhari 1303; Muslim 2315) Sadness is human, not a failure of faith."
  },
  {
    "question": "10. What is the dua for distress?",
    "answer": "The dua for distress is \"La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim.\" Ibn Abbas said the Prophet ﷺ used to say it at times of distress. (Sahih al-Bukhari 6346; Sahih Muslim 2730) It contains no request — only three affirmations of who Allah is — which is why it works in a panic: it puts something bigger next to the problem."
  },
  {
    "question": "11. What is the dua for hardship?",
    "answer": "The dua for hardship is the Yunus dua: \"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.\" (Quran 21:87) The Prophet ﷺ said no Muslim supplicates with it for anything, ever, except Allah responds to him. (Tirmidhi 3505) For hardship that needs ease, say Musa's dua \"Rabbish-rah li sadri, wa yassir li amri\" (Quran 20:25-26), and remember the promise: \"Surely with hardship comes ease.\" (Quran 94:5-6)"
  },
  {
    "question": "12. How to make dua for hardship?",
    "answer": "How to make dua for hardship: first, name the hardship to Allah in your own words — you do not need a special formula. Then say the duas the Prophet ﷺ taught for it: the Yunus dua (Quran 21:87), the hammi wal-hazan dua (Bukhari 6369), and \"Hasbunallahu wa ni'mal-wakil\" (Quran 3:173). Make dua in sujood, in the last third of the night, and after the obligatory prayers. And take the means: the Prophet ﷺ prayed when distressed (Abu Dawud 1319), and he said to seek treatment for illness (Abu Dawud 3855)."
  },
  {
    "question": "13. Does dua help anxiety?",
    "answer": "Dua helps anxiety the way the Quran describes it: \"Verily, in the remembrance of Allah do hearts find rest.\" (Quran 13:28) The Prophet ﷺ said the hammi wal-hazan dua very often — it was a daily practice, not a one-time fix. Dua does not replace treatment: if anxiety affects your daily life, speak to a doctor or a counsellor. Dua and treatment go together — you take the means, and you ask Allah for the result."
  },
  {
    "question": "14. What surah should I read for anxiety?",
    "answer": "For anxiety, read Surah al-Fatiha (the greatest surah, a healing for the heart), Ayat al-Kursi (Quran 2:255) for protection, the last two verses of al-Baqarah (2:285-286), Surah ad-Duha (93) — revealed when the Prophet ﷺ was distressed and the revelation had paused — and Surah ash-Sharh (94), which contains \"with hardship comes ease\". Read them slowly, with the translation, not as a race. (See our Ayat al-Kursi page for the full guide.)"
  },
  {
    "question": "15. Is anxiety a sign of weak faith?",
    "answer": "No. Anxiety is not a sign of weak faith. The Prophet ﷺ grieved deeply — the Year of Sorrow, the death of his son Ibrahim — and the Quran says \"Allah does not burden a soul beyond what it can bear\" (Quran 2:286), not \"believers never feel anxious\". Feeling anxious means you are human. What faith changes is where you take the feeling: to Allah, with the duas He taught, and to the help He made available — including doctors, counsellors and the people who love you."
  }
];

const toc = [
  {
    "id": "the-dua-for-anxiety-full-text",
    "label": "The Dua for Anxiety (Full Text)"
  },
  {
    "id": "the-dua-for-grief-and-depression-allahumma-inni-abduk",
    "label": "The Dua for Grief and Depression — \"Allahumma Inni 'Abduk\""
  },
  {
    "id": "the-dua-of-yunus-for-when-you-feel-trapped",
    "label": "The Dua of Yunus — For When You Feel Trapped"
  },
  {
    "id": "the-dua-for-distress-la-ilaha-illallahu-al-azimul-halim",
    "label": "The Dua for Distress — \"La Ilaha Illallahu al-'Azimul-Halim\""
  },
  {
    "id": "ya-hayyu-ya-qayyum-the-dua-for-when-you-are-overwhelmed",
    "label": "\"Ya Hayyu Ya Qayyum\" — The Dua for When You Are Overwhelmed"
  },
  {
    "id": "hasbunallahu-wa-nimal-wakil-the-dua-for-fear",
    "label": "\"Hasbunallahu Wa Ni'mal-Wakil\" — The Dua for Fear"
  },
  {
    "id": "the-dua-for-ease-rabbish-rah-li-sadri",
    "label": "The Dua for Ease — \"Rabbish-Rah Li Sadri\""
  },
  {
    "id": "when-anxiety-keeps-you-up-at-night-the-bedtime-routine",
    "label": "When Anxiety Keeps You Up at Night — The Bedtime Routine"
  },
  {
    "id": "anxiety-is-not-a-lack-of-faith",
    "label": "Anxiety Is Not a Lack of Faith"
  },
  {
    "id": "all-the-duas-at-a-glance",
    "label": "All the Duas at a Glance"
  },
  {
    "id": "a-7-day-plan-for-anxiety",
    "label": "A 7-Day Plan for Anxiety"
  },
  {
    "id": "common-mistakes-about-the-dua-for-anxiety",
    "label": "Common Mistakes About the Dua for Anxiety"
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

export default function DuaForAnxietyPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Anxiety" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Anxiety: The Complete Guide to Duas for Worry, Stress, Fear & Depression"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman. Every dua on this page is quoted with its exact source — the Quran by surah and verse, or the hadith by book and number — and every grading is named with the scholar who gave it."}</em></p>
        <p>{"The dua for anxiety is "}<strong>{"\"Allahumma inni a'udhu bika minal-hammi wal-hazan\""}</strong>{" — \"O Allah, I seek refuge in You from worry and grief.\" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used to say it very often, and it is in Sahih al-Bukhari (6369). It covers both directions of the anxious mind: worry about what might come, and grief over what has already happened. This guide gives you that dua in Arabic, transliteration and English translation, a word-by-word breakdown, and the other duas the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught for distress, fear, sadness and hardship — plus what to do when anxiety keeps you up at night, and an honest word about faith, anxiety and getting help."}</p>
        <p className="leading-[1.7]"><em>{"This page is about duas, not medicine. If anxiety is affecting your daily life — your sleep, your work, your appetite, your relationships — speak to a doctor or a counsellor. Dua and treatment go together; the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" sent the sick to treatment, and seeking help is not a lack of trust in Allah."}</em></p>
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
      <section id="the-dua-for-anxiety-full-text" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Anxiety (Full Text)"}</h2>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ"} />
        <TransliterationBlock text={"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayn, wa ghalabatir-rijal."} />
        <p>{"\"O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from cowardice and miserliness, from being heavily in debt and from being overpowered by men.\""}</p>
        <p><strong>{"Source:"}</strong>{" Anas ibn Malik (may Allah be pleased with him) said the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used to say this — very often. (Sahih al-Bukhari 6369)"}</p>
        <p>{"Two words carry the weight for an anxious mind. "}<em>{"Hamm"}</em>{" (worry) is about what might come — the future, the thing you cannot control and cannot stop thinking about. "}<em>{"Hazan"}</em>{" (grief) is about what has already happened — the loss, the mistake, the thing you cannot undo. The dua names both first, because anxiety lives in both directions at once: dreading tomorrow and regretting yesterday. Then it names the six things that feed them: incapacity and laziness (the feeling that you cannot act), cowardice and miserliness (the fear of losing what you have), crushing debt and being overpowered by other people (the pressures that close in on you from outside). Eight burdens, one short dua, and the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said it very often — not only in crises, but as a regular part of his day. That is the point: do not save it for the worst nights. Say it morning and evening, and it becomes a habit that is already there when the worst night comes."}</p>
        <h3 className="font-display text-2xl">{"Dua for Anxiety — Word by Word"}</h3>
        <ScrollTable label={"The Dua for Anxiety (Full Text)"} minClass="min-w-[40rem]">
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
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"أَعُوذُ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"بِكَ"}</span></td>
              <td className={td}>{"a'udhu bika"}</td>
              <td className={td}>{"I seek refuge in You"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"مِنَ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الْهَمِّ"}</span></td>
              <td className={td}>{"minal-hammi"}</td>
              <td className={td}>{"from worry (about the future)"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْحَزَنِ"}</span></td>
              <td className={td}>{"wal-hazan"}</td>
              <td className={td}>{"and grief (about the past)"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْعَجْزِ"}</span></td>
              <td className={td}>{"wal-'ajz"}</td>
              <td className={td}>{"and incapacity"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْكَسَلِ"}</span></td>
              <td className={td}>{"wal-kasal"}</td>
              <td className={td}>{"and laziness"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْجُبْنِ"}</span></td>
              <td className={td}>{"wal-jubn"}</td>
              <td className={td}>{"and cowardice"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَالْبُخْلِ"}</span></td>
              <td className={td}>{"wal-bukhl"}</td>
              <td className={td}>{"and miserliness"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَضَلَعِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الدَّيْنِ"}</span></td>
              <td className={td}>{"wa dala'id-dayn"}</td>
              <td className={td}>{"and the heavy burden of debt"}</td>
            </tr>
            <tr>
              <td className={td}><span className="font-arabic" dir="rtl" lang="ar">{"وَغَلَبَةِ"}</span>{" "}<span className="font-arabic" dir="rtl" lang="ar">{"الرِّجَالِ"}</span></td>
              <td className={td}>{"wa ghalabatir-rijal"}</td>
              <td className={td}>{"and being overpowered by men"}</td>
            </tr>
          </tbody>
        </ScrollTable>
        <p>{"\"Seeking refuge\" is not the same as \"removing the problem\". The dua does not ask Allah to cancel the debt, the exam, the illness or the difficult person. It asks for refuge "}<em>{"from"}</em>{" the weight of them — from the worry and grief they plant in the chest. That is why it works for anxiety specifically: it names the feeling, not the circumstance."}</p>
      </section>
      <section id="the-dua-for-grief-and-depression-allahumma-inni-abduk" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Grief and Depression — \"Allahumma Inni 'Abduk\""}</h2>
        <p>{"When worry weighs heavily and turns into grief, there is a longer dua — the dua of the servant. A man who is afflicted with distress or grief and says it will have his distress removed and his grief replaced with joy:"}</p>
        <ArabicBlock text={"اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي"} />
        <TransliterationBlock text={"Allahumma inni 'abduk, ibnu 'abdika, ibnu amatika, nasiyati bi yadika, madin fiyya hukmuka, 'adlun fiyya qada'uk, as'aluka bi kulli ismin huwa laka, sammayta bihi nafsaka, aw anzaltahu fi kitabika, aw 'allamtahu ahadan min khalqika, awista'tharta bihi fi 'ilmil-ghaybi 'indak, an taj'alal-Qur'ana rabi'a qalbi, wa nura sadri, wa jala'a huzni, wa dhahaba hammi."} />
        <p>{"\"O Allah, I am Your servant, son of Your servant, son of Your maidservant, my forelock is in Your hand, Your command over me is forever executed and Your decree over me is just. I ask You by every name belonging to You which You named Yourself with, or revealed in Your Book, or You taught to any of Your creation, or You have preserved in the knowledge of the unseen with You, that You make the Quran the spring of my heart, the light of my chest, the departure of my sorrow, and the release of my anxiety.\""}</p>
        <p><strong>{"Source:"}</strong>{" Musnad Ahmad 3712 — sahih per al-Albani. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"No one is afflicted with distress or grief and says this except that Allah removes his distress and replaces his grief with joy.\""}</p>
        <p>{"The dua works in three movements. First, surrender: \"I am Your servant, my forelock is in Your hand\" — you are not in control, and admitting it is the relief. Second, asking by all of Allah's names — the ones He named Himself with, revealed in His Book, taught to any of His creation, or kept in the knowledge of the unseen. Third, the request itself: make the Quran the spring of my heart, the light of my chest, the departure of my sorrow, the release of my anxiety. "}<em>{"Rabi'a qalbi"}</em>{" — \"the spring of my heart\" — is a picture of rain falling on dry land and bringing it back to life. That is what the dua asks for: not that the problem disappears, but that the heart comes back to life inside it."}</p>
      </section>
      <section id="the-dua-of-yunus-for-when-you-feel-trapped" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua of Yunus — For When You Feel Trapped"}</h2>
        <p>{"The Prophet Yunus (peace be upon him) called out from the belly of the whale, in three layers of darkness — the darkness of the night, the darkness of the sea, and the darkness of the whale's belly. His dua was one line:"}</p>
        <ArabicBlock text={"لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ"} />
        <TransliterationBlock text={"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin."} />
        <p>{"\"There is no god worthy of worship except You. Glory be to You. Indeed, I have been of the wrongdoers.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 21:87. And the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said: \"The supplication of Dhun-Nun (Yunus) when he supplicated while in the belly of the whale was: 'La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.' So indeed, no Muslim supplicates with it for anything, ever, except Allah responds to him.\" (Jami at-Tirmidhi 3505 — sahih per al-Albani; hasan per Ibn Hajar)"}</p>
        <p>{"Three parts, each one doing a different job. "}<em>{"La ilaha illa anta"}</em>{" — only You can help me. "}<em>{"Subhanaka"}</em>{" — You are free of any fault, even while I am in hardship. "}<em>{"Inni kuntu minaz-zalimin"}</em>{" — I admit my own wrong, instead of blaming anyone else. The Quran adds the ending: \"So We answered him and delivered him from distress; and thus do We deliver the believers.\" (Quran 21:88) The deliverance is not only for Yunus. The verse says \"thus do We deliver the believers\" — the same dua, the same answer. When anxiety makes you feel trapped — in a situation, in a thought, in a room you cannot leave — this is the dua for it. Say it slowly, and say it for anything: the hadith says \"for anything, ever\"."}</p>
      </section>
      <section id="the-dua-for-distress-la-ilaha-illallahu-al-azimul-halim" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Distress — \"La Ilaha Illallahu al-'Azimul-Halim\""}</h2>
        <p>{"When distress hits suddenly — the bad news, the panic, the moment the chest tightens — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" had a dua for it:"}</p>
        <ArabicBlock text={"لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ"} />
        <TransliterationBlock text={"La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim."} />
        <p>{"\"There is no god worthy of worship except Allah, the Magnificent, the Forbearing. There is no god worthy of worship except Allah, the Lord of the Mighty Throne. There is no god worthy of worship except Allah, the Lord of the heavens, the Lord of the earth, and the Lord of the Noble Throne.\""}</p>
        <p><strong>{"Source:"}</strong>{" Ibn Abbas (may Allah be pleased with him) said the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used to say this at times of distress. (Sahih al-Bukhari 6346; Sahih Muslim 2730)"}</p>
        <p>{"Notice what the dua does not contain. There is no request in it at all — no \"remove this\", no \"give me that\". It is three affirmations of who Allah is: Magnificent and Forbearing, Lord of the Mighty Throne, Lord of the heavens and the earth. In a moment of panic, the mind shrinks the world down to one problem. This dua widens it back out: the One you are calling on is greater than the problem, and He is Forbearing — He does not rush to punish. That is why it is the dua for distress ("}<em>{"karb"}</em>{"): it does not argue with the feeling, it puts something bigger next to it."}</p>
      </section>
      <section id="ya-hayyu-ya-qayyum-the-dua-for-when-you-are-overwhelmed" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"\"Ya Hayyu Ya Qayyum\" — The Dua for When You Are Overwhelmed"}</h2>
        <p>{"When the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" was afflicted with a stressful trial, he would say:"}</p>
        <ArabicBlock text={"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ"} />
        <TransliterationBlock text={"Ya Hayyu ya Qayyum, bi rahmatika astaghith, aslih li sha'ni kullahu, wa la takilni ila nafsi tarfata 'ayn."} />
        <p>{"\"O Ever-Living, O Sustainer of all, by Your mercy I seek help. Set all my affairs right, and do not leave me to myself for the blink of an eye.\""}</p>
        <p><strong>{"Source:"}</strong>{" Jami at-Tirmidhi 3524 — hasan per al-Albani. (The full form, with \"aslih li sha'ni kullahu, wa la takilni ila nafsi tarfata 'ayn\", is the wording in Hisnul Muslim.)"}</p>
        <p>{"This is the dua for the moment you feel you cannot cope — not one problem, but "}<em>{"all"}</em>{" of them at once. \"Set all my affairs right\" — not one affair, all of them. And \"do not leave me to myself for the blink of an eye\" — because the anxious mind, left to itself for even a blink, starts spiralling. The dua asks for exactly what anxiety takes away: the feeling that someone else is holding the affairs, so you do not have to hold them all yourself."}</p>
      </section>
      <section id="hasbunallahu-wa-nimal-wakil-the-dua-for-fear" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"\"Hasbunallahu Wa Ni'mal-Wakil\" — The Dua for Fear"}</h2>
        <ArabicBlock text={"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ"} />
        <TransliterationBlock text={"Hasbunallahu wa ni'mal-wakil."} />
        <p>{"\"Allah is sufficient for us, and He is the best Disposer of affairs.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 3:173."}</p>
        <p>{"This is the verse the believers said at Uhud, when they were told \"the people have gathered against you, so fear them\" — and their faith only increased. And it is the words Ibrahim (peace be upon him) said when he was thrown into the fire. (Sahih al-Bukhari 4563) "}<em>{"Hasbunallahu"}</em>{" — \"Allah is sufficient for us\" — is the shortest answer to fear. Not \"I am strong enough\", not \"it will be fine\", but \"He is enough\". Say it when the fear is about a person, a result, a diagnosis, a decision: Allah is sufficient, and He is the best disposer of affairs. The affairs are His to dispose of, not yours to control."}</p>
        <h3 className="font-display text-2xl">{"\"La Hawla Wa La Quwwata Illa Billah\" — The Dua for Worry"}</h3>
        <ArabicBlock text={"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"} />
        <TransliterationBlock text={"La hawla wa la quwwata illa billah."} />
        <p>{"\"There is no power and no strength except with Allah.\""}</p>
        <p><strong>{"Source:"}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said it is one of the treasures of Paradise. (Sahih al-Bukhari 4205; Sahih Muslim 2704)"}</p>
        <p>{"Worry is, at its root, a feeling of powerlessness — something is happening that you cannot control, and your mind keeps rehearsing it. "}<em>{"La hawla wa la quwwata illa billah"}</em>{" names that feeling honestly: there is no power to change things and no strength to bear them except with Allah. It is the dua for the moment you catch yourself worrying about something you cannot fix. Say it, and the worry has somewhere to go."}</p>
      </section>
      <section id="the-dua-for-ease-rabbish-rah-li-sadri" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Dua for Ease — \"Rabbish-Rah Li Sadri\""}</h2>
        <p>{"When the task in front of you feels too big — the exam, the interview, the conversation you are dreading, the decision you cannot make — Musa (peace be upon him) made this dua before facing Pharaoh:"}</p>
        <ArabicBlock text={"رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي"} />
        <TransliterationBlock text={"Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli."} />
        <p>{"\"My Lord, expand my chest for me, and ease my task for me, and untie the knot from my tongue, that they may understand my speech.\""}</p>
        <p><strong>{"Source:"}</strong>{" Quran 20:25-28."}</p>
        <p><em>{"Sharh as-sadr"}</em>{" — \"expand my chest\" — is the opposite of the tight chest of anxiety. The Quran uses the same picture elsewhere: \"Is he whose chest Allah has expanded for Islam not upon light from his Lord?\" (Quran 39:22) And the promise that follows hardship: \"So, surely with hardship comes ease. Surely with that hardship comes ease.\" (Quran 94:5-6) — the ease is mentioned twice, the hardship once. And the verse for the restless heart: \"Verily, in the remembrance of Allah do hearts find rest.\" (Quran 13:28) These are not slogans. They are the Quran's own answer to the anxious mind: the chest can be expanded, the task can be eased, and the heart finds rest in dhikr."}</p>
      </section>
      <section id="when-anxiety-keeps-you-up-at-night-the-bedtime-routine" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"When Anxiety Keeps You Up at Night — The Bedtime Routine"}</h2>
        <p>{"Anxiety is worst at night, when there is nothing to distract the mind. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught a bedtime routine for exactly that — not a dua only, but a routine for the body:"}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>{"Make wudu, as for prayer."}</li>
          <li>{"Lie down on your right side."}</li>
          <li>{"Say: \"Allahumma aslamtu wajhi ilayka, wa fawwadtu amri ilayka, wa alja'tu zahri ilayka, raghbatan wa rahbatan ilayka. La malja'a wa la manja minka illa ilayka. Allahumma amantu bikitabikal-ladhi anzalta, wa binabiyyikal-ladhi arsalta.\" — \"O Allah, I surrender my face to You, and I entrust my affairs to You, and I depend on You for Your blessings, both with hope and fear of You. There is no fleeing from You, and no place of protection except with You. O Allah, I believe in Your Book which You have revealed, and in Your Prophet whom You have sent.\""}</li>
          <li>{"Let those words be the last thing you say before sleep."}</li>
        </ol>
        <p><strong>{"Source:"}</strong>{" Al-Bara ibn Azib (may Allah be pleased with him) — Sahih al-Bukhari 247."}</p>
        <p>{"The routine is the point: wudu cools the body, lying on the right side settles it, and the words hand every affair over — \"I entrust my affairs to You\" — so the mind does not have to carry them into sleep. If overthinking is your main problem, this is the practice for it. (For the full bedtime guide — the three Quls, Ayat al-Kursi, the last two verses of al-Baqarah, Tasbih Fatima — see our "}<TextLink href="/duas/dua-for-sleeping">{"dua for sleeping"}</TextLink>{" page.)"}</p>
        <p>{"And when something distressed him in the day, the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" would pray. (Sunan Abi Dawud 1319 — hasan per al-Albani) The Quran gives the same instruction: \"Seek help through patience and prayer.\" (Quran 2:45) Prayer is not an escape from the problem; it is where you put the problem down for a few minutes and pick up something steadier."}</p>
      </section>
      <section id="anxiety-is-not-a-lack-of-faith" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Anxiety Is Not a Lack of Faith"}</h2>
        <p>{"This matters, and it is said too rarely on dua pages: anxiety is not a sign of weak iman. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" himself grieved deeply. The year he lost his wife Khadijah and his uncle Abu Talib is called the Year of Sorrow. When his infant son Ibrahim died, he held him and said: \"The eyes shed tears, and the heart grieves, but we do not say except what pleases our Lord.\" (Sahih al-Bukhari 1303; Sahih Muslim 2315) Grief, fear, worry — these are human, and the best of humans felt them. The Quran does not say \"believers never feel anxious\". It says \"Allah does not burden a soul beyond what it can bear\" (Quran 2:286), and \"do not despair of the mercy of Allah\" (Quran 39:53)."}</p>
        <p>{"So do not let anyone tell you — including yourself — that your anxiety means your faith is broken. It means you are human, and the duas above are the tools the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" gave humans for exactly this. And they are not the only tools. Dua and treatment go together. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" sent the sick to treatment, and he said: \"Seek treatment, for Allah has not created a disease except that He has created its cure.\" (Sunan Abi Dawud 3855 — sahih per al-Albani) If anxiety is affecting your daily life, speaking to a doctor or a counsellor is not a failure of tawakkul. It is part of it — you take the means, and you ask Allah for the result."}</p>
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
              <td className={td}>{"Allahumma inni a'udhu bika minal-hammi wal-hazan..."}</td>
              <td className={td}>{"Worry, grief, anxiety — morning and evening, and whenever worry rises"}</td>
              <td className={td}>{"Sahih al-Bukhari 6369"}</td>
            </tr>
            <tr>
              <td className={td}>{"Allahumma inni 'abduk..."}</td>
              <td className={td}>{"Deep grief and depression — when sorrow weighs heavily"}</td>
              <td className={td}>{"Musnad Ahmad 3712"}</td>
            </tr>
            <tr>
              <td className={td}>{"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin"}</td>
              <td className={td}>{"Feeling trapped, any need at all"}</td>
              <td className={td}>{"Quran 21:87; Tirmidhi 3505"}</td>
            </tr>
            <tr>
              <td className={td}>{"La ilaha illallahu al-'Azimul-Halim..."}</td>
              <td className={td}>{"Sudden distress, panic, bad news"}</td>
              <td className={td}>{"Bukhari 6346; Muslim 2730"}</td>
            </tr>
            <tr>
              <td className={td}>{"Ya Hayyu ya Qayyum, bi rahmatika astaghith..."}</td>
              <td className={td}>{"Feeling overwhelmed, when everything comes at once"}</td>
              <td className={td}>{"Tirmidhi 3524"}</td>
            </tr>
            <tr>
              <td className={td}>{"Hasbunallahu wa ni'mal-wakil"}</td>
              <td className={td}>{"Fear — of a person, a result, a decision"}</td>
              <td className={td}>{"Quran 3:173"}</td>
            </tr>
            <tr>
              <td className={td}>{"La hawla wa la quwwata illa billah"}</td>
              <td className={td}>{"Worry about something you cannot control"}</td>
              <td className={td}>{"Bukhari 4205; Muslim 2704"}</td>
            </tr>
            <tr>
              <td className={td}>{"Rabbish-rah li sadri, wa yassir li amri"}</td>
              <td className={td}>{"A task that feels too big — exam, interview, hard conversation"}</td>
              <td className={td}>{"Quran 20:25-28"}</td>
            </tr>
          </tbody>
        </ScrollTable>
      </section>
      <section id="a-7-day-plan-for-anxiety" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"A 7-Day Plan for Anxiety"}</h2>
        <p>{"One dua a day, built slowly, so it stays. Do not try to memorise everything at once."}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Day 1 — The main dua."}</strong>{" Memorise \"Allahumma inni a'udhu bika minal-hammi wal-hazan\" — just the first line. Say it when worry rises today."}</li>
          <li><strong>{"Day 2 — Morning and evening."}</strong>{" Say the full hammi wal-hazan dua after Fajr and after Asr. Add it to your "}<TextLink href="/adhkar/morning-adhkar">{"morning and evening adhkar"}</TextLink>{"."}</li>
          <li><strong>{"Day 3 — The Yunus dua."}</strong>{" Memorise \"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.\" Say it ten times after any prayer today."}</li>
          <li><strong>{"Day 4 — The distress dua."}</strong>{" Memorise \"La ilaha illallahu al-'Azimul-Halim...\" Say it the next time bad news or panic hits."}</li>
          <li><strong>{"Day 5 — Ya Hayyu ya Qayyum."}</strong>{" Memorise it and say it when everything comes at once."}</li>
          <li><strong>{"Day 6 — The night routine."}</strong>{" Tonight, make wudu, lie on your right side, and say the bedtime surrender dua (Bukhari 247) as your last words. See our "}<TextLink href="/duas/dua-for-sleeping">{"dua for sleeping"}</TextLink>{" page for the full routine."}</li>
          <li><strong>{"Day 7 — The full set."}</strong>{" Say the hammi wal-hazan dua morning and evening, the Yunus dua after prayers, and the bedtime routine at night. Keep the set going for a month — the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said the main dua very often, not once."}</li>
        </ul>
      </section>
      <section id="common-mistakes-about-the-dua-for-anxiety" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Common Mistakes About the Dua for Anxiety"}</h2>
        <p><strong>{"1. The \"dua for depression\" with no source."}</strong>{" The most-visited page for this topic prints \"Allahumma akhrijni minadh-dhulumati ilan-nur\" (\"O Allah, take me out of darkness and into the light\") as the dua for depression, labelled only \"[Practiced Du'a]\". It is not a hadith, and it has no source in any hadith book. It is a sentence someone wrote, not a dua the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught. The authentic duas for depression and sadness are the hammi wal-hazan dua (Bukhari 6369) and the 'abduk dua (Ahmad 3712). Do not say a made-up wording when an authentic one exists."}</p>
        <p><strong>{"2. The Abu Umamah version, taught as if it were authentic."}</strong>{" A popular story says the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" found Abu Umamah sitting in the mosque weighed down with worries and debts, and taught him words to say morning and evening: \"Allahumma inni a'udhu bika minal-hammi wal-hazan, wa a'udhu bika minal-'ajzi wal-kasal, wa a'udhu bika minal-jubni wal-bukhl, wa a'udhu bika min ghalabatid-dayni wa qahrir-rijal\" — with the promise that Allah would remove his care and settle his debt. The narration is in Sunan Abi Dawud 1555, and it is "}<strong>{"weak (da'if)"}</strong>{" — graded weak by al-Albani, Shu'ayb al-Arna'ut and others. The wording is close to the Bukhari dua, but the story and the promise are not established. Say the Bukhari wording (6369) instead — it is the same dua, from a sound chain, without the weak promise attached."}</p>
        <p><strong>{"3. Thinking anxiety means weak faith."}</strong>{" Covered above, but it bears repeating because it is the most damaging mistake: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" grieved, and the Quran promises ease with hardship, not the absence of hardship. Do not add guilt to anxiety."}</p>
        <p><strong>{"4. Expecting one recitation to \"cure\" anxiety."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said the hammi wal-hazan dua "}<em>{"very often"}</em>{". Dua is a practice, not a pill. Say it daily, morning and evening, and let it work slowly — the way the Quran describes the heart finding rest in dhikr, not in one verse."}</p>
        <p><strong>{"5. Saying the duas but skipping the actions."}</strong>{" The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed when distressed, made wudu before sleep, and took the means for every problem. The duas are the heart of the answer, not a reason to avoid sleep, food, exercise, talking to someone, or medical help."}</p>
        <p><strong>{"6. Repeating a dua a fixed number of times with no source."}</strong>{" There is no authentic count for the hammi wal-hazan dua, the Yunus dua or the distress dua. Say them as much as you need to — morning and evening, after prayers, when worry rises. If a post tells you \"say it 313 times\" or \"say it 70 times for anxiety\", ask for the source. There is none."}</p>
      </section>
      <section id="authenticity-grading-what-is-sound-and-what-is-not" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Authenticity & Grading — What Is Sound and What Is Not"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Sahih (authentic):"}</strong>{" the hammi wal-hazan dua (Sahih al-Bukhari 6369, narrated by Anas ibn Malik); the distress dua (Sahih al-Bukhari 6346; Sahih Muslim 2730, narrated by Ibn Abbas); the Yunus dua (Quran 21:87; Jami at-Tirmidhi 3505 — sahih per al-Albani, hasan per Ibn Hajar); the 'abduk dua (Musnad Ahmad 3712 — sahih per al-Albani); \"La hawla wa la quwwata illa billah\" as a treasure of Paradise (Sahih al-Bukhari 4205; Sahih Muslim 2704); the bedtime routine (Sahih al-Bukhari 247); the Prophet's grief at Ibrahim's death (Sahih al-Bukhari 1303; Sahih Muslim 2315); \"Seek treatment\" (Sunan Abi Dawud 3855 — sahih per al-Albani); Hasbunallahu said by Ibrahim (Sahih al-Bukhari 4563)."}</li>
          <li><strong>{"Hasan (good):"}</strong>{" \"Ya Hayyu ya Qayyum, bi rahmatika astaghith\" (Jami at-Tirmidhi 3524 — hasan per al-Albani); \"when something distressed him, he would pray\" (Sunan Abi Dawud 1319 — hasan per al-Albani)."}</li>
          <li><strong>{"Da'if (weak):"}</strong>{" the Abu Umamah story and its morning-and-evening promise (Sunan Abi Dawud 1555 — da'if per al-Albani and Shu'ayb al-Arna'ut). Shown here so you know it is weak, not so you will rely on it."}</li>
          <li><strong>{"No source:"}</strong>{" \"Allahumma akhrijni minadh-dhulumati ilan-nur\" as a dua for depression — not found in any hadith book. Do not attribute it to the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{"."}</li>
        </ul>
      </section>
      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        <h3 className="font-display text-2xl">{"1. What is the dua for anxiety?"}</h3>
        <p>{"The dua for anxiety is \"Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayn, wa ghalabatir-rijal\" — \"O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from cowardice and miserliness, from being heavily in debt and from being overpowered by men.\" It is in Sahih al-Bukhari 6369, narrated by Anas ibn Malik, who said the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used to say it very often."}</p>
        <h3 className="font-display text-2xl">{"2. What is the dua for anxiety and stress?"}</h3>
        <p>{"The same dua — the hammi wal-hazan dua (Sahih al-Bukhari 6369) — is the dua for anxiety and stress, because "}<em>{"hamm"}</em>{" is worry about the future and "}<em>{"hazan"}</em>{" is grief about the past, and stress is usually one of the two. For sudden stress, add the distress dua: \"La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim\" (Bukhari 6346; Muslim 2730)."}</p>
        <h3 className="font-display text-2xl">{"3. What is the dua for anxiety and depression?"}</h3>
        <p>{"For anxiety and depression together, the 'abduk dua is the one the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught with a promise: \"Allahumma inni 'abduk, ibnu 'abdika, ibnu amatika... an taj'alal-Qur'ana rabi'a qalbi, wa nura sadri, wa jala'a huzni, wa dhahaba hammi\" — \"make the Quran the spring of my heart, the light of my chest, the departure of my sorrow, and the release of my anxiety.\" (Musnad Ahmad 3712, sahih per al-Albani) Say it alongside the hammi wal-hazan dua (Bukhari 6369)."}</p>
        <h3 className="font-display text-2xl">{"4. What is the dua for stress and anxiety?"}</h3>
        <p>{"\"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) is the dua for stress and anxiety. For the feeling of being overwhelmed by everything at once, add \"Ya Hayyu ya Qayyum, bi rahmatika astaghith, aslih li sha'ni kullahu, wa la takilni ila nafsi tarfata 'ayn\" (Tirmidhi 3524, hasan)."}</p>
        <h3 className="font-display text-2xl">{"5. What is the dua for fear and anxiety?"}</h3>
        <p>{"For fear and anxiety, say \"Hasbunallahu wa ni'mal-wakil\" — \"Allah is sufficient for us, and He is the best Disposer of affairs.\" (Quran 3:173) It is what the believers said at Uhud when they were told to fear, and what Ibrahim said when he was thrown into the fire. (Sahih al-Bukhari 4563) For worry about something you cannot control, say \"La hawla wa la quwwata illa billah\" (Bukhari 4205; Muslim 2704)."}</p>
        <h3 className="font-display text-2xl">{"6. What is the dua for anxiety and overthinking?"}</h3>
        <p>{"For anxiety and overthinking, the bedtime routine is the practice: make wudu, lie on your right side, and say \"Allahumma aslamtu wajhi ilayka, wa fawwadtu amri ilayka...\" — \"I entrust my affairs to You\" — as your last words before sleep. (Sahih al-Bukhari 247) During the day, say the hammi wal-hazan dua (Bukhari 6369) when the thoughts start looping, and \"La hawla wa la quwwata illa billah\" when you catch yourself worrying about something you cannot fix."}</p>
        <h3 className="font-display text-2xl">{"7. What is the dua for worry?"}</h3>
        <p>{"The dua for worry is \"Allahumma inni a'udhu bika minal-hammi wal-hazan\" (Bukhari 6369) — "}<em>{"hamm"}</em>{" literally means worry, the heaviness about what might come. For worry about a specific task, say Musa's dua: \"Rabbish-rah li sadri, wa yassir li amri\" — \"My Lord, expand my chest for me, and ease my task for me.\" (Quran 20:25-26)"}</p>
        <h3 className="font-display text-2xl">{"8. What is the dua for peace of mind?"}</h3>
        <p>{"For peace of mind, the Quran gives the answer directly: \"Verily, in the remembrance of Allah do hearts find rest.\" (Quran 13:28) The duas for peace of mind are the hammi wal-hazan dua (Bukhari 6369), the Yunus dua (Quran 21:87), and the morning and evening adhkar — especially \"Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu, wa huwa Rabbul-'Arshil-'Azim\" (Quran 9:129). See our "}<TextLink href="/adhkar/morning-adhkar">{"morning adhkar"}</TextLink>{" and "}<TextLink href="/adhkar/evening-adhkar">{"evening adhkar"}</TextLink>{" pages."}</p>
        <h3 className="font-display text-2xl">{"9. What is the dua for sadness?"}</h3>
        <p>{"The dua for sadness is the hammi wal-hazan dua (Bukhari 6369) — "}<em>{"hazan"}</em>{" is sorrow about what has already happened — and the 'abduk dua (Musnad Ahmad 3712), which asks Allah to make the Quran \"the departure of my sorrow\". The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" himself grieved: when his son Ibrahim died he said \"the eyes shed tears, and the heart grieves.\" (Bukhari 1303; Muslim 2315) Sadness is human, not a failure of faith."}</p>
        <h3 className="font-display text-2xl">{"10. What is the dua for distress?"}</h3>
        <p>{"The dua for distress is \"La ilaha illallahu al-'Azimul-Halim, la ilaha illallahu Rabbul-'Arshil-'Azim, la ilaha illallahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim.\" Ibn Abbas said the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" used to say it at times of distress. (Sahih al-Bukhari 6346; Sahih Muslim 2730) It contains no request — only three affirmations of who Allah is — which is why it works in a panic: it puts something bigger next to the problem."}</p>
        <h3 className="font-display text-2xl">{"11. What is the dua for hardship?"}</h3>
        <p>{"The dua for hardship is the Yunus dua: \"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.\" (Quran 21:87) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said no Muslim supplicates with it for anything, ever, except Allah responds to him. (Tirmidhi 3505) For hardship that needs ease, say Musa's dua \"Rabbish-rah li sadri, wa yassir li amri\" (Quran 20:25-26), and remember the promise: \"Surely with hardship comes ease.\" (Quran 94:5-6)"}</p>
        <h3 className="font-display text-2xl">{"12. How to make dua for hardship?"}</h3>
        <p>{"How to make dua for hardship: first, name the hardship to Allah in your own words — you do not need a special formula. Then say the duas the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" taught for it: the Yunus dua (Quran 21:87), the hammi wal-hazan dua (Bukhari 6369), and \"Hasbunallahu wa ni'mal-wakil\" (Quran 3:173). Make dua in sujood, in the last third of the night, and after the obligatory prayers. And take the means: the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" prayed when distressed (Abu Dawud 1319), and he said to seek treatment for illness (Abu Dawud 3855)."}</p>
        <h3 className="font-display text-2xl">{"13. Does dua help anxiety?"}</h3>
        <p>{"Dua helps anxiety the way the Quran describes it: \"Verily, in the remembrance of Allah do hearts find rest.\" (Quran 13:28) The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" said the hammi wal-hazan dua very often — it was a daily practice, not a one-time fix. Dua does not replace treatment: if anxiety affects your daily life, speak to a doctor or a counsellor. Dua and treatment go together — you take the means, and you ask Allah for the result."}</p>
        <h3 className="font-display text-2xl">{"14. What surah should I read for anxiety?"}</h3>
        <p>{"For anxiety, read Surah al-Fatiha (the greatest surah, a healing for the heart), Ayat al-Kursi (Quran 2:255) for protection, the last two verses of al-Baqarah (2:285-286), Surah ad-Duha (93) — revealed when the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" was distressed and the revelation had paused — and Surah ash-Sharh (94), which contains \"with hardship comes ease\". Read them slowly, with the translation, not as a race. (See our "}<TextLink href="/duas/ayat-al-kursi">{"Ayat al-Kursi"}</TextLink>{" page for the full guide.)"}</p>
        <h3 className="font-display text-2xl">{"15. Is anxiety a sign of weak faith?"}</h3>
        <p>{"No. Anxiety is not a sign of weak faith. The Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" grieved deeply — the Year of Sorrow, the death of his son Ibrahim — and the Quran says \"Allah does not burden a soul beyond what it can bear\" (Quran 2:286), not \"believers never feel anxious\". Feeling anxious means you are human. What faith changes is where you take the feeling: to Allah, with the duas He taught, and to the help He made available — including doctors, counsellors and the people who love you."}</p>
        <p>{"The duas above are the ones the Prophet "}<span className="font-arabic" dir="rtl" lang="ar">{"ﷺ"}</span>{" actually taught for worry, grief, distress, fear and hardship — with their sources, their gradings, and the mistakes corrected. Start with one: \"Allahumma inni a'udhu bika minal-hammi wal-hazan.\" Say it morning and evening, and let it become a habit before the next hard night arrives. And if the nights are hard, the "}<TextLink href="/duas/dua-for-sleeping">{"dua for sleeping"}</TextLink>{" page and the "}<TextLink href="/adhkar/morning-adhkar">{"morning and evening adhkar"}</TextLink>{" are the next steps. "}<TextLink href="/duas">{"← All Duas"}</TextLink></p>
      </section>
      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
