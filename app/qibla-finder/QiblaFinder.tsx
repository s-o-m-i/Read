"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

export type QiblaCity = { name: string; bearing: number; word: string; km: number };

const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;
const EARTH_RADIUS_KM = 6371;

const POINTS = [
  "North",
  "North-northeast",
  "Northeast",
  "East-northeast",
  "East",
  "East-southeast",
  "Southeast",
  "South-southeast",
  "South",
  "South-southwest",
  "Southwest",
  "West-southwest",
  "West",
  "West-northwest",
  "Northwest",
  "North-northwest",
] as const;

const NO_LOCATION_NOTE = "Location is off or blocked — pick your city below instead";

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;

/** Initial great-circle bearing (degrees clockwise from true north) from a point to the Kaaba. */
function qiblaBearing(lat: number, lon: number): number {
  const phi1 = rad(lat);
  const phi2 = rad(KAABA_LAT);
  const dLambda = rad(KAABA_LON - lon);
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}

/** Great-circle (haversine) distance to the Kaaba in km. */
function distanceToKaaba(lat: number, lon: number): number {
  const phi1 = rad(lat);
  const phi2 = rad(KAABA_LAT);
  const dPhi = phi2 - phi1;
  const dLambda = rad(KAABA_LON - lon);
  const a = Math.sin(dPhi / 2) ** 2 + Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** City-centre coordinates for the built-in city list (names match the table on the page). Used only to name the nearest city. */
const CITY_COORDS: Record<string, [number, number]> = {
  Karachi: [24.8607, 67.0011],
  Lahore: [31.5204, 74.3587],
  Islamabad: [33.6844, 73.0479],
  Rawalpindi: [33.5651, 73.0169],
  Dubai: [25.2048, 55.2708],
  Jeddah: [21.4858, 39.1925],
  Madinah: [24.5247, 39.5692],
  Istanbul: [41.0082, 28.9784],
  Delhi: [28.6139, 77.209],
  London: [51.5074, -0.1278],
  Paris: [48.8566, 2.3522],
  "New York": [40.7128, -74.006],
  Toronto: [43.6532, -79.3832],
  Chicago: [41.8781, -87.6298],
  Houston: [29.7604, -95.3698],
  "Los Angeles": [34.0522, -118.2437],
  Jakarta: [-6.2088, 106.8456],
  "Kuala Lumpur": [3.139, 101.6869],
  Sydney: [-33.8688, 151.2093],
};

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dPhi = rad(lat2 - lat1);
  const dLambda = rad(lon2 - lon1);
  const a = Math.sin(dPhi / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLambda / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** Closest city from the built-in list, or null if the list has no coordinates. */
function nearestCity(lat: number, lon: number, names: string[]): { name: string; km: number } | null {
  let best: { name: string; km: number } | null = null;
  for (const name of names) {
    const point = CITY_COORDS[name];
    if (!point) continue;
    const km = distanceKm(lat, lon, point[0], point[1]);
    if (!best || km < best.km) best = { name, km };
  }
  return best;
}

function compassWord(bearing: number): string {
  return POINTS[Math.round(bearing / 22.5) % 16];
}

function fmtCoord(value: number, positive: string, negative: string): string {
  return `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;
}

function parseCoord(text: string, limit: number): number | null {
  const value = parseFloat(text);
  return Number.isFinite(value) && Math.abs(value) <= limit ? value : null;
}

type Result = {
  bearing: number;
  km: number;
  word: string;
  approximate: boolean;
  label: string;
  coords?: { lat: number; lon: number };
  nearest?: { name: string; km: number };
};

type Notice = { kind: "info" | "problem"; text: string } | null;
type CompassState = "off" | "starting" | "active" | "unavailable" | "denied";
type OrientationEventLike = DeviceOrientationEvent & { webkitCompassHeading?: number };

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const subClass = "space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--green)] px-6 py-3 text-base font-semibold text-[#f7f3ea] disabled:opacity-60 dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--ink)]";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--ink)]">
        {label}
      </label>
      {children}
    </div>
  );
}

function Dial({ bearing, heading }: { bearing: number; heading: number }) {
  const diff = ((bearing - heading + 540) % 360) - 180;
  const facing = Math.abs(diff) <= 5;
  return (
    <div className="space-y-2 text-center">
      <svg
        viewBox="0 0 200 210"
        role="img"
        aria-label={`Compass dial. The Kaaba marker is ${Math.abs(Math.round(diff))} degrees to the ${diff >= 0 ? "right" : "left"} of straight ahead.`}
        className="mx-auto h-auto w-full max-w-[16rem]"
      >
        {/* fixed pointer at the top: the direction the phone is facing */}
        <polygon points="100,2 92,16 108,16" fill="var(--gold)" />
        <g transform={`translate(0 10) rotate(${-heading} 100 100)`}>
          <circle cx="100" cy="100" r="88" fill="var(--bg-elevated)" stroke="var(--line)" strokeWidth="3" />
          {Array.from({ length: 12 }, (_, index) => (
            <line
              key={index}
              x1="100"
              y1="16"
              x2="100"
              y2={index % 3 === 0 ? 28 : 22}
              stroke="var(--muted)"
              strokeWidth={index % 3 === 0 ? 2.5 : 1.5}
              transform={`rotate(${index * 30} 100 100)`}
            />
          ))}
          <text x="100" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">N</text>
          <text x="162" y="106" textAnchor="middle" fontSize="13" fill="var(--muted)">E</text>
          <text x="100" y="168" textAnchor="middle" fontSize="13" fill="var(--muted)">S</text>
          <text x="38" y="106" textAnchor="middle" fontSize="13" fill="var(--muted)">W</text>
          {/* Kaaba marker on the rim, at the Qibla bearing */}
          <g transform={`rotate(${bearing} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="30" stroke="var(--gold)" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="90" y="4" width="20" height="20" rx="3" fill="#14120d" stroke="var(--gold)" strokeWidth="2" />
            <rect x="90" y="9" width="20" height="4" fill="var(--gold)" />
          </g>
          <circle cx="100" cy="100" r="4" fill="var(--ink)" />
        </g>
      </svg>
      <p className="text-sm font-medium text-[var(--ink)]">
        {facing ? "You are facing the Qibla." : "Turn until the Kaaba marker sits at the top of the dial."}
      </p>
    </div>
  );
}

export function QiblaFinder({ cities }: { cities: QiblaCity[] }) {
  const [result, setResult] = useState<Result | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  // Starts true: the page asks for the location once on load (see the effect below).
  const [locating, setLocating] = useState(true);
  const [query, setQuery] = useState("");
  const [latText, setLatText] = useState("");
  const [lonText, setLonText] = useState("");
  const [compass, setCompass] = useState<CompassState>("off");
  const [heading, setHeading] = useState(0);

  const locateId = useRef(0);
  const stopCompassRef = useRef<(() => void) | null>(null);
  const smoothed = useRef<number | null>(null);
  const lastPaint = useRef(0);
  const compassOnTap = useRef(false);

  const hasTouch = useSyncExternalStore(
    () => () => {},
    () => "ontouchstart" in window || navigator.maxTouchPoints > 0,
    () => false,
  );

  // Ask for the location exactly once when the page loads. A denial, a closed prompt or a timeout
  // is never retried automatically — the city list stays available and the button retries.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (autoStarted.current) return;
    autoStarted.current = true;
    // Deferred so no state is set synchronously inside the effect body.
    void Promise.resolve().then(() => findMe());

    // On a phone or tablet, start the compass by default as well. Android and most browsers need no
    // permission, so it starts right away. iOS Safari only allows the sensor after a tap, so there it
    // starts on the first tap inside this tool (see onClickCapture) and the button stays as a backup.
    const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (touch) {
      const doe = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
      if (doe && typeof doe.requestPermission === "function") {
        compassOnTap.current = true;
      } else {
        void Promise.resolve().then(() => enableCompass());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stop listening to the sensor when the page closes.
  useEffect(() => {
    return () => {
      stopCompassRef.current?.();
    };
  }, []);

  function showExact(lat: number, lon: number, label: string) {
    const bearing = qiblaBearing(lat, lon);
    setResult({
      bearing,
      km: distanceToKaaba(lat, lon),
      word: compassWord(bearing),
      approximate: false,
      label,
      coords: { lat, lon },
      nearest: nearestCity(lat, lon, cities.map((city) => city.name)) ?? undefined,
    });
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
    // Safety net: if the browser never answers (permission prompt ignored), stop waiting.
    window.setTimeout(() => {
      if (locateId.current === id) {
        locateId.current = id + 1;
        setLocating(false);
        setNotice({ kind: "problem", text: "No answer from your device — pick your city below instead" });
      }
    }, 20000);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (locateId.current !== id) return;
        locateId.current = id + 1;
        setLocating(false);
        showExact(position.coords.latitude, position.coords.longitude, "Your location");
      },
      (error) => {
        if (locateId.current !== id) return;
        locateId.current = id + 1;
        setLocating(false);
        setNotice({
          kind: "problem",
          text: error.code === 1 ? NO_LOCATION_NOTE : "Your location could not be found — pick your city below instead",
        });
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
    );
  }

  function pickCity(city: QiblaCity) {
    locateId.current += 1;
    setLocating(false);
    setNotice(null);
    setResult({
      bearing: city.bearing,
      km: city.km,
      word: city.word,
      approximate: true,
      label: city.name,
    });
  }

  function submitCoords() {
    const lat = parseCoord(latText, 90);
    const lon = parseCoord(lonText, 180);
    if (lat === null || lon === null) {
      setNotice({ kind: "problem", text: "Enter a latitude between −90 and 90 and a longitude between −180 and 180." });
      return;
    }
    locateId.current += 1;
    setLocating(false);
    setNotice(null);
    showExact(lat, lon, "Your coordinates");
  }

  async function enableCompass() {
    setCompass("starting");
    const doe = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    try {
      if (doe && typeof doe.requestPermission === "function") {
        const answer = await doe.requestPermission();
        if (answer !== "granted") {
          setCompass("denied");
          return;
        }
      }
    } catch {
      setCompass("denied");
      return;
    }
    stopCompassRef.current?.();
    smoothed.current = null;

    const onOrientation = (raw: Event) => {
      const event = raw as OrientationEventLike;
      let value: number | null = null;
      if (typeof event.webkitCompassHeading === "number" && Number.isFinite(event.webkitCompassHeading)) {
        value = event.webkitCompassHeading;
      } else if ((event.absolute || raw.type === "deviceorientationabsolute") && typeof event.alpha === "number") {
        value = (360 - event.alpha) % 360;
      }
      if (value === null) return;
      const angle = window.screen?.orientation?.angle ?? 0;
      const next = (value + angle + 360) % 360;
      const previous = smoothed.current;
      smoothed.current = previous === null ? next : (previous + (((next - previous + 540) % 360) - 180) * 0.3 + 360) % 360;
      window.clearTimeout(timer);
      const now = Date.now();
      if (previous === null || now - lastPaint.current > 60) {
        lastPaint.current = now;
        setHeading(smoothed.current);
        setCompass("active");
      }
    };

    // If no usable heading arrives, say so instead of showing a dead dial.
    const timer = window.setTimeout(() => setCompass("unavailable"), 3000);
    window.addEventListener("deviceorientationabsolute", onOrientation, true);
    window.addEventListener("deviceorientation", onOrientation, true);
    stopCompassRef.current = () => {
      window.clearTimeout(timer);
      window.removeEventListener("deviceorientationabsolute", onOrientation, true);
      window.removeEventListener("deviceorientation", onOrientation, true);
    };
  }

  const needle = query.trim().toLowerCase();
  const shown = needle ? cities.filter((city) => city.name.toLowerCase().includes(needle)) : cities;

  return (
    <div
      onClickCapture={(event) => {
        // iOS: the first tap inside the tool is the user gesture that lets the compass start.
        if (!compassOnTap.current) return;
        compassOnTap.current = false;
        if ((event.target as HTMLElement).closest("[data-compass-button]")) return;
        void enableCompass();
      }}
      className="rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8"
    >
      <h2 className="font-display text-3xl sm:text-4xl">{"Find your Qibla direction"}</h2>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="space-y-3">
            <button type="button" onClick={findMe} disabled={locating} className={primaryBtn}>
              {locating ? "Detecting your location…" : "Detect my location again"}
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

          <section className={subClass} aria-labelledby="qf-city-title">
            <h3 id="qf-city-title" className="font-display text-2xl">{"Or pick your city"}</h3>
            <Field id="qf-city" label="Search for a city">
              <input
                id="qf-city"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="e.g. Karachi"
                autoComplete="off"
                className={inputClass}
              />
            </Field>
            {shown.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {shown.map((city) => (
                  <li key={city.name}>
                    <button
                      type="button"
                      onClick={() => pickCity(city)}
                      aria-pressed={result?.approximate === true && result.label === city.name}
                      className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium ${
                        result?.approximate === true && result.label === city.name
                          ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                          : "border-[var(--line)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:border-[var(--gold-soft)]"
                      }`}
                    >
                      {city.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={noteClass}>{"No city matches. Clear the search, or use your coordinates below."}</p>
            )}
          </section>

          <section className={subClass} aria-labelledby="qf-coords-title">
            <h3 id="qf-coords-title" className="font-display text-2xl">{"Or enter coordinates"}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field id="qf-lat" label="Latitude (−90 to 90)">
                <input
                  id="qf-lat"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  value={latText}
                  onChange={(event) => setLatText(event.target.value)}
                  placeholder="24.8607"
                  className={inputClass}
                />
              </Field>
              <Field id="qf-lon" label="Longitude (−180 to 180)">
                <input
                  id="qf-lon"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  value={lonText}
                  onChange={(event) => setLonText(event.target.value)}
                  placeholder="67.0011"
                  className={inputClass}
                />
              </Field>
            </div>
            <button type="button" onClick={submitCoords} className={secondaryBtn}>
              Show Qibla
            </button>
          </section>
        </div>

        <section aria-labelledby="qf-result-title" className="space-y-4">
          <h3 id="qf-result-title" className="font-display text-2xl">{"Your Qibla"}</h3>
          {result ? (
            <div aria-live="polite" className="space-y-4">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5">
                <p className="text-sm text-[var(--muted)]">
                  {`Qibla bearing — from true north${result.approximate ? ` · ${result.label} (approximate)` : ""}`}
                </p>
                <p className="font-display text-4xl text-[var(--ink)] sm:text-5xl" data-testid="qibla-bearing">
                  {`${result.approximate ? "≈ " : ""}${Math.round(result.bearing) % 360}° ${result.word}`}
                </p>
                <p className="mt-3 text-lg text-[var(--ink)]">
                  {"Distance to Makkah: "}
                  <strong data-testid="qibla-distance">{`${result.approximate ? "≈ " : ""}${Math.round(result.km).toLocaleString("en-US")} km`}</strong>
                </p>
                {result.nearest ? (
                  <p className="mt-2 text-base text-[var(--ink)]" data-testid="qibla-nearest">
                    {`Nearest city: ${result.nearest.name}${result.nearest.km > 100 ? ` (≈ ${Math.round(result.nearest.km).toLocaleString("en-US")} km away)` : ""}`}
                  </p>
                ) : null}
                {result.coords ? (
                  <p className={`${noteClass} mt-2`} data-testid="qibla-coords">
                    {`${result.label}: ${fmtCoord(result.coords.lat, "N", "S")}, ${fmtCoord(result.coords.lon, "E", "W")}`}
                  </p>
                ) : null}
              </div>

              {compass === "active" ? (
                <div className="space-y-2">
                  <Dial bearing={result.bearing} heading={heading} />
                  <p className={`${noteClass} text-center`}>{"Live compass reading: magnetic heading — check with the sun method."}</p>
                </div>
              ) : hasTouch ? (
                <div className="space-y-2">
                  {compass === "unavailable" ? (
                    <p role="status" className={noteClass}>
                      {"No compass sensor found on this device — use the bearing number above."}
                    </p>
                  ) : compass === "denied" ? (
                    <p role="status" className={noteClass}>
                      {"Compass access was not allowed — use the bearing number above."}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    data-compass-button
                    onClick={() => void enableCompass()}
                    disabled={compass === "starting"}
                    className={secondaryBtn}
                  >
                    {compass === "starting" ? "Waiting for the compass…" : "Enable compass"}
                  </button>
                </div>
              ) : (
                <p className={noteClass}>{"On a phone, a live compass dial appears here. On a desktop, read the bearing above."}</p>
              )}
            </div>
          ) : locating ? (
            <p role="status" className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-base text-[var(--ink)]">
              {"Detecting your location…"}
            </p>
          ) : (
            <p className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-base text-[var(--ink)]">
              {"Pick your city below, or tap “Detect my location again”, to see your bearing and distance to Makkah."}
            </p>
          )}
        </section>
      </div>

      <div className="mt-6 space-y-2 border-t border-[var(--line)] pt-5">
        <p className={noteClass}>
          {"Hold your phone flat, away from metal and magnets. Trace a figure-8 to calibrate. Phone compasses are usually accurate to ±5–15° — for prayer at home, check once with the sun method below and mark the spot."}
        </p>
        <p className={noteClass}>
          {"The bearing is from true north. A hand compass points to magnetic north, which can be 10° or more away from true north — the live dial corrects for this where your browser supplies a true heading."}
        </p>
        <p className={noteClass}>{"All calculations happen in your browser. Your location is never stored or sent anywhere."}</p>
      </div>
    </div>
  );
}
