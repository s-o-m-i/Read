"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const DAY_MS = 86400000;
const GREG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const GREG_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TABLE_YEAR = 1448;

const MONTHS: { n: number; en: string; ar: string; meaning: string }[] = [
  { n: 1, en: "Muharram", ar: "محرم", meaning: "The sacred month" },
  { n: 2, en: "Safar", ar: "صفر", meaning: "The empty month" },
  { n: 3, en: "Rabi al-Awwal", ar: "ربيع الأول", meaning: "The first spring" },
  { n: 4, en: "Rabi al-Thani", ar: "ربيع الآخر", meaning: "The second spring" },
  { n: 5, en: "Jumada al-Ula", ar: "جمادى الأولى", meaning: "The first dry month" },
  { n: 6, en: "Jumada al-Akhirah", ar: "جمادى الآخرة", meaning: "The last dry month" },
  { n: 7, en: "Rajab", ar: "رجب", meaning: "The honoured month" },
  { n: 8, en: "Sha'ban", ar: "شعبان", meaning: "The month of separation" },
  { n: 9, en: "Ramadan", ar: "رمضان", meaning: "The month of fasting" },
  { n: 10, en: "Shawwal", ar: "شوال", meaning: "The month of hunting" },
  { n: 11, en: "Dhul-Qa'dah", ar: "ذو القعدة", meaning: "The month of rest" },
  { n: 12, en: "Dhul-Hijjah", ar: "ذو الحجة", meaning: "The month of Hajj" },
];

const KEY_DATES: { name: string; hijri: string; greg: string; href?: string }[] = [
  { name: "Isra wal Mi'raj", hijri: "27 Rajab 1448", greg: "Tue 5 Jan 2027" },
  { name: "Shab-e-Barat", hijri: "15 Sha'ban 1448", greg: "Sat 23 Jan 2027" },
  { name: "First day of Ramadan", hijri: "1 Ramadan 1448", greg: "Mon 8 Feb 2027", href: "/ramadan-2027" },
  { name: "Laylatul Qadr", hijri: "27 Ramadan 1448", greg: "Sat 6 Mar 2027" },
  { name: "Eid al-Fitr", hijri: "1 Shawwal 1448", greg: "Tue 9 Mar 2027" },
  { name: "Day of Arafah", hijri: "9 Dhul-Hijjah 1448", greg: "Sat 15 May 2027" },
  { name: "Eid al-Adha", hijri: "10 Dhul-Hijjah 1448", greg: "Sun 16 May 2027" },
  { name: "Islamic New Year", hijri: "1 Muharram 1449", greg: "Sun 6 Jun 2027" },
  { name: "Ashura", hijri: "10 Muharram 1449", greg: "Tue 15 Jun 2027" },
  { name: "Mawlid", hijri: "12 Rabi al-Awwal 1449", greg: "Sat 14 Aug 2027" },
  { name: "Isra wal Mi'raj", hijri: "27 Rajab 1449", greg: "Sat 25 Dec 2027" },
];

const PAKISTAN_NOTE =
  "These dates use the Umm al-Qura calendar. In Pakistan the final dates depend on the moon sighting by the Central Ruet-e-Hilal Committee and can differ by a day — for example, Eid al-Fitr 2027 is 9 March on this calendar but is expected on Wednesday 10 March in Pakistan.";

const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--green)] px-6 py-3 text-base font-semibold text-[#f7f3ea] disabled:opacity-60 dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";
const alertClass =
  "rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100";
const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 text-left font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-2.5 align-top";
const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";

type HijriParts = { day: number; month: number; year: number };
type CalDay = { hijriDay: number; gy: number; gm: number; gd: number; wd: number };
type Converted = {
  weekday: string;
  gDay: number;
  gMonth: number;
  gYear: number;
  hDay: number;
  hMonth: number;
  hYear: number;
  monthLength: number;
};

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function monthName(n: number) {
  return MONTHS[n - 1]?.en ?? `Month ${n}`;
}

function prettyGreg(day: number, month: number, year: number) {
  return `${day} ${GREG_MONTHS[month - 1]} ${year}`;
}

function localIso(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function isoToDmy(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { d, m, y };
}

function dmyToIso(d: number, m: number, y: number) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function hijriFormatter() {
  return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    timeZone: "UTC",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
}

function hijriOf(ms: number, fmt: Intl.DateTimeFormat): HijriParts {
  const bag: Record<string, string> = {};
  for (const part of fmt.formatToParts(new Date(ms))) {
    if (part.type !== "literal") bag[part.type] = part.value;
  }
  return { day: parseInt(bag.day, 10), month: parseInt(bag.month, 10), year: parseInt(bag.year, 10) };
}

function utcNoon(y: number, m: number, d: number) {
  return Date.UTC(y, m - 1, d, 12, 0, 0);
}

function gregOf(ms: number) {
  const d = new Date(ms);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay() };
}

function cmpHijri(h: HijriParts, hy: number, hm: number) {
  if (h.year !== hy) return h.year - hy;
  return h.month - hm;
}

function daysInHijriMonth(hy: number, hm: number, fmt: Intl.DateTimeFormat): CalDay[] {
  const gy = Math.floor(hy * 0.970224 + 621.577);
  let lo = utcNoon(gy - 3, 1, 1);
  let hi = utcNoon(gy + 3, 12, 31);
  let found = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2 / DAY_MS) * DAY_MS;
    const cmp = cmpHijri(hijriOf(mid, fmt), hy, hm);
    if (cmp === 0) {
      found = mid;
      break;
    }
    if (cmp < 0) lo = mid + DAY_MS;
    else hi = mid - DAY_MS;
  }
  if (found < 0) return [];
  let ms = found;
  while (cmpHijri(hijriOf(ms - DAY_MS, fmt), hy, hm) === 0) ms -= DAY_MS;
  const days: CalDay[] = [];
  while (days.length < 32) {
    const h = hijriOf(ms, fmt);
    if (h.year !== hy || h.month !== hm) break;
    const g = gregOf(ms);
    days.push({ hijriDay: h.day, gy: g.y, gm: g.m, gd: g.d, wd: g.wd });
    ms += DAY_MS;
  }
  return days;
}

function monthLength(hy: number, hm: number, fmt: Intl.DateTimeFormat) {
  return daysInHijriMonth(hy, hm, fmt).length;
}

async function getJson(url: string) {
  const response = await fetch(url, { cache: "no-store", redirect: "follow" });
  const json = await response.json();
  if (!response.ok || json?.code !== 200) throw new Error("Aladhan request failed");
  return json;
}

function parseAladhanDate(json: {
  data?: {
    hijri?: { date?: string; day?: string; weekday?: { en?: string }; month?: { number?: number; en?: string }; year?: string };
    gregorian?: { date?: string; day?: string; weekday?: { en?: string }; month?: { number?: number; en?: string }; year?: string };
  };
}): Converted | null {
  const hijri = json.data?.hijri;
  const greg = json.data?.gregorian;
  const hDate = String(hijri?.date ?? "");
  const gDate = String(greg?.date ?? "");
  const [hd, hm] = hDate.split("-").map(Number);
  const hy = Number(hDate.split("-")[2]);
  const [gd, gm] = gDate.split("-").map(Number);
  const gy = Number(gDate.split("-")[2]);
  const hDay = Number(hijri?.day ?? hd);
  const hMonth = Number(hijri?.month?.number ?? hm);
  const hYear = Number(hijri?.year ?? hy);
  const gDay = Number(greg?.day ?? gd);
  const gMonth = Number(greg?.month?.number ?? gm);
  const gYear = Number(greg?.year ?? gy);
  if (!hDay || !hMonth || !hYear || !gDay || !gMonth || !gYear) return null;
  return {
    weekday: String(greg?.weekday?.en || hijri?.weekday?.en || ""),
    gDay,
    gMonth,
    gYear,
    hDay,
    hMonth,
    hYear,
    monthLength: 0,
  };
}

function resultText(c: Converted) {
  return `${c.weekday ? `${c.weekday}, ` : ""}${prettyGreg(c.gDay, c.gMonth, c.gYear)} = ${c.hDay} ${monthName(c.hMonth)} ${c.hYear} (${c.monthLength} days)`;
}

export default function HijriConverter() {
  const fmtRef = useRef<Intl.DateTimeFormat | null>(null);
  const requestId = useRef(0);
  const [hero, setHero] = useState("");
  const [heroError, setHeroError] = useState(false);
  const [gregIso, setGregIso] = useState("");
  const [hDay, setHDay] = useState(1);
  const [hMonth, setHMonth] = useState(1);
  const [hYear, setHYear] = useState(TABLE_YEAR);
  const [converted, setConverted] = useState<Converted | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [viewYear, setViewYear] = useState(TABLE_YEAR);
  const [viewMonth, setViewMonth] = useState(6);
  const [todayIso, setTodayIso] = useState("");
  const [tableRows, setTableRows] = useState<{ n: number; en: string; ar: string; meaning: string; days: number }[]>([]);
  const [yearSpan, setYearSpan] = useState("");
  const [lastDir, setLastDir] = useState<"g" | "h">("g");

  const fmt = () => {
    if (!fmtRef.current) fmtRef.current = hijriFormatter();
    return fmtRef.current;
  };

  const calendarDays = useMemo(() => {
    if (!todayIso) return [];
    try {
      return daysInHijriMonth(viewYear, viewMonth, fmt());
    } catch {
      return [];
    }
  }, [todayIso, viewYear, viewMonth]);

  async function convertGregorian(iso: string) {
    const { d, m, y } = isoToDmy(iso);
    if (!d || !m || !y) return;
    const id = ++requestId.current;
    setBusy(true);
    setError("");
    try {
      const json = await getJson(`https://api.aladhan.com/v1/gToH?date=${pad2(d)}-${pad2(m)}-${y}`);
      if (requestId.current !== id) return;
      const parsed = parseAladhanDate(json);
      if (!parsed) throw new Error("empty");
      parsed.monthLength = monthLength(parsed.hYear, parsed.hMonth, fmt());
      setConverted(parsed);
      setHDay(parsed.hDay);
      setHMonth(parsed.hMonth);
      setHYear(parsed.hYear);
      setGregIso(iso);
      setLastDir("g");
    } catch {
      if (requestId.current !== id) return;
      setError("Could not convert that date — try again in a moment.");
    } finally {
      if (requestId.current === id) setBusy(false);
    }
  }

  async function convertHijri(day: number, month: number, year: number) {
    const id = ++requestId.current;
    setBusy(true);
    setError("");
    try {
      const json = await getJson(`https://api.aladhan.com/v1/hToG?date=${pad2(day)}-${pad2(month)}-${year}`);
      if (requestId.current !== id) return;
      const parsed = parseAladhanDate(json);
      if (!parsed) throw new Error("empty");
      parsed.monthLength = monthLength(parsed.hYear, parsed.hMonth, fmt());
      setConverted(parsed);
      setGregIso(dmyToIso(parsed.gDay, parsed.gMonth, parsed.gYear));
      setHDay(parsed.hDay);
      setHMonth(parsed.hMonth);
      setHYear(parsed.hYear);
      setLastDir("h");
    } catch {
      if (requestId.current !== id) return;
      setError("Could not convert that Hijri date — check the day, month and year.");
    } finally {
      if (requestId.current === id) setBusy(false);
    }
  }

  useEffect(() => {
    const iso = localIso();
    setTodayIso(iso);
    setGregIso(iso);
    try {
      const formatter = fmt();
      const todayH = hijriOf(utcNoon(...(iso.split("-").map(Number) as [number, number, number])), formatter);
      setViewYear(todayH.year);
      setViewMonth(todayH.month);
      setHDay(todayH.day);
      setHMonth(todayH.month);
      setHYear(todayH.year);
      const rows = MONTHS.map((month) => ({
        ...month,
        days: monthLength(TABLE_YEAR, month.n, formatter),
      }));
      setTableRows(rows);
      const first = daysInHijriMonth(TABLE_YEAR, 1, formatter)[0];
      const lastMonth = daysInHijriMonth(TABLE_YEAR, 12, formatter);
      const last = lastMonth[lastMonth.length - 1];
      const total = rows.reduce((sum, row) => sum + row.days, 0);
      if (first && last) {
        setYearSpan(
          `${TABLE_YEAR} AH runs ${prettyGreg(first.gd, first.gm, first.gy)} – ${prettyGreg(last.gd, last.gm, last.gy)}, ${total} days.`,
        );
      }
    } catch {
      /* calendar is optional if Intl umalqura is missing */
    }

    const { d, m, y } = isoToDmy(iso);
    void getJson(`https://api.aladhan.com/v1/gToH?date=${pad2(d)}-${pad2(m)}-${y}`)
      .then((json) => {
        const parsed = parseAladhanDate(json);
        if (!parsed) throw new Error("empty");
        parsed.monthLength = monthLength(parsed.hYear, parsed.hMonth, fmt());
        setHero(
          parsed.weekday
            ? `Today is ${parsed.weekday}, ${prettyGreg(parsed.gDay, parsed.gMonth, parsed.gYear)} · ${parsed.hDay} ${monthName(parsed.hMonth)} ${parsed.hYear}`
            : `Today is ${prettyGreg(parsed.gDay, parsed.gMonth, parsed.gYear)} · ${parsed.hDay} ${monthName(parsed.hMonth)} ${parsed.hYear}`,
        );
        setConverted(parsed);
        setHDay(parsed.hDay);
        setHMonth(parsed.hMonth);
        setHYear(parsed.hYear);
        setLastDir("g");
      })
      .catch(() => {
        setHeroError(true);
      });
  }, []);

  function shiftMonth(delta: number) {
    let month = viewMonth + delta;
    let year = viewYear;
    if (month < 1) {
      month = 12;
      year -= 1;
    } else if (month > 12) {
      month = 1;
      year += 1;
    }
    setViewMonth(month);
    setViewYear(year);
  }

  async function swap() {
    if (lastDir === "g") await convertHijri(hDay, hMonth, hYear);
    else await convertGregorian(gregIso);
  }

  async function copyResult() {
    if (!converted) return;
    try {
      await navigator.clipboard.writeText(resultText(converted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const pads = calendarDays[0]?.wd ?? 0;

  return (
    <div className="space-y-6">
      <section aria-labelledby="hdc-today-title" className={cardClass}>
        <h2 id="hdc-today-title" className="font-display text-3xl sm:text-4xl">
          {"Today's Hijri date"}
        </h2>
        {hero ? (
          <p className="mt-4 font-display text-2xl leading-snug text-[var(--ink)] sm:text-3xl">{hero}</p>
        ) : heroError ? (
          <p role="alert" className={`${alertClass} mt-4`}>
            {"Could not load today's Hijri date — try again in a moment."}
          </p>
        ) : (
          <p className={`${noteClass} mt-4`}>{"Loading today's Hijri date…"}</p>
        )}
        <p className={`${noteClass} mt-3`}>{"From the Aladhan API (Umm al-Qura). After Maghrib the next Hijri date has begun."}</p>
      </section>

      <section aria-labelledby="hdc-convert-title" className={cardClass}>
        <h2 id="hdc-convert-title" className="font-display text-3xl sm:text-4xl">
          {"Two-way converter"}
        </h2>
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              void convertGregorian(gregIso);
            }}
          >
            <label className="block font-medium text-[var(--ink)]" htmlFor="hdc-greg">
              {"Gregorian date"}
            </label>
            <input
              id="hdc-greg"
              type="date"
              value={gregIso}
              onChange={(event) => setGregIso(event.target.value)}
              className={inputClass}
            />
            <button type="submit" className={primaryBtn} disabled={busy || !gregIso}>
              {"Convert to Hijri"}
            </button>
          </form>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              void convertHijri(hDay, hMonth, hYear);
            }}
          >
            <p className="font-medium text-[var(--ink)]">{"Hijri date"}</p>
            <div className="grid grid-cols-3 gap-2">
              <label className="block text-sm text-[var(--muted)]">
                {"Day"}
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={hDay}
                  onChange={(event) => setHDay(Number(event.target.value))}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="block text-sm text-[var(--muted)]">
                {"Month"}
                <select value={hMonth} onChange={(event) => setHMonth(Number(event.target.value))} className={`${inputClass} mt-1`}>
                  {MONTHS.map((month) => (
                    <option key={month.n} value={month.n}>
                      {month.en}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm text-[var(--muted)]">
                {"Year"}
                <input
                  type="number"
                  min={1}
                  max={2000}
                  value={hYear}
                  onChange={(event) => setHYear(Number(event.target.value))}
                  className={`${inputClass} mt-1`}
                />
              </label>
            </div>
            <button type="submit" className={primaryBtn} disabled={busy}>
              {"Convert to Gregorian"}
            </button>
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={secondaryBtn} onClick={() => void swap()} disabled={busy}>
            {"Swap"}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => void copyResult()} disabled={!converted}>
            {copied ? "Copied" : "Copy result"}
          </button>
        </div>
        {error ? (
          <p role="alert" className={`${alertClass} mt-4`}>
            {error}
          </p>
        ) : null}
        {converted ? (
          <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5">
            <p className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
              {`${converted.hDay} ${monthName(converted.hMonth)} ${converted.hYear}`}
            </p>
            <p className="mt-2 text-[var(--ink)]">
              {`${converted.weekday ? `${converted.weekday}, ` : ""}${prettyGreg(converted.gDay, converted.gMonth, converted.gYear)}`}
            </p>
            <p className={`${noteClass} mt-2`}>
              {`${monthName(converted.hMonth)} ${converted.hYear} is ${converted.monthLength} days long.`}
            </p>
          </div>
        ) : busy ? (
          <p className={`${noteClass} mt-4`}>{"Converting…"}</p>
        ) : null}
      </section>

      <section aria-labelledby="hdc-cal-title" className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="hdc-cal-title" className="font-display text-3xl sm:text-4xl">
              {"Month calendar"}
            </h2>
            <p className={`${noteClass} mt-2`}>
              {`${monthName(viewMonth)} ${viewYear} · Umm al-Qura. Tap a day to convert it.`}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" className={secondaryBtn} onClick={() => shiftMonth(-1)}>
              {"Previous month"}
            </button>
            <button type="button" className={secondaryBtn} onClick={() => shiftMonth(1)}>
              {"Next month"}
            </button>
          </div>
        </div>
        {calendarDays.length ? (
          <>
            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
              {WEEKDAYS.map((w) => (
                <div key={w} className="py-1">
                  {w}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: pads }).map((_, i) => (
                <div key={`pad-${i}`} />
              ))}
              {calendarDays.map((day) => {
                const iso = dmyToIso(day.gd, day.gm, day.gy);
                const isToday = iso === todayIso;
                const isSel = converted && converted.gDay === day.gd && converted.gMonth === day.gm && converted.gYear === day.gy;
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => void convertGregorian(iso)}
                    aria-current={isToday ? "date" : undefined}
                    className={`min-h-16 rounded-xl border px-1 py-2 text-center ${
                      isToday
                        ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                        : isSel
                          ? "border-[var(--gold-soft)] bg-[var(--band)] text-[var(--ink)]"
                          : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                    }`}
                  >
                    <span className="block font-display text-xl tabular-nums">{day.hijriDay}</span>
                    <span className={`mt-1 block text-[11px] ${isToday ? "opacity-90" : "text-[var(--muted)]"}`}>
                      {`${day.gd} ${GREG_SHORT[day.gm - 1]}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className={`${noteClass} mt-4`}>{"Loading the month calendar…"}</p>
        )}
      </section>

      <section aria-labelledby="hdc-keys-title" className={cardClass}>
        <h2 id="hdc-keys-title" className="font-display text-3xl sm:text-4xl">
          {"Key dates in 2027"}
        </h2>
        <p className={`${noteClass} mt-2`}>{PAKISTAN_NOTE}</p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} aria-label="Key dates in 2027">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className={th}>
                  {"Occasion"}
                </th>
                <th scope="col" className={th}>
                  {"Hijri"}
                </th>
                <th scope="col" className={th}>
                  {"Gregorian"}
                </th>
                <th scope="col" className={th}>
                  {"Status"}
                </th>
              </tr>
            </thead>
            <tbody>
              {KEY_DATES.map((row) => (
                <tr key={`${row.name}-${row.hijri}`}>
                  <td className={`${td} font-medium text-[var(--ink)]`}>
                    {row.href ? (
                      <Link href={row.href} className={linkClass}>
                        {row.name}
                      </Link>
                    ) : (
                      row.name
                    )}
                  </td>
                  <td className={td}>{row.hijri}</td>
                  <td className={td}>{row.greg}</td>
                  <td className={td}>{"expected"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="hdc-months-title" className={cardClass}>
        <h2 id="hdc-months-title" className="font-display text-3xl sm:text-4xl">
          {"The 12 months"}
        </h2>
        <p className={`${noteClass} mt-2`}>
          {yearSpan || "Month lengths are computed from the Umm al-Qura calendar in this browser."}
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} aria-label="The 12 Hijri months">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className={th}>
                  {"Month"}
                </th>
                <th scope="col" className={th}>
                  {"Arabic"}
                </th>
                <th scope="col" className={th}>
                  {"Meaning"}
                </th>
                <th scope="col" className={th}>
                  {`${TABLE_YEAR} days`}
                </th>
              </tr>
            </thead>
            <tbody>
              {(tableRows.length ? tableRows : MONTHS.map((month) => ({ ...month, days: 0 }))).map((row) => (
                <tr key={row.n}>
                  <td className={`${td} font-medium text-[var(--ink)]`}>{row.en}</td>
                  <td className={td}>
                    <span className="font-arabic" dir="rtl" lang="ar">
                      {row.ar}
                    </span>
                  </td>
                  <td className={td}>{row.meaning}</td>
                  <td className={`${td} tabular-nums`}>{row.days || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
