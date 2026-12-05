"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Expected dates (always "expected" — the moon sighting decides)      */
/* ------------------------------------------------------------------ */

// Local-time midnight of the expected first fast (Mon 8 Feb 2027) and of Eid al-Fitr (Wed 10 Mar 2027).
const START_YMD: [number, number, number] = [2027, 1, 8];
const EID_YMD: [number, number, number] = [2027, 2, 10];
const DAY_MS = 86400000;

const METHODS: { id: number; name: string }[] = [
  { id: 1, name: "University of Islamic Sciences, Karachi" },
  { id: 2, name: "ISNA (North America)" },
  { id: 3, name: "Muslim World League" },
  { id: 4, name: "Umm al-Qura University, Makkah" },
  { id: 5, name: "Egyptian General Authority of Survey" },
  { id: 7, name: "University of Tehran" },
  { id: 8, name: "Gulf Region" },
  { id: 13, name: "Diyanet (Turkey)" },
  { id: 14, name: "Russia" },
  { id: 15, name: "Moonsighting Committee" },
];

const QUICK_CITIES: { city: string; country: string; label: string }[] = [
  { city: "Karachi", country: "PK", label: "Karachi, Pakistan" },
  { city: "Lahore", country: "PK", label: "Lahore, Pakistan" },
  { city: "Islamabad", country: "PK", label: "Islamabad, Pakistan" },
  { city: "London", country: "GB", label: "London, UK" },
  { city: "New York", country: "US", label: "New York, USA" },
  { city: "Toronto", country: "CA", label: "Toronto, Canada" },
  { city: "Dubai", country: "AE", label: "Dubai, UAE" },
  { city: "Makkah", country: "SA", label: "Makkah, Saudi Arabia" },
];

const STORAGE_KEY = "tasbihhub-ramadan-2027";
const ERROR_TEXT = "Could not load times for this city — check the spelling or try a nearby city";
const NO_LOCATION_NOTE = "Location is off or blocked — type your city below instead";

type Place = { city: string; country: string; label: string };
type Today = { fajr: string; maghrib: string; imsak: string; date: string; tz: string };
type Row = { day: number; date: string; weekday: string; fajr: string; maghrib: string };
type Notice = { kind: "info" | "problem"; text: string } | null;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Default calculation method for a country name or ISO code. Pakistan → 1; US / Canada / UK → 2; otherwise Muslim World League. */
function methodFor(country: string): number {
  const c = country.trim().toLowerCase();
  if (c === "pk" || c === "pakistan") return 1;
  if (
    ["us", "usa", "united states", "united states of america", "ca", "canada", "gb", "uk", "united kingdom", "england", "scotland", "wales"].includes(c)
  ) {
    return 2;
  }
  return 3;
}

/** "05:41 (PKT)" → "05:41" */
function cleanTime(raw: unknown): string {
  const match = /(\d{1,2}):(\d{2})/.exec(String(raw ?? ""));
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : "";
}

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Calendar parts of an instant as seen in a time zone (falls back to the device zone if the name is unknown). */
function wallParts(ms: number, tz?: string) {
  const options: Intl.DateTimeFormatOptions = {
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat("en-GB", { ...options, timeZone: tz });
  } catch {
    format = new Intl.DateTimeFormat("en-GB", options);
  }
  const bag: Record<string, string> = {};
  for (const part of format.formatToParts(new Date(ms))) bag[part.type] = part.value;
  return { y: +bag.year, m: +bag.month, d: +bag.day, h: +bag.hour % 24, mi: +bag.minute, s: +bag.second };
}

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function breakdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

async function getJson(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { cache: "no-store", signal });
  const json = await response.json();
  if (!response.ok || json?.code !== 200) throw new Error("Aladhan request failed");
  return json;
}

function aladhanUrl(kind: string, place: Place, method: number) {
  return `https://api.aladhan.com/v1/${kind}?city=${encodeURIComponent(place.city)}&country=${encodeURIComponent(place.country)}&method=${method}`;
}

/** Keep only the expected Ramadan days (8 Feb – 9 Mar 2027) from the Feb + Mar calendars. */
function ramadanRows(items: unknown[]): Row[] {
  const rows: Row[] = [];
  for (const raw of items) {
    const item = raw as {
      timings?: Record<string, string>;
      date?: { gregorian?: { date?: string; weekday?: { en?: string } } };
    };
    const date = item.date?.gregorian?.date ?? "";
    const [dd, mm, yyyy] = date.split("-").map(Number);
    if (yyyy !== 2027) continue;
    const inRange = (mm === 2 && dd >= 8) || (mm === 3 && dd <= 9);
    if (!inRange) continue;
    rows.push({
      day: 0,
      date,
      weekday: item.date?.gregorian?.weekday?.en ?? "",
      fajr: cleanTime(item.timings?.Fajr),
      maghrib: cleanTime(item.timings?.Maghrib),
    });
  }
  rows.sort((a, b) => {
    const [ad, am] = a.date.split("-").map(Number);
    const [bd, bm] = b.date.split("-").map(Number);
    return am - bm || ad - bd;
  });
  rows.forEach((row, index) => {
    row.day = index + 1;
  });
  return rows;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function rowDateLabel(row: Row) {
  const [dd, mm] = row.date.split("-").map(Number);
  return `${row.weekday.slice(0, 3)} ${dd} ${MONTHS[mm - 1]}`;
}

/* ------------------------------------------------------------------ */
/* Styles (same family as the Qibla finder)                            */
/* ------------------------------------------------------------------ */

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--green)] px-6 py-3 text-base font-semibold text-[#f7f3ea] disabled:opacity-60 dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";
const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8";
const subClass = "space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5";
const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";
const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-2.5 whitespace-nowrap";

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

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-2 py-3 text-center sm:px-4 sm:py-4">
      <div className="font-display text-4xl tabular-nums text-[var(--ink)] sm:text-5xl lg:text-6xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{label}</div>
    </div>
  );
}

function Countdown({ ms, large }: { ms: number | null; large?: boolean }) {
  const parts = ms === null ? null : breakdown(ms);
  const show = (value: number | undefined, width = 2) => (value === undefined ? "--" : String(value).padStart(width, "0"));
  if (large) {
    return (
      <div className="grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Countdown">
        <Unit value={show(parts?.days, 1)} label="Days" />
        <Unit value={show(parts?.hours)} label="Hours" />
        <Unit value={show(parts?.minutes)} label="Minutes" />
        <Unit value={show(parts?.seconds)} label="Seconds" />
      </div>
    );
  }
  return (
    <span className="tabular-nums" role="timer">
      {parts ? `${pad2(parts.hours + parts.days * 24)}:${pad2(parts.minutes)}:${pad2(parts.seconds)}` : "--:--:--"}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function Ramadan2027Tool() {
  const [now, setNow] = useState<number | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const [method, setMethod] = useState<number>(3);
  const [cityText, setCityText] = useState("");
  const [countryText, setCountryText] = useState("");
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [today, setToday] = useState<Today | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [tableFailed, setTableFailed] = useState(false);

  const started = useRef(false);
  const methodTouched = useRef(false);
  const requestId = useRef(0);
  const locateId = useRef(0);
  const reloadedFor = useRef<string | null>(null);

  // One tick per second drives every countdown. The first tick is deferred so the server markup matches.
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  async function loadTimes(target: Place, chosenMethod: number) {
    const id = ++requestId.current;
    setStatus("loading");
    setNotice(null);
    setTableFailed(false);
    try {
      const [timingsJson, feb, mar] = await Promise.all([
        getJson(aladhanUrl("timingsByCity", target, chosenMethod)),
        getJson(aladhanUrl("calendarByCity/2027/2", target, chosenMethod)).catch(() => null),
        getJson(aladhanUrl("calendarByCity/2027/3", target, chosenMethod)).catch(() => null),
      ]);
      if (requestId.current !== id) return;
      const timings = timingsJson.data?.timings ?? {};
      const next: Today = {
        fajr: cleanTime(timings.Fajr),
        maghrib: cleanTime(timings.Maghrib),
        imsak: cleanTime(timings.Imsak),
        date: String(timingsJson.data?.date?.gregorian?.date ?? ""),
        tz: String(timingsJson.data?.meta?.timezone ?? ""),
      };
      if (!next.fajr || !next.maghrib) throw new Error("Missing times");
      setToday(next);
      setStatus("ready");
      if (feb && mar) {
        const merged = ramadanRows([...(feb.data ?? []), ...(mar.data ?? [])]);
        setRows(merged.length > 0 ? merged : null);
        setTableFailed(merged.length === 0);
      } else {
        setRows(null);
        setTableFailed(true);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...target, method: chosenMethod }));
      } catch {
        /* storage may be blocked — the tool still works */
      }
    } catch {
      if (requestId.current !== id) return;
      setStatus("error");
      setToday(null);
      setRows(null);
    }
  }

  function chooseMethodFor(country: string) {
    if (methodTouched.current) return method;
    const next = methodFor(country);
    setMethod(next);
    return next;
  }

  async function reverseGeocode(lat: number, lon: number): Promise<Place | null> {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 8000);
      const json = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
        { cache: "no-store", signal: controller.signal },
      ).then((response) => response.json());
      window.clearTimeout(timer);
      const city = String(json.city || json.locality || json.principalSubdivision || "").trim();
      const code = String(json.countryCode || "").trim();
      if (!city || !code) return null;
      const name = String(json.countryName || code).replace(/\s*\(the\)\s*$/i, "");
      return { city, country: code, label: `${city}, ${name}` };
    } catch {
      return null;
    }
  }

  function findMe() {
    setNotice(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocating(false);
      setNotice({ kind: "problem", text: NO_LOCATION_NOTE });
      return;
    }
    const id = ++locateId.current;
    setLocating(true);
    window.setTimeout(() => {
      if (locateId.current === id) {
        locateId.current = id + 1;
        setLocating(false);
        setNotice({ kind: "problem", text: "No answer from your device — type your city below instead" });
      }
    }, 20000);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (locateId.current !== id) return;
        const found = await reverseGeocode(position.coords.latitude, position.coords.longitude);
        if (locateId.current !== id) return;
        locateId.current = id + 1;
        setLocating(false);
        if (!found) {
          setNotice({ kind: "problem", text: "We could not work out your city from your location — type it below instead" });
          return;
        }
        setPlace(found);
        setCityText(found.city);
        setCountryText(found.country);
        void loadTimes(found, chooseMethodFor(found.country));
      },
      (error) => {
        if (locateId.current !== id) return;
        locateId.current = id + 1;
        setLocating(false);
        setNotice({
          kind: "problem",
          text: error.code === 1 ? NO_LOCATION_NOTE : "Your location could not be found — type your city below instead",
        });
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
    );
  }

  // On first load: use the remembered city, or ask the browser for the location once.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void Promise.resolve().then(() => {
      let saved: (Place & { method?: number }) | null = null;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        saved = raw ? JSON.parse(raw) : null;
      } catch {
        saved = null;
      }
      if (saved && saved.city && saved.country) {
        const remembered: Place = { city: saved.city, country: saved.country, label: saved.label || saved.city };
        const savedMethod = METHODS.some((m) => m.id === saved?.method) ? (saved.method as number) : methodFor(saved.country);
        methodTouched.current = true;
        setPlace(remembered);
        setCityText(remembered.city);
        setCountryText(remembered.country);
        setMethod(savedMethod);
        void loadTimes(remembered, savedMethod);
      } else {
        findMe();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const city = cityText.trim();
    const country = countryText.trim();
    if (!city || !country) {
      setNotice({ kind: "problem", text: "Type both a city and a country, for example Karachi and Pakistan." });
      return;
    }
    locateId.current += 1;
    setLocating(false);
    const target: Place = { city, country, label: `${city}, ${country}` };
    setPlace(target);
    void loadTimes(target, chooseMethodFor(country));
  }

  function pickQuick(item: Place) {
    locateId.current += 1;
    setLocating(false);
    setPlace(item);
    setCityText(item.city);
    setCountryText(item.country);
    void loadTimes(item, chooseMethodFor(item.country));
  }

  function changeMethod(value: number) {
    methodTouched.current = true;
    setMethod(value);
    if (place) void loadTimes(place, value);
  }

  /* ---------------- Countdown to Ramadan (device time, no API) ---------------- */

  const startMs = new Date(START_YMD[0], START_YMD[1], START_YMD[2]).getTime();
  const eidMs = new Date(EID_YMD[0], EID_YMD[1], EID_YMD[2]).getTime();
  let phase: "loading" | "before" | "during" | "after" = "loading";
  let dayNumber = 0;
  if (now !== null) {
    phase = now < startMs ? "before" : now < eidMs ? "during" : "after";
    if (phase === "during") {
      const d = new Date(now);
      dayNumber = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(...START_YMD)) / DAY_MS) + 1;
    }
  }

  /* ---------------- Suhoor / Iftar countdown (city time) ---------------- */

  let wallDate: string | null = null;
  let nextLabel = "";
  let nextMs: number | null = null;
  let afterIftar = false;
  if (now !== null && today) {
    const wall = wallParts(now, today.tz);
    wallDate = `${pad2(wall.d)}-${pad2(wall.m)}-${wall.y}`;
    const wallMs = Date.UTC(wall.y, wall.m - 1, wall.d, wall.h, wall.mi, wall.s);
    const dayStart = Date.UTC(wall.y, wall.m - 1, wall.d);
    const fajrMs = dayStart + minutesOf(today.fajr) * 60000;
    const maghribMs = dayStart + minutesOf(today.maghrib) * 60000;
    if (wallMs < fajrMs) {
      nextLabel = "Suhoor ends in";
      nextMs = fajrMs - wallMs;
    } else if (wallMs < maghribMs) {
      nextLabel = "Iftar in";
      nextMs = maghribMs - wallMs;
    } else {
      afterIftar = true;
      nextLabel = "Suhoor ends in (tomorrow, about)";
      nextMs = fajrMs + DAY_MS - wallMs;
    }
  }

  // Past midnight in the chosen city: fetch the new day's times once.
  const todayDate = today?.date ?? null;
  useEffect(() => {
    if (!place || status !== "ready" || !wallDate || !todayDate || wallDate === todayDate) return;
    if (reloadedFor.current === wallDate) return;
    reloadedFor.current = wallDate;
    void Promise.resolve().then(() => loadTimes(place, method));
  }, [wallDate, todayDate, place, status, method]);

  return (
    <div className="space-y-6">
      {/* ------------------------- Countdown hero ------------------------- */}
      <section aria-labelledby="r27-countdown-title" className={cardClass}>
        <p className="text-sm font-medium uppercase tracking-wide text-[var(--muted)]">{"Expected date"}</p>
        <h2 id="r27-countdown-title" className="mt-1 font-display text-3xl sm:text-4xl">
          {phase === "during"
            ? `Ramadan is here — Day ${dayNumber}`
            : phase === "after"
              ? "Ramadan 2027 has ended — Eid Mubarak"
              : "Ramadan 2027 starts in"}
        </h2>

        {phase === "after" ? (
          <p className="mt-4 leading-relaxed">
            {"May Allah accept your fasting, your prayers and your duas. Keep the habits going — "}
            <Link href="/duas" className={linkClass}>{"browse the duas"}</Link>
            {" any time of year."}
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {phase === "during" ? (
              <p className="font-display text-2xl text-[var(--ink)] sm:text-3xl">{"Eid al-Fitr in"}</p>
            ) : null}
            <Countdown ms={phase === "loading" ? null : (phase === "before" ? startMs : eidMs) - (now as number)} large />
            <p className={noteClass}>
              {phase === "during"
                ? "Counting to the expected Eid al-Fitr, Wednesday 10 March 2027 (midnight, your local time). Day number counts from the expected first fast, Monday 8 February 2027."
                : "Counting to the expected first fast, Monday 8 February 2027 (midnight, your local time)."}
            </p>
          </div>
        )}

        <p className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm leading-relaxed text-[var(--muted)]">
          {"Dates are expected, not final. Ramadan begins with the sighting of the new moon — in Pakistan the Central Ruet-e-Hilal Committee announces it, and the start can differ by a day between countries."}
        </p>
      </section>

      {/* ------------------------- Suhoor & Iftar ------------------------- */}
      <section aria-labelledby="r27-times-title" className={cardClass}>
        <h2 id="r27-times-title" className="font-display text-3xl sm:text-4xl">{"Suhoor & Iftar times for your city"}</h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="space-y-3">
              <button type="button" onClick={findMe} disabled={locating} className={primaryBtn}>
                {locating ? "Detecting your location…" : "Detect my location"}
              </button>
              {notice ? (
                <p
                  role={notice.kind === "problem" ? "alert" : "status"}
                  className="rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100"
                >
                  {notice.text}
                </p>
              ) : null}
            </div>

            <form onSubmit={submitSearch} className={subClass} aria-labelledby="r27-search-title">
              <h3 id="r27-search-title" className="font-display text-2xl">{"Or type your city"}</h3>
              <Field id="r27-city" label="City">
                <input
                  id="r27-city"
                  type="text"
                  value={cityText}
                  onChange={(event) => setCityText(event.target.value)}
                  placeholder="e.g. Karachi"
                  autoComplete="off"
                  className={inputClass}
                />
              </Field>
              <Field id="r27-country" label="Country">
                <input
                  id="r27-country"
                  type="text"
                  value={countryText}
                  onChange={(event) => setCountryText(event.target.value)}
                  placeholder="e.g. Pakistan"
                  autoComplete="off"
                  className={inputClass}
                />
              </Field>
              <button type="submit" className={secondaryBtn}>{"Show times"}</button>
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_CITIES.map((item) => (
                  <button key={item.label} type="button" onClick={() => pickQuick(item)} className={secondaryBtn}>
                    {item.label}
                  </button>
                ))}
              </div>
            </form>

            <Field id="r27-method" label="Calculation method">
              <select
                id="r27-method"
                value={method}
                onChange={(event) => changeMethod(Number(event.target.value))}
                className={inputClass}
              >
                {METHODS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>
            <p className={noteClass}>
              {"Times vary slightly by calculation method — check your local mosque for the final word."}
            </p>
          </div>

          <div className="space-y-4" aria-live="polite">
            {status === "idle" ? (
              <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-5 text-[var(--muted)]">
                {locating
                  ? "Detecting your location…"
                  : "Press “Detect my location” or type your city to see today’s Suhoor and Iftar times."}
              </p>
            ) : null}

            {status === "loading" ? (
              <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-5 text-[var(--muted)]">
                {`Loading times${place ? ` for ${place.label}` : ""}…`}
              </p>
            ) : null}

            {status === "error" ? (
              <p
                role="alert"
                className="rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100"
              >
                {ERROR_TEXT}
              </p>
            ) : null}

            {status === "ready" && today ? (
              <>
                <p className="text-sm text-[var(--muted)]">
                  {"Today’s times for "}
                  <strong className="text-[var(--ink)]">{place?.label}</strong>
                  {today.tz ? ` (${today.tz.replace(/_/g, " ")} time)` : ""}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
                    <div className="text-sm text-[var(--muted)]">{"Suhoor ends (Fajr)"}</div>
                    <div className="font-display text-5xl tabular-nums text-[var(--ink)]">{today.fajr}</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
                    <div className="text-sm text-[var(--muted)]">{"Iftar (Maghrib)"}</div>
                    <div className="font-display text-5xl tabular-nums text-[var(--ink)]">{today.maghrib}</div>
                  </div>
                </div>
                <p className="rounded-2xl bg-[var(--band)] px-4 py-3 text-lg font-semibold text-[var(--ink)]">
                  {nextLabel}
                  {" "}
                  <Countdown ms={nextMs} />
                </p>
                {afterIftar ? (
                  <p className={noteClass}>{"Tomorrow’s Fajr can differ from today’s by a minute or two."}</p>
                ) : null}
                <p className={noteClass}>
                  {`Imsak (precautionary): ${today.imsak || "—"}. Imsak is a safety margin printed 10–15 minutes before Fajr — it is not the start of the fast. The fast starts at Fajr (true dawn).`}
                </p>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* ------------------------- 30-day timetable ------------------------- */}
      <section aria-labelledby="r27-table-title" className={cardClass}>
        <h2 id="r27-table-title" className="font-display text-3xl sm:text-4xl">{"Ramadan 2027 timetable — 30 days"}</h2>
        <p className={`${noteClass} mt-2`}>
          {"Expected days: Monday 8 February to Tuesday 9 March 2027. If Ramadan starts a day later, every day shifts by one."}
          {place && status === "ready" ? ` Showing ${place.label}.` : ""}
        </p>

        {status === "loading" ? <p className={`${noteClass} mt-4`}>{"Loading the timetable…"}</p> : null}
        {status === "error" ? (
          <p role="alert" className="mt-4 text-sm font-medium text-amber-900 dark:text-amber-100">
            {ERROR_TEXT}
          </p>
        ) : null}
        {status === "idle" ? (
          <p className={`${noteClass} mt-4`}>{"Choose your city above and the full month appears here."}</p>
        ) : null}
        {status === "ready" && tableFailed ? (
          <p role="alert" className="mt-4 text-sm font-medium text-amber-900 dark:text-amber-100">
            {"The 30-day timetable could not be loaded right now — today’s times above still work. Please try again in a moment."}
          </p>
        ) : null}

        {status === "ready" && rows ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--line)]">
            <table className="w-full min-w-[26rem] border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr>
                  <th className={th} scope="col">{"Day"}</th>
                  <th className={th} scope="col">{"Date"}</th>
                  <th className={th} scope="col">{"Suhoor end (Fajr)"}</th>
                  <th className={th} scope="col">{"Iftar (Maghrib)"}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const isToday = wallDate === row.date;
                  return (
                    <tr
                      key={row.date}
                      aria-current={isToday ? "date" : undefined}
                      className={isToday ? "bg-[var(--gold-soft)] font-semibold text-[var(--ink)]" : undefined}
                    >
                      <td className={td}>{row.day}</td>
                      <td className={td}>{rowDateLabel(row)}</td>
                      <td className={`${td} tabular-nums`}>{row.fajr}</td>
                      <td className={`${td} tabular-nums`}>{row.maghrib}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}
