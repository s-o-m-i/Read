"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

/* ------------------------------------------------------------------ */
/* Shared wiring with the Ramadan 2027 tool (Aladhan + BigDataCloud)  */
/* ------------------------------------------------------------------ */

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

const STORAGE_KEY = "tasbihhub-prayer-times";
const ERROR_TEXT = "Could not load times for this city — check the spelling or try a nearby city";
const NO_LOCATION_NOTE = "Location is off or blocked — type your city below instead";
const DAY_MS = 86400000;

type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

type Place = { city: string; country: string; label: string };
type Times = {
  imsak: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  midnight: string;
  lastThird: string;
  date: string;
  weekday: string;
  monthName: string;
  year: number;
  hijri: string;
  tz: string;
  asrStandard: string;
  asrHanafi: string;
  tomorrowFajr: string;
};
type MonthRow = {
  date: string;
  weekday: string;
  imsak: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
};
type Notice = { kind: "info" | "problem"; text: string } | null;
type School = 0 | 1;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Default calculation method: Pakistan → 1; US / Canada / UK → 2; otherwise Muslim World League. */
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

/** Default Asr school: Hanafi (1) for Pakistan, Standard (0) elsewhere. */
function schoolFor(country: string): School {
  const c = country.trim().toLowerCase();
  return c === "pk" || c === "pakistan" ? 1 : 0;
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

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function wallParts(ms: number, tz?: string) {
  const options: Intl.DateTimeFormatOptions = {
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "long",
  };
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat("en-GB", { ...options, timeZone: tz });
  } catch {
    format = new Intl.DateTimeFormat("en-GB", options);
  }
  const bag: Record<string, string> = {};
  for (const part of format.formatToParts(new Date(ms))) bag[part.type] = part.value;
  return { y: +bag.year, m: +bag.month, d: +bag.day, h: +bag.hour % 24, mi: +bag.minute, s: +bag.second, weekday: bag.weekday };
}

async function getJson(url: string) {
  const response = await fetch(url, { cache: "no-store" });
  const json = await response.json();
  if (!response.ok || json?.code !== 200) throw new Error("Aladhan request failed");
  return json;
}

function aladhanUrl(kind: string, place: Place, method: number, school: School) {
  return `https://api.aladhan.com/v1/${kind}?city=${encodeURIComponent(place.city)}&country=${encodeURIComponent(place.country)}&method=${method}&school=${school}`;
}

function addDay(date: string): string {
  const [dd, mm, yyyy] = date.split("-").map(Number);
  const next = new Date(Date.UTC(yyyy, mm - 1, dd) + DAY_MS);
  return `${pad2(next.getUTCDate())}-${pad2(next.getUTCMonth() + 1)}-${next.getUTCFullYear()}`;
}

function shiftMonth(year: number, month: number, delta: number): [number, number] {
  const next = new Date(Date.UTC(year, month - 1 + delta, 1));
  return [next.getUTCFullYear(), next.getUTCMonth() + 1];
}

function parseTimings(json: { data?: { timings?: Record<string, string>; date?: { gregorian?: { date?: string; weekday?: { en?: string }; month?: { en?: string }; year?: string }; hijri?: { day?: string; month?: { en?: string }; year?: string } }; meta?: { timezone?: string } } }): Times | null {
  const timings = json.data?.timings ?? {};
  const greg = json.data?.date?.gregorian;
  const hijri = json.data?.date?.hijri;
  const fajr = cleanTime(timings.Fajr);
  const maghrib = cleanTime(timings.Maghrib);
  if (!fajr || !maghrib) return null;
  const hijriDay = String(hijri?.day ?? "").replace(/^0/, "");
  const hijriMonth = String(hijri?.month?.en ?? "");
  const hijriYear = String(hijri?.year ?? "");
  return {
    imsak: cleanTime(timings.Imsak),
    fajr,
    sunrise: cleanTime(timings.Sunrise),
    dhuhr: cleanTime(timings.Dhuhr),
    asr: cleanTime(timings.Asr),
    maghrib,
    isha: cleanTime(timings.Isha),
    midnight: cleanTime(timings.Midnight),
    lastThird: cleanTime(timings.Lastthird),
    date: String(greg?.date ?? ""),
    weekday: String(greg?.weekday?.en ?? ""),
    monthName: String(greg?.month?.en ?? ""),
    year: Number(greg?.year ?? 0),
    hijri: hijriDay && hijriMonth && hijriYear ? `${hijriDay} ${hijriMonth} ${hijriYear}` : "",
    tz: String(json.data?.meta?.timezone ?? ""),
    asrStandard: "",
    asrHanafi: "",
    tomorrowFajr: "",
  };
}

function parseCalendar(items: unknown[]): MonthRow[] {
  const rows: MonthRow[] = [];
  for (const raw of items) {
    const item = raw as {
      timings?: Record<string, string>;
      date?: { gregorian?: { date?: string; weekday?: { en?: string } } };
    };
    const date = item.date?.gregorian?.date ?? "";
    if (!date) continue;
    rows.push({
      date,
      weekday: item.date?.gregorian?.weekday?.en ?? "",
      imsak: cleanTime(item.timings?.Imsak),
      fajr: cleanTime(item.timings?.Fajr),
      sunrise: cleanTime(item.timings?.Sunrise),
      dhuhr: cleanTime(item.timings?.Dhuhr),
      asr: cleanTime(item.timings?.Asr),
      maghrib: cleanTime(item.timings?.Maghrib),
      isha: cleanTime(item.timings?.Isha),
    });
  }
  return rows;
}

function formatHm(ms: number) {
  const totalMin = Math.max(0, Math.floor(ms / 60000));
  const hours = Math.floor(totalMin / 60);
  const minutes = totalMin % 60;
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
}

function persist(place: Place, method: number, school: School) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...place, method, school }));
  } catch {
    /* storage may be blocked — the tool still works */
  }
}

/* ------------------------------------------------------------------ */
/* Styles (same family as the Ramadan 2027 tool)                       */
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
const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)] whitespace-nowrap";
const td = "border-b border-[var(--line)] px-3 py-2.5 whitespace-nowrap tabular-nums";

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

function TimeTile({ name, time, now, next }: { name: string; time: string; now?: boolean; next?: boolean }) {
  return (
    <div
      className={`rounded-2xl border p-3 sm:p-4 ${
        now
          ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
          : next
            ? "border-[var(--gold-soft)] bg-[var(--band)]"
            : "border-[var(--line)] bg-[var(--bg)]"
      }`}
    >
      <div className={`text-xs uppercase tracking-wide sm:text-sm ${now ? "opacity-90" : "text-[var(--muted)]"}`}>
        {now ? `Now: ${name}` : name}
      </div>
      <div className="font-display text-3xl tabular-nums sm:text-4xl">{time || "—"}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function PrayerTimesTool() {
  const [now, setNow] = useState<number | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const [method, setMethod] = useState<number>(3);
  const [school, setSchool] = useState<School>(0);
  const [cityText, setCityText] = useState("");
  const [countryText, setCountryText] = useState("");
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [today, setToday] = useState<Times | null>(null);
  const [rows, setRows] = useState<MonthRow[] | null>(null);
  const [tableFailed, setTableFailed] = useState(false);
  const [viewYear, setViewYear] = useState<number | null>(null);
  const [viewMonth, setViewMonth] = useState<number | null>(null);
  const [tableLoading, setTableLoading] = useState(false);

  const started = useRef(false);
  const methodTouched = useRef(false);
  const schoolTouched = useRef(false);
  const requestId = useRef(0);
  const calendarId = useRef(0);
  const locateId = useRef(0);
  const reloadedFor = useRef<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  async function loadCalendar(target: Place, chosenMethod: number, chosenSchool: School, year: number, month: number) {
    const id = ++calendarId.current;
    setTableLoading(true);
    setTableFailed(false);
    try {
      const json = await getJson(aladhanUrl(`calendarByCity/${year}/${month}`, target, chosenMethod, chosenSchool));
      if (calendarId.current !== id) return;
      const parsed = parseCalendar(json.data ?? []);
      setRows(parsed.length > 0 ? parsed : null);
      setTableFailed(parsed.length === 0);
      setViewYear(year);
      setViewMonth(month);
    } catch {
      if (calendarId.current !== id) return;
      setRows(null);
      setTableFailed(true);
    } finally {
      if (calendarId.current === id) setTableLoading(false);
    }
  }

  async function loadTimes(target: Place, chosenMethod: number, chosenSchool: School, calendar?: { year: number; month: number }) {
    const id = ++requestId.current;
    setStatus("loading");
    setNotice(null);
    setTableFailed(false);
    try {
      const otherSchool: School = chosenSchool === 1 ? 0 : 1;
      const nowParts = wallParts(Date.now());
      const yearHint = calendar?.year ?? nowParts.y;
      const monthHint = calendar?.month ?? nowParts.m;
      const [mainJson, otherJson, calJson] = await Promise.all([
        getJson(aladhanUrl("timingsByCity", target, chosenMethod, chosenSchool)),
        getJson(aladhanUrl("timingsByCity", target, chosenMethod, otherSchool)).catch(() => null),
        getJson(aladhanUrl(`calendarByCity/${yearHint}/${monthHint}`, target, chosenMethod, chosenSchool)).catch(() => null),
      ]);
      if (requestId.current !== id) return;
      const next = parseTimings(mainJson);
      if (!next) throw new Error("Missing times");
      const otherAsr = otherJson ? cleanTime(otherJson.data?.timings?.Asr) : "";
      if (chosenSchool === 1) {
        next.asrHanafi = next.asr;
        next.asrStandard = otherAsr;
      } else {
        next.asrStandard = next.asr;
        next.asrHanafi = otherAsr;
      }
      const [, mm, yyyy] = next.date.split("-").map(Number);
      const year = calendar?.year ?? yyyy;
      const month = calendar?.month ?? mm;
      const parsed = calJson && year === yearHint && month === monthHint ? parseCalendar(calJson.data ?? []) : [];
      const tomorrow = addDay(next.date);
      next.tomorrowFajr = parsed.find((row) => row.date === tomorrow)?.fajr ?? "";
      if (!next.tomorrowFajr) {
        try {
          const tmr = await getJson(aladhanUrl(`timingsByCity/${tomorrow}`, target, chosenMethod, chosenSchool));
          if (requestId.current !== id) return;
          next.tomorrowFajr = cleanTime(tmr.data?.timings?.Fajr);
        } catch {
          next.tomorrowFajr = next.fajr;
        }
      }
      setToday(next);
      setStatus("ready");
      persist(target, chosenMethod, chosenSchool);
      if (parsed.length > 0 && year === yearHint && month === monthHint) {
        calendarId.current += 1;
        setRows(parsed);
        setTableFailed(false);
        setViewYear(year);
        setViewMonth(month);
      } else {
        void loadCalendar(target, chosenMethod, chosenSchool, year, month);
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

  function chooseSchoolFor(country: string) {
    if (schoolTouched.current) return school;
    const next = schoolFor(country);
    setSchool(next);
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
        void loadTimes(found, chooseMethodFor(found.country), chooseSchoolFor(found.country));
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

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void Promise.resolve().then(() => {
      let saved: (Place & { method?: number; school?: number }) | null = null;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        saved = raw ? JSON.parse(raw) : null;
      } catch {
        saved = null;
      }
      if (saved && saved.city && saved.country) {
        const remembered: Place = { city: saved.city, country: saved.country, label: saved.label || saved.city };
        const savedMethod = METHODS.some((m) => m.id === saved?.method) ? (saved.method as number) : methodFor(saved.country);
        const savedSchool: School = saved.school === 1 || saved.school === 0 ? (saved.school as School) : schoolFor(saved.country);
        methodTouched.current = true;
        schoolTouched.current = true;
        setPlace(remembered);
        setCityText(remembered.city);
        setCountryText(remembered.country);
        setMethod(savedMethod);
        setSchool(savedSchool);
        void loadTimes(remembered, savedMethod, savedSchool);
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
    void loadTimes(target, chooseMethodFor(country), chooseSchoolFor(country));
  }

  function pickQuick(item: Place) {
    locateId.current += 1;
    setLocating(false);
    setPlace(item);
    setCityText(item.city);
    setCountryText(item.country);
    void loadTimes(item, chooseMethodFor(item.country), chooseSchoolFor(item.country));
  }

  function changeMethod(value: number) {
    methodTouched.current = true;
    setMethod(value);
    if (place) void loadTimes(place, value, school, viewYear && viewMonth ? { year: viewYear, month: viewMonth } : undefined);
  }

  function changeSchool(value: School) {
    schoolTouched.current = true;
    setSchool(value);
    if (place) void loadTimes(place, method, value, viewYear && viewMonth ? { year: viewYear, month: viewMonth } : undefined);
  }

  function goMonth(delta: number) {
    if (!place || viewYear === null || viewMonth === null) return;
    const [year, month] = shiftMonth(viewYear, viewMonth, delta);
    void loadCalendar(place, method, school, year, month);
  }

  /* ---------------- Current / next prayer (city time) ---------------- */

  let currentPrayer: PrayerName | null = null;
  let nextPrayer: PrayerName | null = null;
  let nextMs: number | null = null;
  let nextIsTomorrow = false;
  let wallDate: string | null = null;
  let gregorianLine = "";

  if (now !== null && today) {
    const wall = wallParts(now, today.tz);
    wallDate = `${pad2(wall.d)}-${pad2(wall.m)}-${wall.y}`;
    gregorianLine = `${wall.weekday}, ${wall.d} ${MONTHS[wall.m - 1]} ${wall.y}`;
    const wallMs = Date.UTC(wall.y, wall.m - 1, wall.d, wall.h, wall.mi, wall.s);
    const dayStart = Date.UTC(wall.y, wall.m - 1, wall.d);
    const fajrMs = dayStart + minutesOf(today.fajr) * 60000;
    const sunriseMs = dayStart + minutesOf(today.sunrise) * 60000;
    const dhuhrMs = dayStart + minutesOf(today.dhuhr) * 60000;
    const asrMs = dayStart + minutesOf(today.asr) * 60000;
    const maghribMs = dayStart + minutesOf(today.maghrib) * 60000;
    const ishaMs = dayStart + minutesOf(today.isha) * 60000;
    const tomorrowFajrMs = dayStart + DAY_MS + minutesOf(today.tomorrowFajr || today.fajr) * 60000;

    if (wallMs < fajrMs) {
      currentPrayer = "Isha";
      nextPrayer = "Fajr";
      nextMs = fajrMs - wallMs;
    } else if (wallMs < sunriseMs) {
      currentPrayer = "Fajr";
      nextPrayer = "Dhuhr";
      nextMs = dhuhrMs - wallMs;
    } else if (wallMs < dhuhrMs) {
      currentPrayer = null;
      nextPrayer = "Dhuhr";
      nextMs = dhuhrMs - wallMs;
    } else if (wallMs < asrMs) {
      currentPrayer = "Dhuhr";
      nextPrayer = "Asr";
      nextMs = asrMs - wallMs;
    } else if (wallMs < maghribMs) {
      currentPrayer = "Asr";
      nextPrayer = "Maghrib";
      nextMs = maghribMs - wallMs;
    } else if (wallMs < ishaMs) {
      currentPrayer = "Maghrib";
      nextPrayer = "Isha";
      nextMs = ishaMs - wallMs;
    } else {
      currentPrayer = "Isha";
      nextPrayer = "Fajr";
      nextMs = tomorrowFajrMs - wallMs;
      nextIsTomorrow = true;
    }
  }

  const todayDate = today?.date ?? null;
  useEffect(() => {
    if (!place || status !== "ready" || !wallDate || !todayDate || wallDate === todayDate) return;
    if (reloadedFor.current === wallDate) return;
    reloadedFor.current = wallDate;
    void Promise.resolve().then(() => loadTimes(place, method, school));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wallDate, todayDate, place, status, method, school]);

  const heroTimes: { name: string; time: string; prayer?: PrayerName }[] = today
    ? [
        { name: "Imsak", time: today.imsak },
        { name: "Fajr", time: today.fajr, prayer: "Fajr" },
        { name: "Sunrise", time: today.sunrise },
        { name: "Dhuhr", time: today.dhuhr, prayer: "Dhuhr" },
        { name: "Asr", time: today.asr, prayer: "Asr" },
        { name: "Maghrib", time: today.maghrib, prayer: "Maghrib" },
        { name: "Isha", time: today.isha, prayer: "Isha" },
      ]
    : [];

  return (
    <div className="space-y-6">
      <section aria-labelledby="pt-times-title" className={cardClass}>
        <h2 id="pt-times-title" className="font-display text-3xl sm:text-4xl">{"Prayer times for your city"}</h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 print:hidden">
            <div className="space-y-3">
              <button type="button" onClick={findMe} disabled={locating} className={primaryBtn}>
                {locating ? "Detecting your location…" : "Detect my location"}
              </button>
              {notice ? (
                <p role={notice.kind === "problem" ? "alert" : "status"} className={alertClass}>
                  {notice.text}
                </p>
              ) : null}
            </div>

            <form onSubmit={submitSearch} className={subClass} aria-labelledby="pt-search-title">
              <h3 id="pt-search-title" className="font-display text-2xl">{"Or type your city"}</h3>
              <Field id="pt-city" label="City">
                <input
                  id="pt-city"
                  type="text"
                  value={cityText}
                  onChange={(event) => setCityText(event.target.value)}
                  placeholder="e.g. Karachi"
                  autoComplete="off"
                  className={inputClass}
                />
              </Field>
              <Field id="pt-country" label="Country">
                <input
                  id="pt-country"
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

            <Field id="pt-method" label="Calculation method">
              <select
                id="pt-method"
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

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-[var(--ink)]">{"Asr school"}</legend>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => changeSchool(0)} className={school === 0 ? activeBtn : secondaryBtn} aria-pressed={school === 0}>
                  {"Standard"}
                </button>
                <button type="button" onClick={() => changeSchool(1)} className={school === 1 ? activeBtn : secondaryBtn} aria-pressed={school === 1}>
                  {"Hanafi"}
                </button>
              </div>
              {today && (today.asrStandard || today.asrHanafi) ? (
                <p className={`${noteClass} mt-2`}>
                  {`Asr ${today.asrStandard || "—"} Standard / ${today.asrHanafi || "—"} Hanafi`}
                </p>
              ) : (
                <p className={`${noteClass} mt-2`}>
                  {"Standard (Shafi'i, Maliki, Hanbali) starts Asr when the shadow equals the object’s length; Hanafi starts it when the shadow is twice the length."}
                </p>
              )}
            </fieldset>
            <p className={noteClass}>
              {"Times can differ by a few minutes from your local mosque's timetable — check your mosque for the final word."}
            </p>
          </div>

          <div className="space-y-4" aria-live="polite">
            {status === "idle" ? (
              <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-5 text-[var(--muted)]">
                {locating
                  ? "Detecting your location…"
                  : "Press “Detect my location” or type your city to see today’s prayer times."}
              </p>
            ) : null}

            {status === "loading" ? (
              <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-5 text-[var(--muted)]">
                {`Loading times${place ? ` for ${place.label}` : ""}…`}
              </p>
            ) : null}

            {status === "error" ? (
              <p role="alert" className={alertClass}>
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
                <p className="font-medium text-[var(--ink)]">
                  {gregorianLine || `${today.weekday}, ${today.date.replace(/-/g, " ")}`}
                  {today.hijri ? ` · ${today.hijri}` : ""}
                </p>
                {nextPrayer && nextMs !== null ? (
                  <p className="rounded-2xl bg-[var(--band)] px-4 py-3 text-lg font-semibold text-[var(--ink)]" role="timer">
                    {`Next: ${nextPrayer} in ${formatHm(nextMs)}${nextIsTomorrow ? " (tomorrow)" : ""}`}
                  </p>
                ) : null}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {heroTimes.map((item) => (
                    <TimeTile
                      key={item.name}
                      name={item.name}
                      time={item.time}
                      now={item.prayer !== undefined && item.prayer === currentPrayer}
                      next={item.prayer !== undefined && item.prayer === nextPrayer && item.prayer !== currentPrayer}
                    />
                  ))}
                </div>
                <p className={noteClass}>
                  {`Midnight: ${today.midnight || "—"} · Last third of the night (tahajjud): ${today.lastThird || "—"}`}
                </p>
              </>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="pt-table-title" className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="pt-table-title" className="font-display text-3xl sm:text-4xl">{"Monthly timetable"}</h2>
            <p className={`${noteClass} mt-2`}>
              {viewYear && viewMonth ? `${MONTHS[viewMonth - 1]} ${viewYear}` : "Pick your city above and the month appears here."}
              {place && status === "ready" ? ` — ${place.label}.` : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button type="button" onClick={() => goMonth(-1)} disabled={!place || tableLoading || viewMonth === null} className={secondaryBtn}>
              {"Previous month"}
            </button>
            <button type="button" onClick={() => goMonth(1)} disabled={!place || tableLoading || viewMonth === null} className={secondaryBtn}>
              {"Next month"}
            </button>
            <PrintPdfButton />
          </div>
        </div>

        {tableLoading ? <p className={`${noteClass} mt-4`}>{"Loading the timetable…"}</p> : null}
        {status === "error" ? (
          <p role="alert" className="mt-4 text-sm font-medium text-amber-900 dark:text-amber-100">
            {ERROR_TEXT}
          </p>
        ) : null}
        {status === "idle" ? (
          <p className={`${noteClass} mt-4`}>{"Choose your city above and the full month appears here."}</p>
        ) : null}
        {status === "ready" && tableFailed && !tableLoading ? (
          <p role="alert" className="mt-4 text-sm font-medium text-amber-900 dark:text-amber-100">
            {"The monthly timetable could not be loaded right now — today’s times above still work. Please try again in a moment."}
          </p>
        ) : null}

        {status === "ready" && rows ? (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--line)] print:overflow-visible" tabIndex={0} aria-label="Monthly prayer timetable">
            <table className="w-full min-w-[46rem] border-collapse text-left text-sm print:min-w-0">
              <thead>
                <tr>
                  <th className={th} scope="col">{"Date"}</th>
                  <th className={th} scope="col">{"Imsak"}</th>
                  <th className={th} scope="col">{"Fajr"}</th>
                  <th className={th} scope="col">{"Sunrise"}</th>
                  <th className={th} scope="col">{"Dhuhr"}</th>
                  <th className={th} scope="col">{"Asr"}</th>
                  <th className={th} scope="col">{"Maghrib"}</th>
                  <th className={th} scope="col">{"Isha"}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const isToday = (wallDate ?? today?.date) === row.date;
                  const [dd, mm] = row.date.split("-").map(Number);
                  return (
                    <tr
                      key={row.date}
                      aria-current={isToday ? "date" : undefined}
                      className={isToday ? "bg-[var(--gold-soft)] font-semibold text-[var(--ink)]" : undefined}
                    >
                      <td className={`${td} font-medium`}>{`${row.weekday.slice(0, 3)} ${dd} ${MONTHS[mm - 1]?.slice(0, 3) ?? ""}`}</td>
                      <td className={td}>{row.imsak}</td>
                      <td className={td}>{row.fajr}</td>
                      <td className={td}>{row.sunrise}</td>
                      <td className={td}>{row.dhuhr}</td>
                      <td className={td}>{row.asr}</td>
                      <td className={td}>{row.maghrib}</td>
                      <td className={td}>{row.isha}</td>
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
