"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { PrintPdfButton } from "./PrintPdfButton";

const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--green)] px-6 py-3 text-base font-semibold text-[#f7f3ea] disabled:opacity-60 dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";
const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";

type Line = { ar: string; tr: string; en: string };
type Step = {
  id: string;
  title: string;
  posture: string;
  rakah: number;
  lines: Line[];
  note?: string;
  link?: { href: string; label: string };
  source?: string;
};

type PrayerId = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha" | "witr";
type PrayerDef = { id: PrayerId; name: string; rakahs: number; window: string };

const PRAYERS: PrayerDef[] = [
  { id: "fajr", name: "Fajr", rakahs: 2, window: "Dawn–sunrise" },
  { id: "dhuhr", name: "Dhuhr", rakahs: 4, window: "After the sun passes its highest point" },
  { id: "asr", name: "Asr", rakahs: 4, window: "Afternoon" },
  { id: "maghrib", name: "Maghrib", rakahs: 3, window: "Just after sunset" },
  { id: "isha", name: "Isha", rakahs: 4, window: "Night" },
  { id: "witr", name: "Witr", rakahs: 3, window: "After Isha" },
];

const ALLAHU_AKBAR: Line = {
  ar: "اللَّهُ أَكْبَرُ",
  tr: "Allahu Akbar",
  en: "Allah is the Greatest.",
};

const FATIHA: Line[] = [
  {
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    tr: "Bismillahir-Rahmanir-Raheem",
    en: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
  },
  {
    ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    tr: "Alhamdu lillahi Rabbil-'alameen",
    en: "All praise is for Allah, Lord of the worlds.",
  },
  {
    ar: "الرَّحْمَٰنِ الرَّحِيمِ",
    tr: "Ar-Rahmanir-Raheem",
    en: "The Entirely Merciful, the Especially Merciful.",
  },
  {
    ar: "مَالِكِ يَوْمِ الدِّينِ",
    tr: "Maliki yawmid-deen",
    en: "Master of the Day of Judgement.",
  },
  {
    ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    tr: "Iyyaka na'budu wa iyyaka nasta'een",
    en: "You alone we worship, and You alone we ask for help.",
  },
  {
    ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    tr: "Ihdinas-siratal-mustaqeem",
    en: "Guide us to the straight path.",
  },
  {
    ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    tr: "Siratal-ladheena an'amta 'alayhim ghayril-maghdoobi 'alayhim wa lad-dalleen",
    en: "The path of those You have blessed, not of those who earned anger, nor of those who went astray.",
  },
];

const IKHLAS: Line[] = [
  {
    ar: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    tr: "Qul huwa Allahu Ahad",
    en: "Say, He is Allah, One.",
  },
  {
    ar: "اللَّهُ الصَّمَدُ",
    tr: "Allahus-Samad",
    en: "Allah, the Eternal Refuge.",
  },
  {
    ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
    tr: "Lam yalid wa lam yulad",
    en: "He neither begets nor is born.",
  },
  {
    ar: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    tr: "Wa lam yakun lahu kufuwan ahad",
    en: "And there is none comparable to Him.",
  },
];

const TASHAHHUD: Line[] = [
  {
    ar: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ",
    tr: "At-tahiyyatu lillahi was-salawatu wat-tayyibat",
    en: "All greetings, prayers and pure words are for Allah.",
  },
  {
    ar: "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    tr: "As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh",
    en: "Peace be upon you, O Prophet, and the mercy of Allah and His blessings.",
  },
  {
    ar: "السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ",
    tr: "As-salamu 'alayna wa 'ala 'ibadillahis-saliheen",
    en: "Peace be upon us and upon the righteous servants of Allah.",
  },
  {
    ar: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ",
    tr: "Ashhadu an la ilaha illallah",
    en: "I bear witness that there is no god but Allah.",
  },
  {
    ar: "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    tr: "Wa ashhadu anna Muhammadan 'abduhu wa rasuluh",
    en: "And I bear witness that Muhammad is His servant and His Messenger.",
  },
];

const DUROOD: Line[] = [
  {
    ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    tr: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid",
    en: "O Allah, send prayer upon Muhammad and upon the family of Muhammad, as You sent prayer upon Ibrahim and the family of Ibrahim. You are indeed Praiseworthy, Glorious.",
  },
  {
    ar: "اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    tr: "Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid",
    en: "O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are indeed Praiseworthy, Glorious.",
  },
];

type WuduStep = { title: string; posture: string; times: string; lines: Line[]; note?: string; source?: string };

const WUDU_STEPS: WuduStep[] = [
  {
    title: "Begin with Bismillah",
    posture: "Start wudu by saying Bismillah.",
    times: "Once",
    lines: [
      { ar: "بِسْمِ اللَّهِ", tr: "Bismillah", en: "In the name of Allah." },
    ],
  },
  {
    title: "Wash both hands",
    posture: "Wash both hands up to and including the wrists, starting with the right.",
    times: "×3",
    lines: [],
  },
  {
    title: "Rinse the mouth",
    posture: "Take water into the mouth, rinse, and spit it out.",
    times: "×3",
    lines: [],
  },
  {
    title: "Rinse the nose",
    posture: "Sniff water into the nose and blow it out.",
    times: "×3",
    lines: [],
  },
  {
    title: "Wash the face",
    posture: "Wash the whole face, from the hairline to the chin and from ear to ear.",
    times: "×3",
    lines: [],
  },
  {
    title: "Wash the arms",
    posture: "Wash both arms up to and including the elbows. Right arm first, then left.",
    times: "×3",
    lines: [],
  },
  {
    title: "Wipe the head and ears",
    posture: "Wipe the head once, then wipe the ears once (inside and outside).",
    times: "Once",
    lines: [],
  },
  {
    title: "Wash the feet",
    posture: "Wash both feet up to and including the ankles. Right foot first, then left.",
    times: "×3",
    lines: [],
  },
];

const WUDU_DUA: WuduStep = {
  title: "Dua after wudu",
  posture: "After finishing wudu, say the shahada.",
  times: "Once",
  source: "Sahih Muslim 234",
  note: "Whoever says this after wudu, the eight gates of Paradise are opened for them (Sahih Muslim 234).",
  lines: [
    {
      ar: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      tr: "Ashhadu an la ilaha illallah, wahdahu la sharika lah, wa ashhadu anna Muhammadan 'abduhu wa rasuluh",
      en: "I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and His Messenger.",
    },
  ],
};

function step(
  id: string,
  title: string,
  posture: string,
  rakah: number,
  lines: Line[],
  extra?: Pick<Step, "note" | "link" | "source">,
): Step {
  return { id, title, posture, rakah, lines, ...extra };
}

function addRakah(out: Step[], rakah: number, opts: { first: boolean; surah: boolean; qunoot: boolean }) {
  if (opts.first) {
    out.push(
      step(`takbir-${rakah}`, "Takbir", "Raise your hands to the shoulders or ears, then fold them.", rakah, [ALLAHU_AKBAR]),
      step(`qiyam-${rakah}`, "Qiyam", "Stand facing the Qibla, right hand over the left on the chest.", rakah, [ALLAHU_AKBAR], {
        note: "You have already said the opening takbir. Keep standing for the recitation that follows.",
      }),
      step(
        `sana-${rakah}`,
        "Sana",
        "Still standing, recite the opening praise (Sana).",
        rakah,
        [
          {
            ar: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ",
            tr: "Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk",
            en: "Glory be to You, O Allah, and with Your praise. Blessed is Your Name and Exalted is Your Majesty. There is no deity worthy of worship except You.",
          },
        ],
      ),
      step(
        `taawwudh-${rakah}`,
        "Ta'awwudh and Bismillah",
        "Still standing, seek refuge from Shaytan, then begin in Allah's name.",
        rakah,
        [
          {
            ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
            tr: "A'udhu billahi minash-shaytanir-rajeem",
            en: "I seek refuge in Allah from Satan, the accursed.",
          },
          {
            ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
            tr: "Bismillahir-Rahmanir-Raheem",
            en: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
          },
        ],
      ),
    );
  } else {
    out.push(
      step(
        `stand-${rakah}`,
        `Stand for rak'ah ${rakah}`,
        "Rise to stand. Raise your hands to the shoulders or ears, then fold the right hand over the left on the chest.",
        rakah,
        [ALLAHU_AKBAR],
      ),
    );
  }

  out.push(
    step(`fatiha-${rakah}`, "Al-Fatiha", "Standing, recite Surah Al-Fatiha — all seven verses.", rakah, FATIHA, {
      source: "Quran 1",
      note: "Then say Ameen.",
    }),
  );

  if (opts.surah) {
    out.push(
      step(`ikhlas-${rakah}`, "Al-Ikhlas", "Standing, recite a short surah. Al-Ikhlas (Quran 112) is the example used in this guide.", rakah, IKHLAS, {
        source: "Quran 112",
      }),
    );
  }

  if (opts.qunoot) {
    out.push(
      step(
        `qunoot-${rakah}`,
        "Dua Qunoot",
        "Still standing, before ruku, recite Dua Qunoot. Raise the hands, then fold them (or leave them raised — schools differ).",
        rakah,
        [],
        {
          note: "This guide does not copy the full Qunoot here. Open the Dua Qunoot page for the Arabic, transliteration and meaning — both the Hasan and Hanafi wordings.",
          link: { href: "/duas/dua-qunoot", label: "Open Dua Qunoot — Arabic, transliteration and meaning" },
        },
      ),
    );
  }

  out.push(
    step(
      `ruku-${rakah}`,
      "Ruku",
      "Bow, hands on the knees, back level. Recite three times.",
      rakah,
      [
        {
          ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
          tr: "Subhana Rabbiyal Adheem",
          en: "Glory be to my Lord, the Most Great.",
        },
      ],
      { note: "Say it three times." },
    ),
    step(
      `qawmah-${rakah}`,
      "Qawmah",
      "Rise from the bow to stand with the arms at your sides.",
      rakah,
      [
        {
          ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
          tr: "Sami' Allahu liman hamidah",
          en: "Allah hears the one who praises Him.",
        },
        {
          ar: "رَبَّنَا لَكَ الْحَمْدُ",
          tr: "Rabbana lakal hamd",
          en: "Our Lord, to You belongs all praise.",
        },
      ],
    ),
    step(
      `sujud1-${rakah}`,
      "Sujud",
      "Prostrate: forehead, nose, both palms, both knees and both toes on the ground.",
      rakah,
      [
        {
          ar: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
          tr: "Subhana Rabbiyal A'la",
          en: "Glory be to my Lord, the Most High.",
        },
      ],
      { note: "Say it three times." },
    ),
    step(
      `jalsa-${rakah}`,
      "Jalsa",
      "Sit up between the two prostrations.",
      rakah,
      [
        {
          ar: "رَبِّ اغْفِرْ لِي",
          tr: "Rabbighfirli",
          en: "My Lord, forgive me.",
        },
      ],
    ),
    step(
      `sujud2-${rakah}`,
      "Second sujud",
      "Prostrate a second time, the same way as the first.",
      rakah,
      [
        {
          ar: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
          tr: "Subhana Rabbiyal A'la",
          en: "Glory be to my Lord, the Most High.",
        },
      ],
      { note: "Say it three times." },
    ),
  );
}

function sitting(out: Step[], rakah: number, kind: "middle" | "final") {
  out.push(
    step(
      `tashahhud-${kind}-${rakah}`,
      kind === "middle" ? "Tashahhud (first sitting)" : "Tashahhud",
      kind === "middle"
        ? "Sit after the second rak'ah. Recite At-Tahiyyat only, then stand for the next rak'ah."
        : "Sit after the last rak'ah. Recite At-Tahiyyat, then continue with the Durood.",
      rakah,
      TASHAHHUD,
      { source: "Sahih al-Bukhari 831" },
    ),
  );
  if (kind === "final") {
    out.push(
      step(`durood-${rakah}`, "Durood-e-Ibrahim", "Still sitting, send prayer upon the Prophet ﷺ.", rakah, DUROOD, {
        source: "Sahih al-Bukhari 3370; Sahih Muslim 406",
      }),
      step(
        `dua-${rakah}`,
        "Final dua",
        "Still sitting, make a short dua. This verse is a common choice.",
        rakah,
        [
          {
            ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
            tr: "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adhaban-nar",
            en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
          },
        ],
        { source: "Quran 2:201" },
      ),
      step(
        `tasleem-${rakah}`,
        "Tasleem",
        "Turn your head to the right, then to the left, saying the greeting each time.",
        rakah,
        [
          {
            ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
            tr: "Assalamu 'alaikum wa rahmatullah",
            en: "Peace and the mercy of Allah be upon you.",
          },
        ],
        { note: "Once to the right, then once to the left." },
      ),
    );
  }
}

function buildPrayerSteps(prayer: PrayerDef): Step[] {
  const out: Step[] = [];
  const total = prayer.rakahs;
  for (let rakah = 1; rakah <= total; rakah += 1) {
    const extraSurah = rakah <= 2 || prayer.id === "witr";
    addRakah(out, rakah, {
      first: rakah === 1,
      surah: extraSurah,
      qunoot: prayer.id === "witr" && rakah === total,
    });
    if (rakah === 2 && total > 2) sitting(out, rakah, "middle");
    if (rakah === total) sitting(out, rakah, "final");
  }
  return out;
}

function Recitation({ lines }: { lines: Line[] }) {
  if (lines.length === 0) return null;
  return (
    <ol className="mt-4 space-y-3">
      {lines.map((line, index) => (
        <li key={`${index}-${line.tr}`} className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
          <p className="font-arabic text-2xl leading-[2.15] text-[var(--ink)] sm:text-3xl" dir="rtl" lang="ar">
            {line.ar}
          </p>
          <p className="mt-3 italic leading-relaxed text-[var(--ink)]">{line.tr}</p>
          <p className={`mt-2 ${noteClass}`}>{line.en}</p>
        </li>
      ))}
    </ol>
  );
}

export default function SalahGuide() {
  const [screen, setScreen] = useState<"pick" | "wudu" | "pray" | "done">("pick");
  const [prayerId, setPrayerId] = useState<PrayerId | null>(null);
  const [wuduIndex, setWuduIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const topRef = useRef<HTMLElement>(null);

  const prayer = PRAYERS.find((item) => item.id === prayerId) ?? null;
  const steps = useMemo(() => (prayer ? buildPrayerSteps(prayer) : []), [prayer]);
  const wuduScreens = [...WUDU_STEPS, WUDU_DUA];
  const currentWudu = wuduScreens[wuduIndex];
  const currentStep = steps[stepIndex];
  const isWuduDua = wuduIndex === WUDU_STEPS.length;

  useEffect(() => {
    if (screen === "pick") return;
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [screen, wuduIndex, stepIndex]);

  function choose(id: PrayerId) {
    setPrayerId(id);
    setWuduIndex(0);
    setStepIndex(0);
    setScreen("wudu");
  }

  function reset() {
    setScreen("pick");
    setPrayerId(null);
    setWuduIndex(0);
    setStepIndex(0);
  }

  function startPrayer() {
    setStepIndex(0);
    setScreen("pray");
  }

  const progressLabel =
    screen === "wudu"
      ? isWuduDua
        ? "Dua after wudu"
        : `Wudu · Step ${wuduIndex + 1} of ${WUDU_STEPS.length}`
      : screen === "pray" && currentStep && prayer
        ? `Step ${stepIndex + 1} of ${steps.length} · Rak'ah ${currentStep.rakah} of ${prayer.rakahs}`
        : "";

  const progressNow = screen === "wudu" ? wuduIndex + 1 : stepIndex + 1;
  const progressMax = screen === "wudu" ? wuduScreens.length : steps.length;

  return (
    <div className="space-y-4">
      <section ref={topRef} aria-labelledby="salah-guide-title" className={cardClass}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="salah-guide-title" className="font-display text-3xl sm:text-4xl">
              {screen === "pick"
                ? "Choose a prayer"
                : screen === "wudu"
                  ? "Wudu"
                  : screen === "done"
                    ? "Prayer complete"
                    : prayer
                      ? `${prayer.name} · ${prayer.rakahs} rak'ahs`
                      : "Salah"}
            </h2>
            {screen === "pick" ? (
              <p className={`${noteClass} mt-2`}>{"Tap a card to walk through wudu, then each rak'ah."}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            {screen !== "pick" ? (
              <button type="button" onClick={reset} className={secondaryBtn}>
                {"Choose another prayer"}
              </button>
            ) : null}
            <PrintPdfButton />
          </div>
        </div>

        {screen === "pick" ? (
          <>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PRAYERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => choose(item.id)}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 text-left transition-colors hover:border-[var(--gold-soft)]"
                >
                  <span className="block font-display text-xl text-[var(--ink)]">{item.name}</span>
                  <span className="mt-1 block text-sm font-medium text-[var(--ink)]">{`${item.rakahs} rak'ahs`}</span>
                  <span className={`mt-2 block ${noteClass}`}>{item.window}</span>
                </button>
              ))}
            </div>
            <p className={`${noteClass} mt-4`}>
              {"Witr is wajib in the Hanafi school and a confirmed Sunnah in the other schools."}
            </p>
            <div className="mt-6 space-y-2">
              <h3 className="font-display text-2xl">{"Before you pray"}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
                <li>{"Wudu (next — or skip if you already have it)."}</li>
                <li>{"Clean clothes covering the awrah."}</li>
                <li>{"A clean place."}</li>
                <li>
                  {"Facing the Qibla — "}
                  <Link href="/qibla-finder" className={linkClass}>
                    {"Qibla Finder"}
                  </Link>
                  {"."}
                </li>
                <li>
                  {"The prayer time has entered — "}
                  <Link href="/prayer-times" className={linkClass}>
                    {"Prayer Times"}
                  </Link>
                  {"."}
                </li>
              </ul>
            </div>
          </>
        ) : null}

        {screen === "wudu" && currentWudu ? (
          <>
            <p className={`${noteClass} mt-3`}>
              {"Wudu is based on Quran 5:6. Prayer is not valid without it. "}
              <button type="button" onClick={startPrayer} className={`${linkClass} print:hidden`}>
                {"Skip wudu — I already have wudu"}
              </button>
            </p>
            <Progress label={progressLabel} now={progressNow} max={progressMax} />
            <h3 className="mt-5 font-display text-2xl text-[var(--ink)]">{currentWudu.title}</h3>
            <p className="mt-2 text-sm font-medium uppercase tracking-wide text-[var(--muted)]">{currentWudu.times}</p>
            <p className="mt-2 leading-relaxed text-[var(--ink)]">{currentWudu.posture}</p>
            {currentWudu.source ? <p className={`${noteClass} mt-2`}>{currentWudu.source}</p> : null}
            <Recitation lines={currentWudu.lines} />
            {currentWudu.note ? <p className={`${noteClass} mt-4`}>{currentWudu.note}</p> : null}
            <Nav
              backLabel={wuduIndex === 0 ? "Back to prayers" : "Back"}
              nextLabel={isWuduDua ? "Start the prayer" : "Next"}
              extra={
                <button type="button" onClick={startPrayer} className={secondaryBtn}>
                  {"Skip wudu — I already have wudu"}
                </button>
              }
              onBack={() => {
                if (wuduIndex === 0) reset();
                else setWuduIndex((i) => i - 1);
              }}
              onNext={() => {
                if (isWuduDua) startPrayer();
                else setWuduIndex((i) => i + 1);
              }}
            />
          </>
        ) : null}

        {screen === "pray" && currentStep && prayer ? (
          <>
            <Progress label={progressLabel} now={progressNow} max={progressMax} />
            <p className="mt-4 text-sm font-medium uppercase tracking-wide text-[var(--muted)]">{`Rak'ah ${currentStep.rakah} of ${prayer.rakahs}`}</p>
            <h3 className="mt-1 font-display text-2xl text-[var(--ink)]">{currentStep.title}</h3>
            <p className="mt-2 leading-relaxed text-[var(--ink)]">{currentStep.posture}</p>
            {currentStep.source ? <p className={`${noteClass} mt-2`}>{currentStep.source}</p> : null}
            <Recitation lines={currentStep.lines} />
            {currentStep.link ? (
              <p className="mt-4">
                <Link href={currentStep.link.href} className={linkClass}>
                  {currentStep.link.label}
                </Link>
              </p>
            ) : null}
            {currentStep.note ? <p className={`${noteClass} mt-4`}>{currentStep.note}</p> : null}
            {prayer.id === "witr" && currentStep.id.startsWith("qunoot") ? (
              <p className={`${noteClass} mt-3`}>
                {"Witr is wajib in the Hanafi school and a confirmed Sunnah in the other schools."}
              </p>
            ) : null}
            <Nav
              backLabel={stepIndex === 0 ? "Back to wudu" : "Back"}
              nextLabel={stepIndex === steps.length - 1 ? "Finish" : "Next"}
              onBack={() => {
                if (stepIndex === 0) {
                  setWuduIndex(WUDU_STEPS.length);
                  setScreen("wudu");
                } else setStepIndex((i) => i - 1);
              }}
              onNext={() => {
                if (stepIndex === steps.length - 1) setScreen("done");
                else setStepIndex((i) => i + 1);
              }}
            />
          </>
        ) : null}

        {screen === "done" && prayer ? (
          <div className="mt-5 space-y-4">
            <p className="leading-relaxed text-[var(--ink)]">
              {`You have walked through ${prayer.name} (${prayer.rakahs} rak'ahs). Mark it on the tracker, then say the adhkar after salah.`}
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>
                <Link href="/prayer-tracker" className={linkClass}>
                  {"Prayer Tracker"}
                </Link>
              </li>
              <li>
                <Link href="/duas/dua-after-salah" className={linkClass}>
                  {"Dua after Salah"}
                </Link>
              </li>
              {prayer.id === "witr" ? (
                <li>
                  <Link href="/duas/dua-qunoot" className={linkClass}>
                    {"Dua Qunoot"}
                  </Link>
                </li>
              ) : null}
            </ul>
            <div className="flex flex-wrap gap-3 print:hidden">
              <button type="button" onClick={reset} className={primaryBtn}>
                {"Choose another prayer"}
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function Progress({ label, now, max }: { label: string; now: number; max: number }) {
  const width = max ? Math.round((now / max) * 100) : 0;
  return (
    <div className="mt-5">
      <p className="text-sm font-medium text-[var(--ink)]">{label}</p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={now}
        aria-label={label}
        className="mt-2 h-4 w-full overflow-hidden rounded-full bg-[var(--band)]"
      >
        <div className="h-full rounded-full bg-[var(--green-2)] transition-[width] duration-300" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function Nav({
  backLabel,
  nextLabel,
  extra,
  onBack,
  onNext,
}: {
  backLabel: string;
  nextLabel: string;
  extra?: ReactNode;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3 print:hidden">
      <button type="button" onClick={onBack} className={secondaryBtn}>
        {backLabel}
      </button>
      <button type="button" onClick={onNext} className={primaryBtn}>
        {nextLabel}
      </button>
      {extra}
    </div>
  );
}
