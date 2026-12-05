"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Keys this dashboard reads (other tools) and writes (its own data)   */
/* ------------------------------------------------------------------ */

const DASHBOARD_KEY = "tasbihhub-my-progress";
const TRACKER_KEY = "tasbihhub-prayer-tracker";
const PLANNER_KEY = "tasbihhub-khatm-planner";
const TIMES_KEY = "tasbihhub-prayer-times";
const DHIKR_STORE_KEY = "tasbihhub.store";
const LEGACY_COUNTER_KEYS = [
  "tasbih_counter_default",
  "tasbih_counter_tasbih",
  "tasbih_counter_istighfar",
  "tasbih_counter_dhikr",
  "tasbih_counter_durood",
  "tasbih_counter_zikr",
  "tasbih_counter_homepage-tasbih",
];

const GOALS = [33, 99, 100, 500, 1000] as const;
const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TOTAL_PAGES = 604;
const SAFE_PAGES_PER_DAY = 21;
const MAX_DAYS = 365;
const DAY_MS = 86400000;

type Prayer = (typeof PRAYERS)[number];
type Mark = "on-time" | "late" | "done";
type DayLog = Partial<Record<Prayer, Mark>>;
type Place = { city: string; country: string; label: string; method: number; school: 0 | 1 };
type Mode = "juz" | "pages" | "safe";
type Goal = (typeof GOALS)[number];
type DashState = { v: 1; goal: Goal; morning: Record<string, boolean>; evening: Record<string, boolean> };
type Row = {
  day: number;
  date: string;
  startPage: number;
  endPage: number;
  pages: number;
  juzFrom: number;
  juzTo: number;
  half: string;
  spare: boolean;
};

const JUZ: { n: number; name: string; a: number; b: number }[] = [
  { n: 1, name: "Alif Lam Mim", a: 1, b: 21 },
  { n: 2, name: "Sayaqul", a: 22, b: 41 },
  { n: 3, name: "Tilkar Rusul", a: 42, b: 62 },
  { n: 4, name: "Lan Tanalu", a: 62, b: 81 },
  { n: 5, name: "Wal Muhsanat", a: 82, b: 101 },
  { n: 6, name: "La Yuhibbullah", a: 102, b: 121 },
  { n: 7, name: "Wa Iza Sami'u", a: 122, b: 141 },
  { n: 8, name: "Wa Lau Annana", a: 142, b: 161 },
  { n: 9, name: "Qalal Mala'u", a: 162, b: 181 },
  { n: 10, name: "Wa'lamu", a: 182, b: 201 },
  { n: 11, name: "Ya'tazirun", a: 202, b: 221 },
  { n: 12, name: "Wa Mamin Da'bbah", a: 222, b: 241 },
  { n: 13, name: "Wa Ma Ubarri'u", a: 242, b: 261 },
  { n: 14, name: "Rubama", a: 262, b: 281 },
  { n: 15, name: "Subhanalladhi", a: 282, b: 301 },
  { n: 16, name: "Qala Alam", a: 302, b: 321 },
  { n: 17, name: "Iqtaraba", a: 322, b: 341 },
  { n: 18, name: "Qad Aflaha", a: 342, b: 361 },
  { n: 19, name: "Wa Qalallazina", a: 362, b: 381 },
  { n: 20, name: "Amman Khalaqa", a: 382, b: 401 },
  { n: 21, name: "Utlu Ma Uhiya", a: 402, b: 421 },
  { n: 22, name: "Wa Manyaqnut", a: 422, b: 441 },
  { n: 23, name: "Wa Mali", a: 442, b: 461 },
  { n: 24, name: "Faman Azlam", a: 462, b: 481 },
  { n: 25, name: "Ilayhi Yuraddu", a: 482, b: 502 },
  { n: 26, name: "Ha Mim", a: 502, b: 521 },
  { n: 27, name: "Qala Fama Khatbukum", a: 522, b: 541 },
  { n: 28, name: "Qad Sami'allah", a: 542, b: 561 },
  { n: 29, name: "Tabarakalladhi", a: 562, b: 581 },
  { n: 30, name: "Amma", a: 582, b: 604 },
];

const UNITS = JUZ.flatMap((j) => {
  const half = Math.ceil((j.b - j.a + 1) / 2);
  return [
    { juz: j.n, a: j.a, b: j.a + half - 1 },
    { juz: j.n, a: j.a + half, b: j.b },
  ];
});

const QUICK_LINKS: { href: string; label: string }[] = [
  { href: "/prayer-times", label: "Prayer Times" },
  { href: "/prayer-tracker", label: "Prayer Tracker" },
  { href: "/", label: "Tasbih Counter" },
  { href: "/quran-khatm-planner", label: "Quran Khatm Planner" },
  { href: "/ramadan-2027", label: "Ramadan 2027" },
  { href: "/qibla-finder", label: "Qibla Finder" },
  { href: "/zakat-calculator", label: "Zakat Calculator" },
  { href: "/duas", label: "Duas" },
  { href: "/adhkar", label: "Adhkar" },
];

const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";
const RESET_MESSAGE =
  "This will wipe your Prayer Tracker, Tasbih Counter, Quran Khatm Planner and this dashboard. It cannot be undone. Continue?";

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function localIso(d = new Date()): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseLocalIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDaysLocal(iso: string, n: number): string {
  const d = parseLocalIso(iso);
  d.setDate(d.getDate() + n);
  return localIso(d);
}

function gregorianLine(iso: string): string {
  const d = parseLocalIso(iso);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function parseUtcIso(text: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(t);
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return t;
}

function toUtcIso(t: number): string {
  const d = new Date(t);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

function addDaysUtc(iso: string, n: number): string {
  return toUtcIso((parseUtcIso(iso) as number) + n * DAY_MS);
}

function diffDaysUtc(from: string, to: string): number {
  return Math.round(((parseUtcIso(to) as number) - (parseUtcIso(from) as number)) / DAY_MS);
}

function fmtPlanDate(iso: string): string {
  const t = parseUtcIso(iso);
  if (t === null) return iso;
  const d = new Date(t);
  return `${d.getUTCDate()} ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function isGoal(value: unknown): value is Goal {
  return GOALS.includes(value as Goal);
}

function defaultDash(): DashState {
  return { v: 1, goal: 100, morning: {}, evening: {} };
}

function loadDash(): DashState {
  try {
    const raw = window.localStorage.getItem(DASHBOARD_KEY);
    const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
    if (!data || typeof data !== "object") return defaultDash();
    const morning = data.morning && typeof data.morning === "object" ? (data.morning as Record<string, boolean>) : {};
    const evening = data.evening && typeof data.evening === "object" ? (data.evening as Record<string, boolean>) : {};
    return { v: 1, goal: isGoal(data.goal) ? data.goal : 100, morning, evening };
  } catch {
    return defaultDash();
  }
}

function saveDash(state: DashState) {
  try {
    window.localStorage.setItem(DASHBOARD_KEY, JSON.stringify(state));
  } catch {
    /* storage may be blocked */
  }
}

function loadPlace(): Place | null {
  try {
    const raw = window.localStorage.getItem(TIMES_KEY);
    const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
    if (!data || typeof data.city !== "string" || typeof data.country !== "string") return null;
    return {
      city: data.city,
      country: data.country,
      label: typeof data.label === "string" ? data.label : data.city,
      method: typeof data.method === "number" ? data.method : 3,
      school: data.school === 1 ? 1 : 0,
    };
  } catch {
    return null;
  }
}

function loadDays(): Record<string, DayLog> {
  try {
    const raw = window.localStorage.getItem(TRACKER_KEY);
    const data = raw ? (JSON.parse(raw) as { days?: Record<string, DayLog> }) : null;
    if (!data || typeof data !== "object" || !data.days) return {};
    return data.days;
  } catch {
    return {};
  }
}

function prayedCount(log: DayLog | undefined): number {
  if (!log) return 0;
  return PRAYERS.filter((p) => log[p]).length;
}

function isComplete(log: DayLog | undefined): boolean {
  return prayedCount(log) === 5;
}

function trackerStarted(days: Record<string, DayLog>): boolean {
  return Object.values(days).some((log) => log && PRAYERS.some((p) => log[p]));
}

function currentStreak(days: Record<string, DayLog>, today: string): number {
  let iso = today;
  if (!isComplete(days[iso])) iso = addDaysLocal(iso, -1);
  let n = 0;
  while (isComplete(days[iso])) {
    n += 1;
    iso = addDaysLocal(iso, -1);
  }
  return n;
}

function bestStreak(days: Record<string, DayLog>): number {
  const keys = Object.keys(days)
    .filter((k) => isComplete(days[k]))
    .sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const key of keys) {
    if (prev && addDaysLocal(prev, 1) === key) run += 1;
    else run = 1;
    if (run > best) best = run;
    prev = key;
  }
  return best;
}

function readDhikr(today: string): { started: boolean; todayCount: number } {
  try {
    const raw = window.localStorage.getItem(DHIKR_STORE_KEY);
    if (raw) {
      const store = JSON.parse(raw) as {
        stats?: { lifetime?: number; byDay?: Record<string, number> };
        counters?: Record<string, { count?: number }>;
      };
      const byDay = store.stats?.byDay ?? {};
      const lifetime = store.stats?.lifetime ?? 0;
      const counters = store.counters ?? {};
      const started =
        lifetime > 0 ||
        Object.values(byDay).some((n) => typeof n === "number" && n > 0) ||
        Object.values(counters).some((c) => (c?.count ?? 0) > 0);
      if (started) return { started: true, todayCount: typeof byDay[today] === "number" ? byDay[today] : 0 };
    }
  } catch {
    /* fall through to legacy counter keys */
  }

  let todayCount = 0;
  let started = false;
  for (const key of LEGACY_COUNTER_KEYS) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as { count?: number };
      const count = typeof parsed.count === "number" ? parsed.count : 0;
      if (count > 0) {
        started = true;
        todayCount += count;
      }
    } catch {
      /* ignore broken legacy rows */
    }
  }
  return { started, todayCount };
}

function spread(total: number, days: number): number[] {
  const base = Math.floor(total / days);
  const extra = total % days;
  return Array.from({ length: days }, (_, i) => base + (i < extra ? 1 : 0));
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

function settingsError(start: string, days: number, mode: Mode): string | null {
  if (parseUtcIso(start) === null) return "bad start";
  if (!Number.isInteger(days) || days < 1) return "bad days";
  if (days > MAX_DAYS) return "too long";
  if (mode === "safe" && days < Math.ceil(TOTAL_PAGES / SAFE_PAGES_PER_DAY)) return "safe too short";
  return null;
}

function buildPlan(start: string, days: number, mode: Mode): Row[] | null {
  if (settingsError(start, days, mode)) return null;
  const dateOf = (i: number) => addDaysUtc(start, i);
  const rows: Row[] = [];

  if (mode === "juz" && days <= 60) {
    const counts = juzUnitCounts(days);
    let u = 0;
    counts.forEach((count, i) => {
      const u0 = u;
      const u1 = u + count;
      u = u1;
      const first = UNITS[u0];
      const last = UNITS[u1 - 1];
      rows.push({
        day: i + 1,
        date: dateOf(i),
        startPage: first.a,
        endPage: last.b,
        pages: last.b - first.a + 1,
        juzFrom: first.juz,
        juzTo: last.juz,
        half: first.juz === last.juz && count === 1 ? (u0 % 2 === 0 ? "first half" : "second half") : "",
        spare: false,
      });
    });
    return rows;
  }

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
        spare: true,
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
      spare: false,
    });
  });
  return rows;
}

function uniquePages(rows: Row[]): number {
  const seen = new Set<number>();
  for (const row of rows) {
    if (row.spare) continue;
    for (let p = row.startPage; p <= row.endPage; p += 1) seen.add(p);
  }
  return seen.size;
}

function juzLabel(row: Row): string {
  if (row.juzFrom === row.juzTo) {
    return `Juz ${row.juzFrom}${row.half ? ` (${row.half})` : ""}`;
  }
  return `Juz ${row.juzFrom}–${row.juzTo}`;
}

function loadPlan(today: string): {
  started: boolean;
  start: string;
  finish: string;
  daysLeft: number;
  pagesDone: number;
  todayRow: Row | null;
} | null {
  try {
    const raw = window.localStorage.getItem(PLANNER_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!data || typeof data !== "object") return null;
    const start = typeof data.start === "string" ? data.start : "";
    const days = typeof data.days === "number" ? data.days : NaN;
    const mode: Mode = data.mode === "pages" || data.mode === "safe" ? data.mode : "juz";
    if (settingsError(start, days, mode)) return null;
    const rows = buildPlan(start, days, mode);
    if (!rows) return null;
    const done = Array.isArray(data.done)
      ? data.done.filter((d): d is number => Number.isInteger(d) && (d as number) >= 1 && (d as number) <= days)
      : [];
    const finish = addDaysUtc(start, days - 1);
    const daysLeft = today <= finish ? Math.max(0, diffDaysUtc(today, finish) + 1) : 0;
    return {
      started: true,
      start,
      finish,
      daysLeft,
      pagesDone: uniquePages(rows.filter((row) => done.includes(row.day))),
      todayRow: rows.find((row) => row.date === today && !row.spare) ?? null,
    };
  } catch {
    return null;
  }
}

function GoalRing({ count, goal }: { count: number; goal: number }) {
  const size = 112;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = goal > 0 ? Math.min(1, count / goal) : 0;
  return (
    <div className="relative mx-auto size-[112px]">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--green-2)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl tabular-nums text-[var(--ink)]">{Math.round(pct * 100)}%</span>
        <span className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{`of ${goal}`}</span>
      </div>
    </div>
  );
}

export default function MyProgress() {
  const [today, setToday] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [place, setPlace] = useState<Place | null>(null);
  const [hijri, setHijri] = useState("");
  const [days, setDays] = useState<Record<string, DayLog>>({});
  const [dhikr, setDhikr] = useState({ started: false, todayCount: 0 });
  const [plan, setPlan] = useState<ReturnType<typeof loadPlan>>(null);
  const [dash, setDash] = useState<DashState>(defaultDash());

  useEffect(() => {
    const iso = localIso();
    setToday(iso);
    setDays(loadDays());
    setDhikr(readDhikr(iso));
    setPlan(loadPlan(iso));
    setPlace(loadPlace());
    setDash(loadDash());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!place) {
      setHijri("");
      return;
    }
    const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(place.city)}&country=${encodeURIComponent(place.country)}&method=${place.method}&school=${place.school}`;
    let cancelled = false;
    void fetch(url, { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (cancelled || json?.code !== 200) return;
        const h = json.data?.date?.hijri;
        const day = String(h?.day ?? "").replace(/^0/, "");
        const month = String(h?.month?.en ?? "");
        const year = String(h?.year ?? "");
        if (day && month && year) setHijri(`${day} ${month} ${year}`);
      })
      .catch(() => {
        /* Hijri is optional when Aladhan is unreachable */
      });
    return () => {
      cancelled = true;
    };
  }, [place]);

  function updateDash(next: DashState) {
    setDash(next);
    saveDash(next);
  }

  function resetAll() {
    if (!window.confirm(RESET_MESSAGE)) return;
    try {
      window.localStorage.removeItem(DASHBOARD_KEY);
      window.localStorage.removeItem(TRACKER_KEY);
      window.localStorage.removeItem(PLANNER_KEY);
      window.localStorage.removeItem(DHIKR_STORE_KEY);
      for (const key of LEGACY_COUNTER_KEYS) window.localStorage.removeItem(key);
      for (let i = window.localStorage.length - 1; i >= 0; i -= 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith("tasbih_counter_")) window.localStorage.removeItem(key);
      }
    } catch {
      /* storage may be blocked */
    }
    window.location.reload();
  }

  const todayIso = today ?? "";
  const prayersStarted = trackerStarted(days);
  const prayedToday = prayedCount(days[todayIso]);
  const streak = todayIso ? currentStreak(days, todayIso) : 0;
  const best = bestStreak(days);
  const weekDays = useMemo(() => {
    if (!todayIso) return [];
    return Array.from({ length: 7 }, (_, i) => addDaysLocal(todayIso, i - 6));
  }, [todayIso]);

  if (!loaded || !todayIso) {
    return (
      <div className={cardClass}>
        <p className={noteClass}>{"Loading your progress…"}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-[var(--ink)]">
        {gregorianLine(todayIso)}
        {hijri ? ` · ${hijri}` : null}
        {!place ? (
          <>
            {" · "}
            <Link href="/prayer-times" className={linkClass}>
              {"Set your city"}
            </Link>
          </>
        ) : null}
      </p>

      <section aria-labelledby="mp-glance-title" className={cardClass}>
        <h2 id="mp-glance-title" className="font-display text-3xl sm:text-4xl">
          {"Today at a glance"}
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          <li>
            <Link
              href="/prayer-tracker"
              className="block rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-5 text-center hover:border-[var(--gold-soft)]"
            >
              <span className="block font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">
                {prayersStarted ? `${prayedToday}/5` : "not started yet"}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{"Prayers today"}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="block rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-5 text-center hover:border-[var(--gold-soft)]"
            >
              <span className="block font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">
                {dhikr.started ? dhikr.todayCount.toLocaleString() : "not started yet"}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{"Dhikr today"}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/quran-khatm-planner"
              className="block rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-5 text-center hover:border-[var(--gold-soft)]"
            >
              <span className="block font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">
                {plan ? `${plan.pagesDone}/${TOTAL_PAGES}` : "not started yet"}
              </span>
              <span className="mt-1 block text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{"Khatm pages"}</span>
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="mp-prayer-title" className={cardClass}>
        <h2 id="mp-prayer-title" className="font-display text-3xl sm:text-4xl">
          {"Prayer streak"}
        </h2>
        {prayersStarted ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4 text-center">
                <div className="font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">{streak}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{"Current streak"}</div>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4 text-center">
                <div className="font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">{best}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{"Best streak"}</div>
              </div>
            </div>
            <p className={`${noteClass} mt-4`}>{"This week"}</p>
            <ul className="mt-3 grid grid-cols-7 gap-2">
              {weekDays.map((iso) => {
                const d = parseLocalIso(iso);
                const log = days[iso] ?? {};
                return (
                  <li key={iso} className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-1 py-2 text-center">
                    <span className={`block text-xs ${iso === todayIso ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                      {iso === todayIso ? "Today" : WEEKDAYS[d.getDay()]}
                    </span>
                    <span className="mt-2 flex justify-center gap-0.5" aria-label={`${prayedCount(log)} of 5 prayed`}>
                      {PRAYERS.map((prayer) => (
                        <span key={prayer} className={`size-2 rounded-full ${log[prayer] ? "bg-[var(--green-2)]" : "bg-[var(--line)]"}`} />
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="mt-4">
            <Link href="/prayer-tracker" className={linkClass}>
              {"You haven't tracked a prayer yet — start today →"}
            </Link>
          </p>
        )}
        <p className="mt-5">
          <Link href="/prayer-tracker" className={linkClass}>
            {"Open Prayer Tracker →"}
          </Link>
        </p>
      </section>

      <section aria-labelledby="mp-dhikr-title" className={cardClass}>
        <h2 id="mp-dhikr-title" className="font-display text-3xl sm:text-4xl">
          {"Dhikr today"}
        </h2>
        {dhikr.started ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <GoalRing count={dhikr.todayCount} goal={dash.goal} />
            <div>
              <p className="font-display text-4xl tabular-nums text-[var(--ink)]">{dhikr.todayCount.toLocaleString()}</p>
              <p className={noteClass}>{`counted today · goal ${dash.goal}`}</p>
              <p className={`${noteClass} mt-3`}>{"Daily goal"}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {GOALS.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    aria-pressed={dash.goal === goal}
                    onClick={() => updateDash({ ...dash, goal })}
                    className={
                      dash.goal === goal
                        ? "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--green)] bg-[var(--green)] px-4 py-2 text-sm font-semibold text-[#f7f3ea] dark:text-[#14241c]"
                        : secondaryBtn
                    }
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-4">
            <Link href="/" className={linkClass}>
              {"You haven't counted any dhikr yet — start today →"}
            </Link>
          </p>
        )}
        <p className="mt-5">
          <Link href="/" className={linkClass}>
            {"Open Tasbih Counter →"}
          </Link>
        </p>
      </section>

      <section aria-labelledby="mp-khatm-title" className={cardClass}>
        <h2 id="mp-khatm-title" className="font-display text-3xl sm:text-4xl">
          {"Quran khatm"}
        </h2>
        {plan ? (
          <>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4">
                <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">{"Start date"}</dt>
                <dd className="mt-1 font-display text-xl text-[var(--ink)]">{fmtPlanDate(plan.start)}</dd>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4">
                <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">{"Finish date"}</dt>
                <dd className="mt-1 font-display text-xl text-[var(--ink)]">{fmtPlanDate(plan.finish)}</dd>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4">
                <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">{"Days left"}</dt>
                <dd className="mt-1 font-display text-xl tabular-nums text-[var(--ink)]">{plan.daysLeft}</dd>
              </div>
            </dl>
            <div className="mt-5">
              <div className="flex items-end justify-between gap-3">
                <p className="font-medium text-[var(--ink)]">{`${plan.pagesDone} of ${TOTAL_PAGES} pages`}</p>
                <p className="tabular-nums text-sm text-[var(--muted)]">{`${Math.round((plan.pagesDone / TOTAL_PAGES) * 100)}%`}</p>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_PAGES} aria-valuenow={plan.pagesDone}>
                <div className="h-full rounded-full bg-[var(--green-2)]" style={{ width: `${Math.min(100, (plan.pagesDone / TOTAL_PAGES) * 100)}%` }} />
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
              <p className="text-xs uppercase tracking-wide text-[var(--muted)]">{"Today's portion"}</p>
              {plan.todayRow ? (
                <p className="mt-1 font-display text-2xl text-[var(--ink)]">
                  {`${juzLabel(plan.todayRow)} · ${plan.todayRow.pages} ${plan.todayRow.pages === 1 ? "page" : "pages"}`}
                </p>
              ) : todayIso < plan.start ? (
                <p className={`mt-1 ${noteClass}`}>{`Plan starts on ${fmtPlanDate(plan.start)}.`}</p>
              ) : (
                <p className={`mt-1 ${noteClass}`}>{"No reading is scheduled for today."}</p>
              )}
            </div>
          </>
        ) : (
          <p className="mt-4">
            <Link href="/quran-khatm-planner" className={linkClass}>
              {"You haven't started a khatm plan yet — start today →"}
            </Link>
          </p>
        )}
        <p className="mt-5">
          <Link href="/quran-khatm-planner" className={linkClass}>
            {"Open Khatm Planner →"}
          </Link>
        </p>
      </section>

      <section aria-labelledby="mp-adhkar-title" className={cardClass}>
        <h2 id="mp-adhkar-title" className="font-display text-3xl sm:text-4xl">
          {"Adhkar today"}
        </h2>
        <ul className="mt-4 space-y-3">
          <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3">
            <label className="flex items-center gap-3 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={Boolean(dash.morning[todayIso])}
                onChange={(event) =>
                  updateDash({
                    ...dash,
                    morning: { ...dash.morning, [todayIso]: event.target.checked },
                  })
                }
                className="size-5 accent-[var(--green)]"
              />
              {"Morning adhkar done"}
            </label>
            <Link href="/adhkar/morning-adhkar" className={linkClass}>
              {"Open Morning Adhkar →"}
            </Link>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3">
            <label className="flex items-center gap-3 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={Boolean(dash.evening[todayIso])}
                onChange={(event) =>
                  updateDash({
                    ...dash,
                    evening: { ...dash.evening, [todayIso]: event.target.checked },
                  })
                }
                className="size-5 accent-[var(--green)]"
              />
              {"Evening adhkar done"}
            </label>
            <Link href="/adhkar/evening-adhkar" className={linkClass}>
              {"Open Evening Adhkar →"}
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="mp-links-title" className={cardClass}>
        <h2 id="mp-links-title" className="font-display text-3xl sm:text-4xl">
          {"Quick links"}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {QUICK_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm text-[var(--ink)] hover:border-[var(--gold-soft)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={cardClass}>
        <p className="leading-relaxed text-[var(--ink)]">
          {"Everything on this page is saved in your browser on your device only. No account, no server, no sync."}
        </p>
        <button type="button" onClick={resetAll} className={`${secondaryBtn} mt-4`}>
          {"Reset all my data"}
        </button>
      </section>
    </div>
  );
}
