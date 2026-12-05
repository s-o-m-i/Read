import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { CopyButton } from "@/app/duas/dua-qunoot/CopyButton";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Dua for Suhoor: Niyyah, Blessing & What to Say";
const description =
  "Is there a dua for suhoor? No fixed one — the niyyah is in the heart. What to say, what to eat, and when to stop, with the hadith.";
const canonical = "https://tasbihhub.com/duas/dua-for-suhoor";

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
    question: "1. Is there a dua for suhoor?",
    answer: `No fixed one. The Prophet ﷺ did not teach a specific suhoor dua. Say Bismillah before eating, and use the last minutes before Fajr for istighfar and your own dua.`,
  },
  {
    question: "2. What is the niyyah for fasting?",
    answer: `A decision in the heart: you know tomorrow is a day of Ramadan and you have decided to fast it for Allah. That is the complete niyyah, in whatever language you think (Bukhari 1).`,
  },
  {
    question: `3. Do I have to say "Wa bisawmi ghadin"?`,
    answer: `No. The words appear in no hadith book. You may say them if they help you focus, but they are not required and they are not a Sunnah dua.`,
  },
  {
    question: "4. What should I eat at suhoor?",
    answer: `Dates are the best suhoor (Abu Dawud 2345, sahih). Beyond that there is no set menu — eat something light with water, and do not overeat.`,
  },
  {
    question: "5. When does suhoor end?",
    answer: `At true dawn, when Fajr time begins (Quran 2:187) — not at the imsak time printed on the calendar.`,
  },
  {
    question: "6. What is imsak time?",
    answer: `A safety margin printed a few minutes before Fajr so people stop in time. It is not the start of the fast. The fast starts at true dawn.`,
  },
  {
    question: "7. Can I finish my drink if the adhan starts?",
    answer: `Yes — finish the sip in your hand (Abu Dawud 2350, hasan sahih). But do not start a new meal at the adhan.`,
  },
  {
    question: "8. Is skipping suhoor allowed?",
    answer: `Yes, the fast is valid without it — but suhoor is a blessed Sunnah (Bukhari 1923), and the Prophet ﷺ commanded it. Even dates and water count.`,
  },
  {
    question: "9. What dua do I make in the last minutes before Fajr?",
    answer: `Istighfar — Quran 3:16, Sayyidul Istighfar (Bukhari 6306), or "Astaghfirullaha wa atubu ilayh" (Muslim 2702). It is the last third of the night, when dua is answered (Bukhari 1145).`,
  },
  {
    question: "10. Do I need a new niyyah every night?",
    answer: `The schools differ: Shafi'i and Hanbali say every night before Fajr; Hanafi allows it until before midday; Maliki says one intention at the start of Ramadan covers the month unless the run is broken. Follow your school or ask a local scholar.`,
  },
  {
    question: "11. Can I make the intention in the morning for a voluntary fast?",
    answer: `Yes. The Prophet ﷺ once asked 'A'ishah whether there was food, and when there was none he said, "Then I am fasting" (Muslim 1154). That is for nafl fasts; the Ramadan fast needs the intention before Fajr.`,
  },
  {
    question: "12. What if I forget to say Bismillah at suhoor?",
    answer: `Say when you remember: "Bismillahi awwalahu wa akhirahu" — "In the name of Allah, at its beginning and at its end" (Abu Dawud 3767; Tirmidhi 1858, sahih).`,
  },
  {
    question: "13. What is the dua after suhoor?",
    answer: `The after-eating dua: "Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah" (Tirmidhi 3458, hasan).`,
  },
  {
    question: "14. Is suhoor the same as sehri?",
    answer: `Yes. Sehri is the Urdu/Hindi word for suhoor — the pre-dawn meal. The Arabic is *suhur*, from *sahar*, the last part of the night.`,
  },
  {
    question: "15. What if I wake up after Fajr has started?",
    answer: `If you did not intend the fast before Fajr, there is no fast for that day (Abu Dawud 2454) — you make it up later (qada). Set the alarm for suhoor, not only for Fajr.`,
  },
];

/** Plain-text version for the FAQPage schema: the draft's markdown markers removed, wording unchanged. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const toc = [
  { id: "the-niyyah", label: "The niyyah — in the heart, before Fajr" },
  { id: "the-popular-dua-that-isnt-one", label: `The popular "dua" that isn't one — "Wa bisawmi ghadin"` },
  { id: "what-to-say-at-suhoor", label: "What to say at suhoor" },
  { id: "the-sunnah-of-suhoor", label: "The Sunnah of suhoor" },
  { id: "when-to-stop", label: "When to stop — true dawn, not imsak" },
  { id: "what-to-eat-at-suhoor", label: "What to eat at suhoor" },
  { id: "when-to-make-dua-at-suhoor", label: "When to make dua at suhoor" },
  { id: "at-a-glance", label: "At a glance" },
  { id: "your-first-7-days-of-ramadan", label: "Your first 7 days of Ramadan — a suhoor plan" },
  { id: "10-common-mistakes-at-suhoor", label: "10 common mistakes at suhoor" },
  { id: "authenticity-and-grading", label: "Authenticity & grading" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
  { id: "closing-note", label: "Closing note" },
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
    acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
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

function Ol({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ol>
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
      <p>
        <strong>{"Transliteration:"}</strong>
      </p>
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
          <th scope="col" className={th}>
            {"Arabic"}
          </th>
          <th scope="col" className={th}>
            {"Transliteration"}
          </th>
          <th scope="col" className={th}>
            {"Meaning"}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([arabic, transliteration, meaning], index) => (
          <tr key={index}>
            <td className={td}>
              <span className="font-arabic" dir="rtl" lang="ar">
                {arabic}
              </span>
            </td>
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
            <th key={header} scope="col" className={th}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index} className={td}>
                <Rich text={cell} />
              </td>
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

export default function DuaForSuhoorPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Duas", href: "/duas" }, { name: "Dua for Suhoor" }]}>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Dua for Suhoor: Niyyah, Blessing & What to Say"}</h1>
        <p className="leading-[1.7]">
          <em>{"Written and maintained by Muhammad Suleman."}</em>
        </p>
        <P
          t={`There is **no fixed dua for suhoor** in the Sunnah. The Prophet ﷺ did not teach a specific supplication to say at the pre-dawn meal, and no hadith gives a set of words for starting the fast. What the fast needs is the **niyyah — the intention — made in the heart before Fajr**, and what suhoor itself is, is a blessed Sunnah meal: "Eat suhoor, for in suhoor there is blessing" (Sahih al-Bukhari 1923).`}
        />
        <P
          t={`So at suhoor you say **Bismillah** before eating, as before every meal, and you use the last minutes before Fajr — the last third of the night, when dua is answered — for your own dua and istighfar. The famous words "Wa bisawmi ghadin nawaytu min shahri Ramadan" that most calendars print as the "sehri dua" appear in **no hadith book**. This page gives you what the hadith actually say: the niyyah, the blessing of suhoor, what to eat, and exactly when to stop.`}
        />
      </header>
      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="the-niyyah" title="The niyyah — in the heart, before Fajr">
        <P t={`Every fast starts with an intention. 'Umar ibn al-Khattab heard the Prophet ﷺ say:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى"} />
        <Translit text={"Innamal-a'malu bin-niyyat, wa innama li-kullimri'in ma nawa"} />
        <P t={`**Translation:**`} />
        <P t={`"Actions are only by intentions, and every person will have only what he intended."`} />
        <P t={`**Source:** Sahih al-Bukhari 1; Sahih Muslim 1907.`} />
        <P t={`An intention is a decision of the heart: knowing what you are about to do and doing it for Allah. For the Ramadan fast it must be made **before Fajr**. Hafsah, the Mother of the Believers, reported that the Prophet ﷺ said: "Whoever does not resolve to fast before dawn has no fast" (Sunan Abi Dawud 2454, sahih per al-Albani; also Sunan an-Nasa'i 2331). The hadith names **no words to say**. If you set an alarm for suhoor, get up and eat because you will fast tomorrow for Allah, you have intended — that is the complete niyyah, in whatever language you think.`} />
        <P t={`**The schools differ on the details — stated neutrally:**`} />
        <TextTable
          label="When the intention for a Ramadan fast is due, by school"
          headers={["School", "When the intention for a Ramadan fast is due"]}
          rows={[
            ["Shafi'i and Hanbali", "Every night, at any time between Maghrib and Fajr"],
            ["Hanafi", "From Maghrib until before the midpoint of the day (halfway between Fajr and sunset), as long as you have not eaten — before Fajr is still better"],
            ["Maliki", "One intention at the start of Ramadan covers the whole month, unless the run of fasting is broken (for example by illness or travel)"],
          ]}
        />
        <P t={`For the details, follow your school or ask a qualified local scholar. One more point: for a **voluntary** fast the intention may be made in the morning — the Prophet ﷺ once asked 'A'ishah whether there was any food, and when there was none he said, "Then I am fasting" (Sahih Muslim 1154). That is for nafl fasts; the Ramadan fast needs the intention before Fajr.`} />
      </Section>

      <Section id="the-popular-dua-that-isnt-one" title={`The popular "dua" that isn't one — "Wa bisawmi ghadin"`}>
        <P t={`The words most people are taught to say at suhoor are:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"وَبِصَوْمِ غَدٍ نَوَيْتُ مِنْ شَهْرِ رَمَضَانَ"} />
        <Translit text={"Wa bi-sawmi ghadin nawaytu min shahri Ramadan"} />
        <P t={`**Translation:**`} />
        <P t={`"I intend to fast tomorrow in the month of Ramadan."`} />
        <P t={`**Status: not from any hadith.** The wording appears in no hadith book — not Bukhari, Muslim, Abu Dawud, Tirmidhi, an-Nasa'i or Ibn Majah, nor in the weaker collections. It is a later wording found in some prayer books and Ramadan calendars. The Arabic is fine and the statement is true, but it is **not a Sunnah dua**.`} />
        <P t={`What the words mean, piece by piece:`} />
        <WordTable
          label={`"Wa bisawmi ghadin" — word by word`}
          rows={[
            ["وَ", "wa", "and"],
            ["بِصَوْمِ", "bi-sawmi", "with the fast of"],
            ["غَدٍ", "ghadin", "tomorrow"],
            ["نَوَيْتُ", "nawaytu", "I intend"],
            ["مِنْ شَهْرِ", "min shahri", "from the month of"],
            ["رَمَضَانَ", "Ramadan", "Ramadan"],
          ]}
        />
        <P t={`You may say these words if they help you focus your intention — the scholars who allow saying the niyyah aloud say it helps the heart focus — but they are **not required**, and they are **not the Prophet's ﷺ words**. Do not teach them as a "sehri dua" that must be said, and do not think your fast is invalid without them. The niyyah is in the heart; waking up for suhoor in order to fast is itself the intention.`} />
      </Section>

      <Section id="what-to-say-at-suhoor" title="What to say at suhoor">
        <P t={`Suhoor has no dua of its own beyond the Sunnah of every meal — but the time it falls in is one of the best times to make dua. Here is the sequence:`} />
        <P t={`**1. Bismillah before eating.** "Say Bismillah, eat with your right hand, and eat from what is in front of you" (Sahih al-Bukhari 5376; Sahih Muslim 2022). If you forget at the start, say when you remember: *"Bismillahi awwalahu wa akhirahu"* — "In the name of Allah, at its beginning and at its end" (Sunan Abi Dawud 3767; Jami' at-Tirmidhi 1858, sahih per al-Albani).`} />
        <P t={`**2. The after-eating dua when you finish.** *"Alhamdu lillahilladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah"* — "All praise is for Allah, Who fed me this and provided it for me, without any power or strength from me" (Jami' at-Tirmidhi 3458, hasan). The full after-eating section is in the [Dua for Eating](/duas/dua-for-eating) guide.`} />
        <P t={`**3. Istighfar in the last minutes before Fajr.** Allah praises "those who ask forgiveness before dawn" (Quran 3:17 — *wal-mustaghfirina bil-ashar*). Say:`} />
        <P t={`**Arabic:**`} />
        <ArabicBlock text={"رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ"} />
        <Translit text={"Rabbana innana amanna, faghfir lana dhunubana, wa qina 'adhaban-nar"} />
        <P t={`**Translation:**`} />
        <P t={`"Our Lord, we believe, so forgive us our sins and shield us from the torment of the Fire."`} />
        <P t={`**Source:** Quran 3:16.`} />
        <WordTable
          label="Quran 3:16 — word by word"
          rows={[
            ["رَبَّنَا", "Rabbana", "Our Lord"],
            ["إِنَّنَا", "innana", "indeed we"],
            ["آمَنَّا", "amanna", "believe"],
            ["فَاغْفِرْ", "faghfir", "so forgive"],
            ["لَنَا", "lana", "us"],
            ["ذُنُوبَنَا", "dhunubana", "our sins"],
            ["وَقِنَا", "wa qina", "and shield us"],
            ["عَذَابَ النَّارِ", "'adhaban-nar", "from the torment of the Fire"],
          ]}
        />
        <P t={`Or say Sayyidul Istighfar, the master dua for forgiveness (Sahih al-Bukhari 6306) — the full guide is at [Sayyidul Istighfar](/duas/sayyidul-istighfar). Or simply *"Astaghfirullaha wa atubu ilayh"* — "I ask Allah's forgiveness and I turn to Him in repentance" — a hundred times through the day (Sahih Muslim 2702).`} />
        <P t={`**4. Your own dua.** Suhoor falls in the last third of the night, and the Prophet ﷺ said: "Our Lord, the Blessed, the Superior, comes down every night to the nearest heaven to us when the last third of the night remains, saying: 'Is there anyone to invoke Me, so that I may respond to his invocation? Is there anyone to ask Me, so that I may grant him his request? Is there anyone seeking My forgiveness, so that I may forgive him?'" (Sahih al-Bukhari 1145; Sahih Muslim 758.) Use those last minutes for your own dua, in your own words.`} />
      </Section>

      <Section id="the-sunnah-of-suhoor" title="The Sunnah of suhoor">
        <P t={`**It is blessed.** Anas ibn Malik reported that the Prophet ﷺ said: *"Tasahharu fa-inna fis-suhuri barakah"* — "Take suhoor, for in suhoor there is blessing" (Sahih al-Bukhari 1923; Sahih Muslim 1095). The blessing is not only strength for the day — it is the reward of obeying a Sunnah at four in the morning when nobody is watching. Suhoor is a Sunnah, not an obligation: skipping it does not invalidate the fast, but the Prophet ﷺ commanded it, and the one who skips it leaves a blessing on the table.`} />
        <P t={`**It marks our fast.** 'Amr ibn al-'As reported that the Prophet ﷺ said: "The difference between our fasting and that of the People of the Book is eating shortly before dawn" (Sahih Muslim 1096). Suhoor is one of the special characteristics of this ummah — the earlier communities did not take it, and the meal is the sign of how Muslims fast.`} />
        <P t={`**Dates are its best food.** Abu Hurayrah reported that the Prophet ﷺ said: *"Ni'ma sahur al-mu'min at-tamr"* — "How good is the believer's meal of dates shortly before dawn" (Sunan Abi Dawud 2345, sahih per al-Albani). The hadith praises dates for suhoor; it does not forbid other food, and the hadith give no set menu. If you can eat only one thing, eat dates — and drink water with them.`} />
        <P t={`**Eat it late.** It is Sunnah to delay suhoor until shortly before Fajr. Zayd ibn Thabit said they ate suhoor with the Prophet ﷺ and then stood for the prayer, and the time between them was enough "to recite fifty verses of the Quran" (Sahih al-Bukhari 1921; Sahih Muslim 1097). That is the measure: finish eating, and Fajr is only a short while away — not hours, and not minutes of panic.`} />
      </Section>

      <Section id="when-to-stop" title="When to stop — true dawn, not imsak">
        <P t={`"And eat and drink until the white thread becomes distinct to you from the black thread of the dawn. Then complete the fast until nightfall." (Quran 2:187.) The white thread is the first line of true dawn on the horizon — the start of Fajr time. You may eat and drink *until* then.`} />
        <P t={`In Madinah there were two adhans before Fajr: Bilal's, while it was still night, and Ibn Umm Maktum's, at dawn. The Prophet ﷺ said: "Carry on taking your meals till Ibn Umm Maktum pronounces the adhan, for he does not pronounce it till it is dawn" (Sahih al-Bukhari 1919). Suhoor time lasted until the second adhan.`} />
        <P t={`**The "imsak" time printed on calendars is a safety margin, not the start of the fast.** It is printed a few minutes before Fajr so people stop in time — but the fast itself starts at true dawn, when Fajr time begins. There is no interval between the time the Fajr prayer becomes permissible and the time food becomes forbidden; they begin together. If you finished eating two minutes before Fajr, you are fine; if you are still eating when true dawn breaks, you stop.`} />
        <P t={`**What if the adhan starts while you are still drinking?** The Prophet ﷺ said: "When any of you hears the summons to prayer while he has a vessel in his hand, he should not lay it down till he fulfils his need" (Sunan Abi Dawud 2350, graded hasan sahih by al-Albani). The scholars apply this to a quick finish, not to starting a meal: do not plan to eat into the adhan, but if it catches you mid-sip, finish the sip. Do not spit out a mouthful of food because the adhan began — that is contrary to the Sunnah.`} />
        <P t={`One wording to be careful with: "My people will remain well as long as they hasten iftar and delay suhoor" (from Abu Dharr) is **disputed** — al-Albani and al-Arna'ut graded its chain weak. The hasten-iftar part is certain (Sahih al-Bukhari 1957), and delaying suhoor rests on the hadith of Zayd ibn Thabit (Bukhari 1921) and the scholars' agreement — not on that disputed wording.`} />
      </Section>

      <Section id="what-to-eat-at-suhoor" title="What to eat at suhoor">
        <P t={`The hadith praise dates and give no full menu, so keep it simple: dates and water first, then whatever light food keeps you going — bread, eggs, yoghurt, porridge. Eat enough to fast well, and do not overeat: "Eat and drink, but do not be excessive" (Quran 7:31), and the Prophet ﷺ said: "No human fills a container worse than his belly" (Jami' at-Tirmidhi 2380, sahih per al-Albani). Drink water — the day is long, and suhoor is your last drink until Maghrib. Then stop at true dawn, make your intention (already made in your heart), and pray the two Sunnah rak'ahs of Fajr — "they are better than the world and all that it contains" (Sahih Muslim 725) — before the Fajr prayer.`} />
      </Section>

      <Section id="when-to-make-dua-at-suhoor" title="When to make dua at suhoor">
        <TextTable
          label="When to make dua at suhoor"
          headers={["Moment", "What to say"]}
          rows={[
            ["Waking up for suhoor", "Your niyyah — already in your heart: you are fasting tomorrow for Allah"],
            ["Before eating", `Bismillah (Bukhari 5376); if forgotten, "Bismillahi awwalahu wa akhirahu" (Abu Dawud 3767)`],
            ["During the meal", "Eat — dates are the best suhoor (Abu Dawud 2345)"],
            ["After the meal", "The after-eating dua (Tirmidhi 3458)"],
            ["Last minutes before Fajr", `Istighfar — Quran 3:16, Sayyidul Istighfar (Bukhari 6306), "Astaghfirullaha wa atubu ilayh" (Muslim 2702)`],
            ["Last third of the night", "Your own dua — Allah asks who is calling on Him (Bukhari 1145)"],
            ["Fajr time", "The two Sunnah rak'ahs, then the Fajr prayer"],
          ]}
        />
      </Section>

      <Section id="at-a-glance" title="At a glance">
        <TextTable
          label="Suhoor at a glance"
          headers={["What", "The ruling", "Source", "Grade"]}
          rows={[
            ["A fixed suhoor dua", "None exists in the Sunnah", "—", "—"],
            [`"Wa bisawmi ghadin nawaytu"`, "Not in any hadith book", "—", "—"],
            ["Niyyah in the heart before Fajr", "Required for the Ramadan fast", "Abu Dawud 2454", "Sahih"],
            [`"Actions are only by intentions"`, "The basis of niyyah", "Bukhari 1", "Sahih"],
            ["Suhoor is blessed", "Sunnah, not obligatory", "Bukhari 1923", "Sahih"],
            ["Suhoor marks our fast", "Difference from the People of the Book", "Muslim 1096", "Sahih"],
            ["Dates — the best suhoor", "Praised, not compulsory", "Abu Dawud 2345", "Sahih"],
            ["Delay suhoor", "Sunnah — gap of about 50 verses", "Bukhari 1921", "Sahih"],
            ["Stop at true dawn", "Quran 2:187; second adhan", "Bukhari 1919", "Sahih"],
            ["Finish the sip at adhan", "Quick finish, not starting a meal", "Abu Dawud 2350", "Hasan sahih"],
            ["Istighfar before dawn", "Allah praises it", "Quran 3:17", "—"],
            ["Last third of the night", "Dua is answered", "Bukhari 1145", "Sahih"],
          ]}
        />
      </Section>

      <Section id="your-first-7-days-of-ramadan" title="Your first 7 days of Ramadan — a suhoor plan">
        <Ul
          items={[
            `**Day 1:** Wake for suhoor even if it is only dates and water. Say Bismillah, eat, and say the after-eating dua. That is the whole Sunnah.`,
            `**Day 2:** Delay suhoor — finish eating close to Fajr, the way Zayd ibn Thabit described (Bukhari 1921).`,
            `**Day 3:** In the last minutes before Fajr, say Sayyidul Istighfar (Bukhari 6306) instead of scrolling your phone.`,
            `**Day 4:** Make your own dua in the last third of the night — one thing you need most (Bukhari 1145).`,
            `**Day 5:** Check your calendar's imsak time against Fajr time, and know the difference: imsak is a safety margin, the fast starts at true dawn.`,
            `**Day 6:** Eat dates at suhoor (Abu Dawud 2345) and pray the two Sunnah rak'ahs of Fajr (Muslim 725).`,
            `**Day 7:** Teach one person that there is no fixed suhoor dua — and that "Wa bisawmi ghadin" is not in any hadith book.`,
          ]}
        />
      </Section>

      <Section id="10-common-mistakes-at-suhoor" title="10 common mistakes at suhoor">
        <Ol
          items={[
            `**Treating "Wa bisawmi ghadin" as a required Sunnah dua.** It is in no hadith book. The niyyah is in the heart; the words are optional, not required.`,
            `**Printing the weak "Allahumma inni laka sumtu" as a suhoor dua.** One Ramadan duas site (islamicazkars.com) lists it as "Dua at Suhoor Time" and grades it "Hasan" — both wrong. It is an iftar dua (Abu Dawud 2358), and it is mursal and da'if.`,
            `**Skipping suhoor.** The fast is valid without it, but the Prophet ﷺ commanded it and said there is blessing in it (Bukhari 1923). Even dates and water count.`,
            `**Stopping at imsak instead of true dawn.** Imsak is a safety margin on the calendar, not the start of the fast. The fast starts at true dawn (Quran 2:187).`,
            `**Starting a meal when the adhan is called.** Abu Dawud 2350 is about finishing a sip already in your hand — not about starting to eat at the adhan.`,
            `**Forgetting the niyyah.** "Whoever does not resolve to fast before dawn has no fast" (Abu Dawud 2454). Decide tonight; waking for suhoor to fast is itself the intention.`,
            `**Treating suhoor as only food.** It falls in the last third of the night — the hour of istighfar (Quran 3:17) and answered dua (Bukhari 1145). Use the last minutes.`,
            `**The ashra duas.** The "first ashra / second ashra / third ashra" duas (including "Rabbighfir warham" as a first-ashra dua) rest on a weak hadith (Ibn Khuzaymah 1887) — see the [Dua for Ramadan](/duas/dua-for-ramadan) guide. The words themselves are Quran (23:118) and may be said as a general dua, but they are not ashra duas.`,
            `**Overeating at suhoor.** "Eat and drink, but do not be excessive" (Quran 7:31). A heavy suhoor makes Fajr harder, not easier.`,
            `**Eating suhoor and then sleeping through Fajr.** Suhoor ends at Fajr, and the Fajr prayer follows immediately — with its two Sunnah rak'ahs (Muslim 725). Set the alarm for the prayer, not only for the meal.`,
          ]}
        />
      </Section>

      <Section id="authenticity-and-grading" title="Authenticity & grading">
        <Ul
          items={[
            `**No fixed suhoor dua** — no hadith teaches one. "Wa bisawmi ghadin nawaytu min shahri Ramadan" is in no hadith book.`,
            `**Niyyah** — "Actions are only by intentions" (Sahih al-Bukhari 1; Sahih Muslim 1907). "Whoever does not resolve to fast before dawn has no fast" (Sunan Abi Dawud 2454, sahih per al-Albani; Sunan an-Nasa'i 2331).`,
            `**Suhoor blessed** — Sahih al-Bukhari 1923; Sahih Muslim 1095.`,
            `**Suhoor marks our fast** — Sahih Muslim 1096 (Amr ibn al-As).`,
            `**Dates, the best suhoor** — Sunan Abi Dawud 2345, sahih per al-Albani.`,
            `**Delay suhoor** — Sahih al-Bukhari 1921 (Zayd ibn Thabit, fifty verses); Sahih Muslim 1097.`,
            `**Two adhans** — Sahih al-Bukhari 1919 (Ibn Umm Maktum's adhan is at dawn).`,
            `**Stop at true dawn** — Quran 2:187.`,
            `**Vessel in hand** — Sunan Abi Dawud 2350, hasan sahih per al-Albani.`,
            `**"Hasten iftar and delay suhoor" wording (Abu Dharr)** — disputed: weak per al-Albani and al-Arna'ut. The hasten-iftar part is certain (Bukhari 1957); delaying suhoor rests on Bukhari 1921.`,
            `**Last third of the night** — Sahih al-Bukhari 1145; Sahih Muslim 758.`,
            `**Istighfar before dawn** — Quran 3:16-17.`,
            `**Sayyidul Istighfar** — Sahih al-Bukhari 6306.`,
            `**"Astaghfirullahal-'azim"** — Sunan Abi Dawud 1517, sahih per al-Albani.`,
            `**Istighfar 100 times** — Sahih Muslim 2702.`,
            `**Bismillah before eating** — Sahih al-Bukhari 5376; Sahih Muslim 2022. Forgotten Bismillah — Sunan Abi Dawud 3767; Jami' at-Tirmidhi 1858, sahih per al-Albani.`,
            `**After-eating dua** — Jami' at-Tirmidhi 3458, hasan.`,
            `**Two Sunnah rak'ahs of Fajr** — Sahih Muslim 725.`,
            `**Voluntary fast, morning intention** — Sahih Muslim 1154 ('A'ishah).`,
            `**"Allahumma inni laka sumtu" as a suhoor dua** — wrong on both counts: it is an iftar dua (Abu Dawud 2358), mursal and da'if per al-Albani.`,
          ]}
        />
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

      <Section id="closing-note" title="Closing note">
        <P t={`Suhoor is the quietest Sunnah of Ramadan: a few dates, a glass of water, Bismillah, and a few minutes of istighfar before dawn. There is no fixed dua to memorise — the work is the intention in your heart and the meal itself, eaten late, stopped at true dawn. Use the last minutes well: they are the last third of the night, and the Quran praises those who seek forgiveness before dawn. The full Ramadan picture, including iftar and Laylatul Qadr, is in the [Dua for Ramadan](/duas/dua-for-ramadan) guide. See also [Sayyidul Istighfar](/duas/sayyidul-istighfar), [Dua for Eating](/duas/dua-for-eating), [Morning Adhkar](/adhkar/morning-adhkar), [Dua for Sleeping](/duas/dua-for-sleeping), and [all duas](/duas).`} />
      </Section>

      <PrintPdfButton />
      <p className="text-sm">
        <TextLink href="/duas">← All Duas</TextLink>
      </p>
    </PageShell>
  );
}
