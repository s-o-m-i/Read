"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Storage: tracker data + the Prayer Times tool's saved city          */
/* ------------------------------------------------------------------ */

const TIMES_KEY = "tasbihhub-prayer-times";
const TRACKER_KEY = "tasbihhub-prayer-tracker";
const TRACKER_VERSION = 1;
const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
type Prayer = (typeof PRAYERS)[number];
type Mark = "on-time" | "late" | "done";
type DayLog = Partial<Record<Prayer, Mark>>;
type Place = { city: string; country: string; label: string; method: number; school: 0 | 1 };
type DayTimes = { fajr: string; sunrise: string; dhuhr: string; asr: string; maghrib: string; isha: string; tz: string };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function localIso(d = new Date()): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDaysIso(iso: string, n: number): string {
  const d = parseIso(iso);
  d.setDate(d.getDate() + n);
  return localIso(d);
}

function weekdayOf(iso: string): number {
  return parseIso(iso).getDay();
}

function cleanTime(raw: unknown): string {
  const match = /(\d{1,2}):(\d{2})/.exec(String(raw ?? ""));
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : "";
}

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function wallMinutes(now: Date, tz?: string): number {
  const options: Intl.DateTimeFormatOptions = { hourCycle: "h23", hour: "2-digit", minute: "2-digit" };
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat("en-GB", tz ? { ...options, timeZone: tz } : options);
  } catch {
    format = new Intl.DateTimeFormat("en-GB", options);
  }
  const bag: Record<string, string> = {};
  for (const part of format.formatToParts(now)) bag[part.type] = part.value;
  return (+bag.hour % 24) * 60 + +bag.minute;
}

function aladhanUrl(kind: string, place: Place) {
  return `https://api.aladhan.com/v1/${kind}?city=${encodeURIComponent(place.city)}&country=${encodeURIComponent(place.country)}&method=${place.method}&school=${place.school}`;
}

function parseDayTimes(json: {
  data?: { timings?: Record<string, string>; meta?: { timezone?: string } };
  timings?: Record<string, string>;
  meta?: { timezone?: string };
}): DayTimes | null {
  const t = json.data?.timings ?? json.timings ?? {};
  const fajr = cleanTime(t.Fajr);
  const maghrib = cleanTime(t.Maghrib);
  if (!fajr || !maghrib) return null;
  return {
    fajr,
    sunrise: cleanTime(t.Sunrise),
    dhuhr: cleanTime(t.Dhuhr),
    asr: cleanTime(t.Asr),
    maghrib,
    isha: cleanTime(t.Isha),
    tz: String(json.data?.meta?.timezone ?? json.meta?.timezone ?? ""),
  };
}

/** Window end in minutes from midnight. Isha ends at midnight (24:00). */
function windowEnd(prayer: Prayer, times: DayTimes): number {
  if (prayer === "Fajr") return minutesOf(times.sunrise);
  if (prayer === "Dhuhr") return minutesOf(times.asr);
  if (prayer === "Asr") return minutesOf(times.maghrib);
  if (prayer === "Maghrib") return minutesOf(times.isha);
  return 24 * 60;
}

function timeFor(prayer: Prayer, times: DayTimes): string {
  if (prayer === "Fajr") return times.fajr;
  if (prayer === "Dhuhr") return times.dhuhr;
  if (prayer === "Asr") return times.asr;
  if (prayer === "Maghrib") return times.maghrib;
  return times.isha;
}

function loadPlace(): Place | null {
  try {
    const raw = window.localStorage.getItem(TIMES_KEY);
    const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
    if (!data || typeof data.city !== "string" || typeof data.country !== "string") return null;
    const method = typeof data.method === "number" ? data.method : 3;
    const school: 0 | 1 = data.school === 1 ? 1 : 0;
    return {
      city: data.city,
      country: data.country,
      label: typeof data.label === "string" ? data.label : data.city,
      method,
      school,
    };
  } catch {
    return null;
  }
}

function loadDays(): Record<string, DayLog> {
  try {
    const raw = window.localStorage.getItem(TRACKER_KEY);
    const data = raw ? (JSON.parse(raw) as { v?: number; days?: Record<string, DayLog> }) : null;
    if (!data || typeof data !== "object" || !data.days) return {};
    return data.days;
  } catch {
    return {};
  }
}

function saveDays(days: Record<string, DayLog>) {
  try {
    window.localStorage.setItem(TRACKER_KEY, JSON.stringify({ v: TRACKER_VERSION, days }));
  } catch {
    /* storage may be blocked */
  }
}

function prayedCount(log: DayLog | undefined): number {
  if (!log) return 0;
  return PRAYERS.filter((p) => log[p]).length;
}

function isComplete(log: DayLog | undefined): boolean {
  return prayedCount(log) === 5;
}

function currentStreak(days: Record<string, DayLog>, today: string): number {
  let iso = today;
  if (!isComplete(days[iso])) iso = addDaysIso(iso, -1);
  let n = 0;
  while (isComplete(days[iso])) {
    n += 1;
    iso = addDaysIso(iso, -1);
  }
  return n;
}

function bestStreak(days: Record<string, DayLog>): number {
  const keys = Object.keys(days).filter((k) => isComplete(days[k])).sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const key of keys) {
    if (prev && addDaysIso(prev, 1) === key) run += 1;
    else run = 1;
    if (run > best) best = run;
    prev = key;
  }
  return best;
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const cardClass =
  "rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-4 text-center">
      <div className="font-display text-3xl tabular-nums text-[var(--ink)] sm:text-4xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wide text-[var(--muted)] sm:text-sm">{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function PrayerTracker() {
  const [today, setToday] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [days, setDays] = useState<Record<string, DayLog>>({});
  const [place, setPlace] = useState<Place | null>(null);
  const [timesByDate, setTimesByDate] = useState<Record<string, DayTimes>>({});
  const [viewYear, setViewYear] = useState(0);
  const [viewMonth, setViewMonth] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const started = useRef(false);
  const calendarId = useRef(0);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void Promise.resolve().then(() => {
      const iso = localIso();
      const d = parseIso(iso);
      setToday(iso);
      setSelected(iso);
      setViewYear(d.getFullYear());
      setViewMonth(d.getMonth() + 1);
      setDays(loadDays());
      setPlace(loadPlace());
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveDays(days);
  }, [days, loaded]);

  useEffect(() => {
    if (!place || !viewYear || !viewMonth) return;
    const id = ++calendarId.current;
    void fetch(aladhanUrl(`calendarByCity/${viewYear}/${viewMonth}`, place), { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (calendarId.current !== id || json?.code !== 200) return;
        const next: Record<string, DayTimes> = {};
        for (const item of json.data ?? []) {
          const g = item.date?.gregorian;
          const [dd, mm, yyyy] = String(g?.date ?? "").split("-");
          if (!yyyy) continue;
          const parsed = parseDayTimes(item);
          if (parsed) next[`${yyyy}-${mm}-${dd}`] = parsed;
        }
        setTimesByDate((current) => ({ ...current, ...next }));
      })
      .catch(() => {
        /* times are optional — the tracker still works */
      });
  }, [place, viewYear, viewMonth]);

  const selectedIso = selected ?? today;
  const todayIso = today ?? "";
  const log = selectedIso ? days[selectedIso] ?? {} : {};
  const selectedTimes = selectedIso ? timesByDate[selectedIso] : undefined;
  const isFriday = selectedIso ? weekdayOf(selectedIso) === 5 : false;
  const isFuture = Boolean(selectedIso && todayIso && selectedIso > todayIso);
  const isToday = selectedIso === todayIso;
  const doneToday = prayedCount(days[todayIso]);
  const streak = todayIso ? currentStreak(days, todayIso) : 0;
  const best = bestStreak(days);

  const weekDays = useMemo(() => {
    if (!todayIso) return [];
    return Array.from({ length: 7 }, (_, i) => addDaysIso(todayIso, i - 6));
  }, [todayIso]);

  const weekComplete = weekDays.filter((iso) => isComplete(days[iso])).length;

  const monthStats = useMemo(() => {
    if (!todayIso) return { percent: 0, prayed: 0, due: 0 };
    const d = parseIso(todayIso);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    let prayed = 0;
    let due = 0;
    const last = todayIso < `${year}-${pad2(month)}-31` ? todayIso : localIso(new Date(year, month, 0));
    for (let day = 1; day <= 31; day += 1) {
      const iso = `${year}-${pad2(month)}-${pad2(day)}`;
      if (parseIso(iso).getMonth() + 1 !== month) break;
      if (iso > last) break;
      due += 5;
      prayed += prayedCount(days[iso]);
    }
    return { percent: due ? Math.round((prayed / due) * 100) : 0, prayed, due };
  }, [days, todayIso]);

  function toggle(prayer: Prayer) {
    if (!selectedIso || isFuture) return;
    setDays((current) => {
      const day = { ...(current[selectedIso] ?? {}) };
      if (day[prayer]) {
        delete day[prayer];
      } else {
        const times = timesByDate[selectedIso];
        if (!times) {
          day[prayer] = "done";
        } else if (selectedIso < todayIso) {
          day[prayer] = "late";
        } else {
          const nowMin = wallMinutes(new Date(), times.tz);
          day[prayer] = nowMin < windowEnd(prayer, times) ? "on-time" : "late";
        }
      }
      const next = { ...current, [selectedIso]: day };
      if (Object.keys(day).length === 0) delete next[selectedIso];
      return next;
    });
  }

  function resetAll() {
    if (!window.confirm("Reset my data? This clears every prayer you have marked on this device. Your city setting is not removed.")) return;
    try {
      window.localStorage.removeItem(TRACKER_KEY);
    } catch {
      /* ignore */
    }
    setDays({});
    if (todayIso) setSelected(todayIso);
  }

  function pickDay(iso: string) {
    if (todayIso && iso > todayIso) return;
    setSelected(iso);
  }

  function shiftMonth(delta: number) {
    const d = new Date(viewYear, viewMonth - 1 + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth() + 1);
  }

  const firstWeekday = viewYear ? new Date(viewYear, viewMonth - 1, 1).getDay() : 0;
  const daysInMonth = viewYear ? new Date(viewYear, viewMonth, 0).getDate() : 0;
  const selectedCount = prayedCount(log);

  return (
    <div className="space-y-6">
      <section aria-labelledby="ptk-stats-title" className={cardClass}>
        <h2 id="ptk-stats-title" className="font-display text-3xl sm:text-4xl">{"Your streak"}</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat value={String(streak)} label="Current streak" />
          <Stat value={String(best)} label="Best streak" />
          <Stat value={`${weekComplete}/7`} label="Days this week" />
          <Stat value={`${monthStats.percent}%`} label="This month" />
        </div>
        <div className="mt-6">
          <p className="text-lg font-semibold text-[var(--ink)]">{`${doneToday} of 5 prayed today`}</p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={5}
            aria-valuenow={doneToday}
            aria-label="Today’s prayers"
            className="mt-3 h-4 w-full overflow-hidden rounded-full bg-[var(--band)]"
          >
            <div className="h-full rounded-full bg-[var(--green-2)] transition-[width] duration-300" style={{ width: `${(doneToday / 5) * 100}%` }} />
          </div>
        </div>
      </section>

      <section aria-labelledby="ptk-today-title" className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="ptk-today-title" className="font-display text-3xl sm:text-4xl">
              {isToday || !selectedIso ? "Today’s prayers" : parseIso(selectedIso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </h2>
            <p className={`${noteClass} mt-2`}>
              {place ? (
                <>
                  {"Times for "}
                  <strong className="text-[var(--ink)]">{place.label}</strong>
                  {". "}
                  <Link href="/prayer-times" className={linkClass}>{"Change city"}</Link>
                </>
              ) : (
                <>
                  {"No city saved — "}
                  <Link href="/prayer-times" className={linkClass}>{"Set your city"}</Link>
                  {" to see each prayer’s time."}
                </>
              )}
            </p>
          </div>
          {!isToday && selectedIso ? (
            <button type="button" onClick={() => setSelected(todayIso)} className={secondaryBtn}>
              {"Back to today"}
            </button>
          ) : null}
        </div>

        {isFuture ? (
          <p className={`${noteClass} mt-4`}>{"Future days are locked — you can only mark today and past days."}</p>
        ) : null}

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PRAYERS.map((prayer) => {
            const mark = log[prayer];
            const jumuah = prayer === "Dhuhr" && isFriday;
            const label = jumuah ? "Dhuhr / Jumu'ah" : prayer;
            const time = selectedTimes ? timeFor(prayer, selectedTimes) : "";
            return (
              <button
                key={prayer}
                type="button"
                onClick={() => toggle(prayer)}
                disabled={isFuture}
                aria-pressed={Boolean(mark)}
                className={`rounded-2xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  mark
                    ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--gold-soft)]"
                }`}
              >
                <span className="block font-display text-xl">{label}</span>
                {time ? <span className={`mt-1 block tabular-nums text-sm ${mark ? "opacity-90" : "text-[var(--muted)]"}`}>{time}</span> : null}
                <span className={`mt-2 block text-sm ${mark ? "opacity-90" : "text-[var(--muted)]"}`}>
                  {mark === "on-time" ? "On time" : mark === "late" ? "Made up later" : mark === "done" ? "Prayed" : "Tap to mark"}
                </span>
              </button>
            );
          })}
        </div>
        {isFriday ? (
          <p className={`${noteClass} mt-3`}>{"Jumu'ah replaces Dhuhr at the mosque."}</p>
        ) : null}
        <p className="mt-4 text-sm font-medium text-[var(--ink)]">{`${selectedCount} of 5 on this day`}</p>
      </section>

      <section aria-labelledby="ptk-week-title" className={cardClass}>
        <h2 id="ptk-week-title" className="font-display text-3xl sm:text-4xl">{"This week"}</h2>
        <ul className="mt-4 space-y-2">
          {weekDays.map((iso) => {
            const d = parseIso(iso);
            const dayLog = days[iso] ?? {};
            const isSel = iso === selectedIso;
            const isTod = iso === todayIso;
            return (
              <li key={iso}>
                <button
                  type="button"
                  onClick={() => pickDay(iso)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left ${
                    isSel ? "border-[var(--gold-soft)] bg-[var(--band)]" : "border-[var(--line)] bg-[var(--bg)]"
                  }`}
                >
                  <span className="min-w-[7rem] font-medium text-[var(--ink)]">
                    {isTod ? "Today" : `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`}
                  </span>
                  <span className="flex gap-1.5" aria-label={`${prayedCount(dayLog)} of 5 prayed`}>
                    {PRAYERS.map((prayer) => (
                      <span
                        key={prayer}
                        className={`size-3 rounded-full ${dayLog[prayer] ? "bg-[var(--green-2)]" : "bg-[var(--line)]"}`}
                      />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="ptk-month-title" className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="ptk-month-title" className="font-display text-3xl sm:text-4xl">
            {viewYear ? `${MONTHS[viewMonth - 1]} ${viewYear}` : "This month"}
          </h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => shiftMonth(-1)} className={secondaryBtn}>{"Previous month"}</button>
            <button type="button" onClick={() => shiftMonth(1)} className={secondaryBtn}>{"Next month"}</button>
          </div>
        </div>
        <p className={`${noteClass} mt-2`}>{"Full = all 5 · Partial = 1–4 · Empty = none. Tap a past day to edit it."}</p>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
          {WEEKDAYS.map((w) => (
            <div key={w} className="py-1">{w}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstWeekday }).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const iso = `${viewYear}-${pad2(viewMonth)}-${pad2(day)}`;
            const count = prayedCount(days[iso]);
            const future = Boolean(todayIso && iso > todayIso);
            const tone =
              count === 5
                ? "bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                : count > 0
                  ? "bg-[var(--gold-soft)]/50 text-[var(--ink)]"
                  : "bg-[var(--bg)] text-[var(--ink)]";
            return (
              <button
                key={iso}
                type="button"
                onClick={() => pickDay(iso)}
                disabled={future}
                aria-current={iso === todayIso ? "date" : undefined}
                aria-label={`${day} ${MONTHS[viewMonth - 1]} — ${count} of 5`}
                className={`min-h-11 rounded-xl border text-sm tabular-nums disabled:cursor-not-allowed disabled:opacity-40 ${tone} ${
                  iso === selectedIso ? "border-[var(--green)] ring-2 ring-[var(--gold-soft)]" : "border-[var(--line)]"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </section>

      <section className={cardClass}>
        <p className="leading-relaxed text-[var(--ink)]">
          {"Your data never leaves your device — it is saved in your browser only. No account, no server, no sync."}
        </p>
        <button type="button" onClick={resetAll} className={`${secondaryBtn} mt-4`}>
          {"Reset my data"}
        </button>
      </section>
    </div>
  );
}
