"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

/* ------------------------------------------------------------------ */
/* The verified juz table from the spec (Madinah mushaf, 604 pages).   */
/* Boundaries and page ranges copied exactly. Traditional names        */
/* confirmed against amalkit.com/quran/juz on 6 Dec 2026 (all 30).     */
/* Shared mid-pages: 62 (Juz 3+4) and 502 (Juz 25+26).                 */
/* ------------------------------------------------------------------ */

type Juz = { n: number; name: string; from: string; to: string; a: number; b: number };

const JUZ: Juz[] = [
  { n: 1, name: "Alif Lam Mim", from: "Al-Fatiha 1:1", to: "Al-Baqarah 2:141", a: 1, b: 21 },
  { n: 2, name: "Sayaqul", from: "Al-Baqarah 2:142", to: "Al-Baqarah 2:252", a: 22, b: 41 },
  { n: 3, name: "Tilkar Rusul", from: "Al-Baqarah 2:253", to: "Aal-e-Imran 3:92", a: 42, b: 62 },
  { n: 4, name: "Lan Tanalu", from: "Aal-e-Imran 3:93", to: "An-Nisa 4:23", a: 62, b: 81 },
  { n: 5, name: "Wal Muhsanat", from: "An-Nisa 4:24", to: "An-Nisa 4:147", a: 82, b: 101 },
  { n: 6, name: "La Yuhibbullah", from: "An-Nisa 4:148", to: "Al-Ma'idah 5:81", a: 102, b: 121 },
  { n: 7, name: "Wa Iza Sami'u", from: "Al-Ma'idah 5:82", to: "Al-An'am 6:110", a: 122, b: 141 },
  { n: 8, name: "Wa Lau Annana", from: "Al-An'am 6:111", to: "Al-A'raf 7:87", a: 142, b: 161 },
  { n: 9, name: "Qalal Mala'u", from: "Al-A'raf 7:88", to: "Al-Anfal 8:40", a: 162, b: 181 },
  { n: 10, name: "Wa'lamu", from: "Al-Anfal 8:41", to: "At-Tawbah 9:92", a: 182, b: 201 },
  { n: 11, name: "Ya'tazirun", from: "At-Tawbah 9:93", to: "Hud 11:5", a: 202, b: 221 },
  { n: 12, name: "Wa Mamin Da'bbah", from: "Hud 11:6", to: "Yusuf 12:52", a: 222, b: 241 },
  { n: 13, name: "Wa Ma Ubarri'u", from: "Yusuf 12:53", to: "Ibrahim 14:52", a: 242, b: 261 },
  { n: 14, name: "Rubama", from: "Al-Hijr 15:1", to: "An-Nahl 16:128", a: 262, b: 281 },
  { n: 15, name: "Subhanalladhi", from: "Al-Isra 17:1", to: "Al-Kahf 18:74", a: 282, b: 301 },
  { n: 16, name: "Qala Alam", from: "Al-Kahf 18:75", to: "Ta-Ha 20:135", a: 302, b: 321 },
  { n: 17, name: "Iqtaraba", from: "Al-Anbiya 21:1", to: "Al-Hajj 22:78", a: 322, b: 341 },
  { n: 18, name: "Qad Aflaha", from: "Al-Mu'minun 23:1", to: "Al-Furqan 25:20", a: 342, b: 361 },
  { n: 19, name: "Wa Qalallazina", from: "Al-Furqan 25:21", to: "An-Naml 27:55", a: 362, b: 381 },
  { n: 20, name: "Amman Khalaqa", from: "An-Naml 27:56", to: "Al-Ankabut 29:45", a: 382, b: 401 },
  { n: 21, name: "Utlu Ma Uhiya", from: "Al-Ankabut 29:46", to: "Al-Ahzab 33:30", a: 402, b: 421 },
  { n: 22, name: "Wa Manyaqnut", from: "Al-Ahzab 33:31", to: "Ya-Sin 36:27", a: 422, b: 441 },
  { n: 23, name: "Wa Mali", from: "Ya-Sin 36:28", to: "Az-Zumar 39:31", a: 442, b: 461 },
  { n: 24, name: "Faman Azlam", from: "Az-Zumar 39:32", to: "Fussilat 41:46", a: 462, b: 481 },
  { n: 25, name: "Ilayhi Yuraddu", from: "Fussilat 41:47", to: "Al-Jathiyah 45:37", a: 482, b: 502 },
  { n: 26, name: "Ha Mim", from: "Al-Ahqaf 46:1", to: "Adh-Dhariyat 51:30", a: 502, b: 521 },
  { n: 27, name: "Qala Fama Khatbukum", from: "Adh-Dhariyat 51:31", to: "Al-Hadid 57:29", a: 522, b: 541 },
  { n: 28, name: "Qad Sami'allah", from: "Al-Mujadilah 58:1", to: "At-Tahrim 66:12", a: 542, b: 561 },
  { n: 29, name: "Tabarakalladhi", from: "Al-Mulk 67:1", to: "Al-Mursalat 77:50", a: 562, b: 581 },
  { n: 30, name: "Amma", from: "An-Naba 78:1", to: "An-Nas 114:6", a: 582, b: 604 },
];

const TOTAL_PAGES = 604;
const SAFE_PAGES_PER_DAY = 21;
const MAX_DAYS = 365;
const DAY_MS = 86400000;
const STORAGE_KEY = "tasbihhub-khatm-planner";
const STORAGE_VERSION = 1;
const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;

/** Each juz cut into two halves (by pages) — the smallest unit a juz plan can use. */
const UNITS = JUZ.flatMap((j) => {
  const half = Math.ceil((j.b - j.a + 1) / 2);
  return [
    { juz: j.n, a: j.a, b: j.a + half - 1 },
    { juz: j.n, a: j.a + half, b: j.b },
  ];
});

/* ------------------------------------------------------------------ */
/* Dates (plain YYYY-MM-DD strings, UTC arithmetic — no time zones)     */
/* ------------------------------------------------------------------ */

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseIso(text: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(t);
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return t;
}

function toIso(t: number): string {
  const d = new Date(t);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function addDays(iso: string, n: number): string {
  return toIso((parseIso(iso) as number) + n * DAY_MS);
}

function diffDays(from: string, to: string): number {
  return Math.round(((parseIso(to) as number) - (parseIso(from) as number)) / DAY_MS);
}

function fmtDate(iso: string, withWeekday = true): string {
  const d = new Date(parseIso(iso) as number);
  const base = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return withWeekday ? `${WEEKDAYS[d.getUTCDay()]} ${base}` : base;
}

function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/* Plan maths (client-side, no API)                                     */
/* ------------------------------------------------------------------ */

type Mode = "juz" | "pages" | "safe";

type Row = {
  day: number;
  date: string;
  startPage: number;
  endPage: number;
  pages: number;
  juzFrom: number;
  juzTo: number;
  half: string;
  startLabel: string;
  endLabel: string;
  spare: boolean;
  split: number[];
};

type Settings = { start: string; days: number; mode: Mode };

/** Spread `total` over `days` as evenly as possible, extras on the first days. */
function spread(total: number, days: number): number[] {
  const base = Math.floor(total / days);
  const extra = total % days;
  return Array.from({ length: days }, (_, i) => base + (i < extra ? 1 : 0));
}

/** One day's pages split across the five prayers (extras on the earlier prayers). */
function prayerSplit(pages: number): number[] {
  return spread(pages, 5);
}

function juzOfPage(page: number): [number, number] {
  const hits = JUZ.filter((j) => page >= j.a && page <= j.b).map((j) => j.n);
  return [Math.min(...hits), Math.max(...hits)];
}

function juzUnitCounts(days: number): number[] {
  if (days <= 30) {
    if (30 % days === 0 || 60 % days === 0) return Array(days).fill(60 / days);
    return spread(30, days).map((x) => x * 2);
  }
  return spread(60, days);
}

/** Validate the settings. Returns an error message, or null when the plan can be built. */
function settingsError(start: string, days: number, mode: Mode): string | null {
  if (parseIso(start) === null) return "Choose a start date.";
  if (!Number.isInteger(days) || days < 1) {
    return "The plan needs at least 1 day — the end date cannot be before the start date.";
  }
  if (days > MAX_DAYS) return "That is more than a year — choose an end date within 365 days of the start.";
  if (mode === "safe" && days < Math.ceil(TOTAL_PAGES / SAFE_PAGES_PER_DAY)) {
    return "The 29-day safe plan (21 pages a day) needs at least 29 days.";
  }
  return null;
}

function buildPlan(settings: Settings): Row[] | null {
  const { start, days, mode } = settings;
  if (settingsError(start, days, mode)) return null;

  const rows: Row[] = [];
  const dateOf = (i: number) => addDays(start, i);

  if (mode === "juz" && days <= 60) {
    const counts = juzUnitCounts(days);
    let u = 0;
    counts.forEach((count, i) => {
      const u0 = u;
      const u1 = u + count;
      u = u1;
      const first = UNITS[u0];
      const last = UNITS[u1 - 1];
      const startsClean = u0 % 2 === 0;
      const endsClean = u1 % 2 === 0;
      const pages = last.b - first.a + 1;
      rows.push({
        day: i + 1,
        date: dateOf(i),
        startPage: first.a,
        endPage: last.b,
        pages,
        juzFrom: first.juz,
        juzTo: last.juz,
        half: first.juz === last.juz && count === 1 ? (startsClean ? "first half" : "second half") : "",
        startLabel: startsClean ? JUZ[first.juz - 1].from : `Page ${first.a} (middle of Juz ${first.juz})`,
        endLabel: endsClean ? JUZ[last.juz - 1].to : `Page ${last.b} (middle of Juz ${last.juz})`,
        spare: false,
        split: prayerSplit(pages),
      });
    });
    return rows;
  }

  // By pages (also used for juz plans longer than 60 days, and for the 21-pages-a-day safe plan).
  let counts: number[];
  if (mode === "safe") {
    counts = [];
    let left = TOTAL_PAGES;
    for (let i = 0; i < days; i += 1) {
      const take = Math.min(SAFE_PAGES_PER_DAY, left);
      counts.push(take);
      left -= take;
    }
  } else {
    counts = spread(TOTAL_PAGES, days);
  }
  let page = 1;
  counts.forEach((count, i) => {
    if (count === 0) {
      rows.push({
        day: i + 1,
        date: dateOf(i),
        startPage: 0,
        endPage: 0,
        pages: 0,
        juzFrom: 0,
        juzTo: 0,
        half: "",
        startLabel: "",
        endLabel: "",
        spare: true,
        split: [0, 0, 0, 0, 0],
      });
      return;
    }
    const s = page;
    const e = page + count - 1;
    page = e + 1;
    rows.push({
      day: i + 1,
      date: dateOf(i),
      startPage: s,
      endPage: e,
      pages: count,
      juzFrom: juzOfPage(s)[0],
      juzTo: juzOfPage(e)[1],
      half: "",
      startLabel: s === 1 ? "Al-Fatiha 1:1" : `Page ${s}`,
      endLabel: e === TOTAL_PAGES ? "An-Nas 114:6" : `Page ${e}`,
      spare: false,
      split: prayerSplit(count),
    });
  });
  return rows;
}

/** Distinct pages covered by the given rows (a page shared by two juz counts once). */
function uniquePages(rows: Row[]): number {
  const seen = new Set<number>();
  for (const row of rows) {
    if (row.spare) continue;
    for (let p = row.startPage; p <= row.endPage; p += 1) seen.add(p);
  }
  return seen.size;
}

function juzText(row: Row): { numbers: string; names: string } {
  if (row.juzFrom === row.juzTo) {
    return {
      numbers: `Juz ${row.juzFrom}${row.half ? ` (${row.half})` : ""}`,
      names: JUZ[row.juzFrom - 1].name,
    };
  }
  return {
    numbers: `Juz ${row.juzFrom}–${row.juzTo}`,
    names: `${JUZ[row.juzFrom - 1].name} → ${JUZ[row.juzTo - 1].name}`,
  };
}

/** The day's pages cut into five consecutive sittings, one per prayer. */
function sittings(row: Row): { prayer: string; text: string }[] {
  let page = row.startPage;
  return PRAYERS.map((prayer, i) => {
    const count = row.split[i];
    if (count === 0) return { prayer, text: "—" };
    const s = page;
    const e = page + count - 1;
    page = e + 1;
    return { prayer, text: s === e ? `page ${s}` : `pages ${s}–${e}` };
  });
}

/* ------------------------------------------------------------------ */
/* Defaults, presets and storage                                        */
/* ------------------------------------------------------------------ */

const RAMADAN_START = "2027-02-08";
const DEFAULT_SETTINGS: Settings = { start: RAMADAN_START, days: 30, mode: "juz" };
const SAFE_SETTINGS: Settings = { start: RAMADAN_START, days: 30, mode: "safe" };

type Saved = { settings: Settings; done: number[] };

function loadSaved(): Saved | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Record<string, unknown> | null;
    if (!data || typeof data !== "object") return null;
    const start = typeof data.start === "string" ? data.start : "";
    const days = typeof data.days === "number" ? data.days : NaN;
    const mode: Mode = data.mode === "pages" || data.mode === "safe" ? data.mode : "juz";
    // Start date and length are enough to rebuild a plan, whatever version saved it.
    if (settingsError(start, days, mode)) {
      if (!settingsError(start, days, "juz")) return { settings: { start, days, mode: "juz" }, done: [] };
      return null;
    }
    const sameVersion = data.v === STORAGE_VERSION && Array.isArray(data.done);
    const done = sameVersion
      ? (data.done as unknown[]).filter((d): d is number => Number.isInteger(d) && (d as number) >= 1 && (d as number) <= days)
      : [];
    return { settings: { start, days, mode }, done };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Styles (same family as the other tools)                              */
/* ------------------------------------------------------------------ */

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--green)] px-6 py-3 text-base font-semibold text-[#f7f3ea] disabled:opacity-60 dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";
const activeBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--green)] bg-[var(--green)] px-4 py-2 text-sm font-semibold text-[#f7f3ea] dark:text-[#14241c]";
const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8 print:border print:shadow-none";
const subClass = "space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5";
const alertClass =
  "rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100";
const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-2.5 align-top";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--ink)]">
        {label}
      </label>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

const PRESET_DAYS = [7, 15, 20, 30, 60];

export default function KhatmPlanner() {
  const [active, setActive] = useState<Settings>(DEFAULT_SETTINGS);
  const [done, setDone] = useState<Set<number>>(() => new Set());
  const [pendingStart, setPendingStart] = useState(DEFAULT_SETTINGS.start);
  const [pendingEnd, setPendingEnd] = useState(addDays(DEFAULT_SETTINGS.start, DEFAULT_SETTINGS.days - 1));
  const [pendingMode, setPendingMode] = useState<Mode>(DEFAULT_SETTINGS.mode);
  const [today, setToday] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const started = useRef(false);

  // Restore the saved plan once, after the first paint (the server markup shows the default plan).
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void Promise.resolve().then(() => {
      const saved = loadSaved();
      if (saved) {
        setActive(saved.settings);
        setDone(new Set(saved.done));
        setPendingStart(saved.settings.start);
        setPendingEnd(addDays(saved.settings.start, saved.settings.days - 1));
        setPendingMode(saved.settings.mode);
      }
      setLoaded(true);
    });
  }, []);

  // Today's date (device time), refreshed every minute so the page rolls over at midnight.
  useEffect(() => {
    const update = () => setToday(localToday());
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 60000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  // One localStorage key holds the plan and every ticked day.
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ v: STORAGE_VERSION, start: active.start, days: active.days, mode: active.mode, done: [...done].sort((a, b) => a - b) }),
      );
    } catch {
      /* storage may be blocked — the planner still works for this visit */
    }
  }, [loaded, active, done]);

  const rows = useMemo(() => buildPlan(active) ?? (buildPlan(DEFAULT_SETTINGS) as Row[]), [active]);
  const readingRows = rows.filter((row) => !row.spare);
  const readingDays = readingRows.length;
  const totalPages = uniquePages(rows);
  const totalJuz = new Set(
    readingRows.flatMap((r) => Array.from({ length: r.juzTo - r.juzFrom + 1 }, (_, i) => r.juzFrom + i)),
  ).size;
  const lastDate = rows[rows.length - 1].date;

  /* ------------------------- Pending inputs ------------------------- */

  const pendingDays = parseIso(pendingStart) !== null && parseIso(pendingEnd) !== null ? diffDays(pendingStart, pendingEnd) + 1 : NaN;
  let inputError: string | null = null;
  if (parseIso(pendingStart) === null) inputError = "Choose a start date.";
  else if (parseIso(pendingEnd) === null) inputError = "Choose an end date, or pick one of the presets.";
  else inputError = settingsError(pendingStart, pendingDays, pendingMode);
  const longJuzNote = !inputError && pendingMode === "juz" && pendingDays > 60;
  const heavyNote = !inputError && pendingDays >= 1 && TOTAL_PAGES / pendingDays > 60;

  function confirmReplace(): boolean {
    if (done.size === 0) return true;
    return window.confirm("Building a new plan clears the days you have ticked off. Continue?");
  }

  function applySettings(next: Settings) {
    if (next.start === active.start && next.days === active.days && next.mode === active.mode) return;
    if (!confirmReplace()) return;
    setActive(next);
    setDone(new Set());
    setPendingStart(next.start);
    setPendingEnd(addDays(next.start, next.days - 1));
    setPendingMode(next.mode);
  }

  function changeStart(value: string) {
    const keep = Number.isFinite(pendingDays) && pendingDays >= 1 ? pendingDays : 30;
    setPendingStart(value);
    if (parseIso(value) !== null) setPendingEnd(addDays(value, keep - 1));
  }

  function pickPreset(days: number) {
    if (parseIso(pendingStart) === null) return;
    setPendingEnd(addDays(pendingStart, days - 1));
  }

  function buildPending() {
    if (inputError) return;
    applySettings({ start: pendingStart, days: pendingDays, mode: pendingMode });
  }

  function resetAll() {
    if (!window.confirm("Start a new plan? Your current plan and every ticked day will be cleared from this browser.")) return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setActive(DEFAULT_SETTINGS);
    setDone(new Set());
    setPendingStart(DEFAULT_SETTINGS.start);
    setPendingEnd(addDays(DEFAULT_SETTINGS.start, DEFAULT_SETTINGS.days - 1));
    setPendingMode(DEFAULT_SETTINGS.mode);
  }

  function toggle(day: number) {
    setDone((current) => {
      const next = new Set(current);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  }

  /* ------------------------- Progress + catch-up ------------------------- */

  const doneCount = readingRows.filter((r) => done.has(r.day)).length;
  const percent = readingDays > 0 ? Math.round((doneCount / readingDays) * 100) : 0;
  const unchecked = readingRows.filter((r) => !done.has(r.day));
  const pagesLeft = uniquePages(unchecked);
  const isRamadanPlan = active.start === RAMADAN_START && (active.days === 30 || active.days === 29);
  // A Ramadan plan counts the month as 29 days, so a 29-day month never leaves a juz unread.
  const lastCountedDay = isRamadanPlan ? Math.min(rows.length, 29) : rows.length;
  const todayDay = today ? diffDays(active.start, today) + 1 : null;
  let daysLeft = lastCountedDay;
  if (todayDay !== null && todayDay >= 1) {
    const dayRow = rows[todayDay - 1];
    const todayDone = dayRow && !dayRow.spare ? done.has(dayRow.day) : false;
    daysLeft = Math.max(0, lastCountedDay - todayDay + (todayDone ? 0 : 1));
  }
  const allDone = readingDays > 0 && doneCount === readingDays;

  /* ------------------------- Today's portion ------------------------- */

  const todayRow = todayDay !== null && todayDay >= 1 && todayDay <= rows.length ? rows[todayDay - 1] : null;

  function todayCard(): ReactNode {
    if (today === null) {
      return <p className={noteClass}>{"Checking today’s date…"}</p>;
    }
    if (allDone) {
      return (
        <div className="space-y-2">
          <p className="font-display text-3xl">{"Your plan is complete — Alhamdulillah"}</p>
          <p className="leading-relaxed text-[var(--ink)]">
            {`All ${readingDays} reading days are ticked off: the whole Quran from Al-Fatiha (1:1) to An-Nas (114:6).`}
          </p>
        </div>
      );
    }
    if (todayDay !== null && todayDay < 1) {
      const wait = Math.abs(todayDay) + 1;
      return (
        <div className="space-y-2">
          <p className="font-display text-3xl">{`Your plan starts on ${fmtDate(active.start)}`}</p>
          <p className="leading-relaxed text-[var(--ink)]">{`That is ${wait} ${wait === 1 ? "day" : "days"} from today. Day 1 is ${juzText(rows[0]).numbers}: ${rows[0].startLabel} to ${rows[0].endLabel}.`}</p>
        </div>
      );
    }
    if (todayDay !== null && todayDay > rows.length) {
      return (
        <div className="space-y-2">
          <p className="font-display text-3xl">{`Your plan ended on ${fmtDate(lastDate)}`}</p>
          <p className="leading-relaxed text-[var(--ink)]">
            {`${pagesLeft} ${pagesLeft === 1 ? "page is" : "pages are"} still unticked. Tick the days you have read, keep reading steadily, or start a new plan below.`}
          </p>
        </div>
      );
    }
    if (todayRow && todayRow.spare) {
      return (
        <div className="space-y-2">
          <p className="font-display text-3xl">{`Day ${todayRow.day} — spare day`}</p>
          <p className="leading-relaxed text-[var(--ink)]">{"Nothing is scheduled today. Use it to catch up on any unticked days."}</p>
        </div>
      );
    }
    if (todayRow) {
      const { numbers, names } = juzText(todayRow);
      const isDone = done.has(todayRow.day);
      return (
        <div className="space-y-4">
          <div>
            <p className="font-display text-3xl">{`Day ${todayRow.day} — ${numbers}`}</p>
            <p className="text-sm text-[var(--muted)]">{`${fmtDate(todayRow.date)} · ${names}`}</p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-3">
            <div className={subClass}>
              <dt className="text-sm text-[var(--muted)]">{"Start at"}</dt>
              <dd className="font-medium text-[var(--ink)]">{todayRow.startLabel}</dd>
            </div>
            <div className={subClass}>
              <dt className="text-sm text-[var(--muted)]">{"Stop at"}</dt>
              <dd className="font-medium text-[var(--ink)]">{todayRow.endLabel}</dd>
            </div>
            <div className={subClass}>
              <dt className="text-sm text-[var(--muted)]">{"Pages"}</dt>
              <dd className="font-medium text-[var(--ink)]">{`${todayRow.startPage}–${todayRow.endPage} (${todayRow.pages})`}</dd>
            </div>
          </dl>
          <ul className="grid gap-2 sm:grid-cols-5">
            {sittings(todayRow).map((s, i) => (
              <li key={s.prayer} className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm">
                <span className="block font-medium text-[var(--ink)]">{`After ${s.prayer}`}</span>
                <span className="text-[var(--muted)]">{`${s.text}${todayRow.split[i] > 0 ? ` · ${todayRow.split[i]}` : ""}`}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => toggle(todayRow.day)} className={isDone ? secondaryBtn : primaryBtn}>
            {isDone ? "Today is ticked off — undo" : "Mark today as done"}
          </button>
        </div>
      );
    }
    return null;
  }

  const isPreset = (settings: Settings) =>
    active.start === settings.start && active.days === settings.days && active.mode === settings.mode;

  return (
    <div className="space-y-6">
      {/* ------------------------- Plan inputs ------------------------- */}
      <section aria-labelledby="kp-setup-title" className={`${cardClass} print:hidden`}>
        <h2 id="kp-setup-title" className="font-display text-3xl sm:text-4xl">{"Build your khatm plan"}</h2>

        <div className="mt-5 space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => applySettings(DEFAULT_SETTINGS)} className={isPreset(DEFAULT_SETTINGS) ? activeBtn : primaryBtn}>
                {"Ramadan 2027 — 1 juz a day"}
              </button>
              <button type="button" onClick={() => applySettings(SAFE_SETTINGS)} className={isPreset(SAFE_SETTINGS) ? activeBtn : primaryBtn}>
                {"Ramadan 2027 — 29-day safe plan"}
              </button>
            </div>
            <p className={noteClass}>
              {"A 30-day plan at one juz a day leaves one juz unread if Ramadan turns out to be 29 days. The safe plan is 21 pages a day: it finishes on day 29 whether the month is 29 or 30 days (day 29 is 16 pages; day 30 is spare)."}
            </p>
            <p className={noteClass}>
              {"Ramadan dates are expected, not final: first fast expected Monday 8 February 2027, last fast about Tuesday 9 March. The moon sighting decides — if Ramadan starts a day later, move the start date by a day."}
            </p>
          </div>

          <div className={subClass}>
            <h3 className="font-display text-2xl">{"Or set your own"}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="kp-start" label="Start date">
                <input id="kp-start" type="date" value={pendingStart} onChange={(event) => changeStart(event.target.value)} className={inputClass} />
              </Field>
              <Field id="kp-end" label="End date (custom)">
                <input id="kp-end" type="date" value={pendingEnd} onChange={(event) => setPendingEnd(event.target.value)} className={inputClass} />
              </Field>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-[var(--ink)]">{"Finish in"}</p>
              <div className="flex flex-wrap gap-2">
                {PRESET_DAYS.map((n) => (
                  <button key={n} type="button" onClick={() => pickPreset(n)} className={pendingDays === n ? activeBtn : secondaryBtn} aria-pressed={pendingDays === n}>
                    {`${n} days`}
                  </button>
                ))}
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-[var(--ink)]">{"Plan type"}</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {(
                  [
                    ["juz", "By juz"],
                    ["pages", "By pages"],
                    ["safe", "21 pages a day (29-day safe plan)"],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="flex min-h-11 items-center gap-2 text-[var(--ink)]">
                    <input type="radio" name="kp-mode" value={value} checked={pendingMode === value} onChange={() => setPendingMode(value)} className="size-4 accent-[var(--green)]" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {inputError ? (
              <p role="alert" className={alertClass}>{inputError}</p>
            ) : (
              <p className={noteClass}>
                {`${pendingDays} ${pendingDays === 1 ? "day" : "days"}: ${fmtDate(pendingStart)} to ${fmtDate(pendingEnd)}.`}
                {longJuzNote ? " A juz is split into halves at most, so plans longer than 60 days are built by pages." : ""}
                {heavyNote ? ` That is about ${Math.ceil(TOTAL_PAGES / pendingDays)} pages a day — a heavy pace.` : ""}
              </p>
            )}
            <button type="button" onClick={buildPending} disabled={Boolean(inputError)} className={primaryBtn}>
              {"Build my plan"}
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------- Today's portion ------------------------- */}
      <section aria-labelledby="kp-today-title" className={`${cardClass} print:hidden`} aria-live="polite">
        <h2 id="kp-today-title" className="mb-4 font-display text-3xl sm:text-4xl">{"Today’s portion"}</h2>
        {todayCard()}
      </section>

      {/* ------------------------- Progress ------------------------- */}
      <section aria-labelledby="kp-progress-title" className={cardClass}>
        <h2 id="kp-progress-title" className="font-display text-3xl sm:text-4xl">{"Your progress"}</h2>
        <p className="mt-3 text-lg font-semibold text-[var(--ink)]">{`${doneCount} of ${readingDays} days done — ${percent}%`}</p>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Khatm progress"
          className="mt-3 h-4 w-full overflow-hidden rounded-full bg-[var(--band)]"
        >
          <div className="h-full rounded-full bg-[var(--green-2)] transition-[width] duration-300" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-4 rounded-xl bg-[var(--band)] px-4 py-3 text-[var(--ink)]">
          {pagesLeft === 0
            ? "0 pages left — the whole Quran is ticked off."
            : daysLeft > 0
              ? `${pagesLeft} pages left, ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left — ${Math.ceil(pagesLeft / daysLeft)} pages a day to catch up`
              : `${pagesLeft} pages left, 0 days left — the plan’s last day has passed; keep reading steadily or start a new plan.`}
        </p>
        {isRamadanPlan ? (
          <p className={`${noteClass} mt-2`}>{"Ramadan plan: the month is counted as 29 days here, so a 29-day month never leaves anything unread."}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <PrintPdfButton />
          <button type="button" onClick={resetAll} className={secondaryBtn}>
            {"Start a new plan"}
          </button>
        </div>
        <p className={`${noteClass} mt-3 print:hidden`}>{"Your plan and ticked days are saved in this browser only — no account."}</p>
      </section>

      {/* ------------------------- Plan table ------------------------- */}
      <section aria-labelledby="kp-table-title" className={cardClass}>
        <h2 id="kp-table-title" className="font-display text-3xl sm:text-4xl">{"Your day-by-day plan"}</h2>
        <p className={`${noteClass} mt-2`}>
          {`${fmtDate(active.start)} to ${fmtDate(lastDate)}. Under each page count: the pages for Fajr · Dhuhr · Asr · Maghrib · Isha.`}
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--line)] print:overflow-visible" tabIndex={0} aria-label="Day-by-day Quran khatm plan">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm print:min-w-0">
            <thead>
              <tr>
                <th scope="col" className={th}>{"Day"}</th>
                <th scope="col" className={th}>{"Date"}</th>
                <th scope="col" className={th}>{"Juz"}</th>
                <th scope="col" className={th}>{"Starts at"}</th>
                <th scope="col" className={th}>{"Ends at"}</th>
                <th scope="col" className={th}>{"Pages"}</th>
                <th scope="col" className={th}>{"Done"}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const isToday = today === row.date;
                const checked = done.has(row.day);
                const { numbers, names } = row.spare ? { numbers: "", names: "" } : juzText(row);
                return (
                  <tr
                    key={row.day}
                    aria-current={isToday ? "date" : undefined}
                    className={`${isToday ? "bg-[var(--gold-soft)]/30" : checked ? "bg-[var(--band)]/60" : ""}`}
                  >
                    <td className={`${td} font-medium text-[var(--ink)]`}>{row.day}</td>
                    <td className={`${td} whitespace-nowrap`}>{fmtDate(row.date)}</td>
                    {row.spare ? (
                      <td className={td} colSpan={4}>{"Spare day — catch up or rest"}</td>
                    ) : (
                      <>
                        <td className={td}>
                          <span className="block font-medium text-[var(--ink)]">{numbers}</span>
                          <span className="block text-xs text-[var(--muted)]">{names}</span>
                        </td>
                        <td className={td}>{row.startLabel}</td>
                        <td className={td}>{row.endLabel}</td>
                        <td className={`${td} whitespace-nowrap`}>
                          <span className="block text-[var(--ink)]">{`${row.startPage}–${row.endPage} (${row.pages})`}</span>
                          <span className="block text-xs tabular-nums text-[var(--muted)]">{row.split.join(" · ")}</span>
                        </td>
                      </>
                    )}
                    <td className={td}>
                      {row.spare ? null : (
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(row.day)}
                          aria-label={`Mark day ${row.day} done`}
                          className="size-6 accent-[var(--green)]"
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td className={`${td} font-semibold text-[var(--ink)]`} colSpan={7}>
                  {`Total: ${totalJuz} juz · ${totalPages} pages`}
                  {active.mode === "juz" && active.days <= 60
                    ? " (pages 62 and 502 are shared by two juz and count once)"
                    : ""}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        {active.mode !== "juz" || active.days > 60 ? (
          <p className={`${noteClass} mt-3`}>
            {"Plans built by pages show page numbers where a day does not start or end on a juz boundary; surah and ayah positions are shown for juz plans."}
          </p>
        ) : null}
      </section>
    </div>
  );
}
