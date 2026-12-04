"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const CURRENCIES = [
  { code: "PKR", name: "Pakistani rupee", symbol: "Rs ", decimals: 0, priceDecimals: 0 },
  { code: "USD", name: "US dollar", symbol: "$", decimals: 2, priceDecimals: 2 },
  { code: "GBP", name: "British pound", symbol: "£", decimals: 2, priceDecimals: 2 },
  { code: "EUR", name: "Euro", symbol: "€", decimals: 2, priceDecimals: 2 },
  { code: "AED", name: "UAE dirham", symbol: "AED ", decimals: 2, priceDecimals: 2 },
  { code: "SAR", name: "Saudi riyal", symbol: "SAR ", decimals: 2, priceDecimals: 2 },
  { code: "QAR", name: "Qatari riyal", symbol: "QAR ", decimals: 2, priceDecimals: 2 },
  { code: "KWD", name: "Kuwaiti dinar", symbol: "KWD ", decimals: 3, priceDecimals: 3 },
  { code: "INR", name: "Indian rupee", symbol: "₹", decimals: 0, priceDecimals: 2 },
  { code: "BDT", name: "Bangladeshi taka", symbol: "৳", decimals: 0, priceDecimals: 2 },
  { code: "CAD", name: "Canadian dollar", symbol: "CA$", decimals: 2, priceDecimals: 2 },
  { code: "AUD", name: "Australian dollar", symbol: "A$", decimals: 2, priceDecimals: 2 },
  { code: "MYR", name: "Malaysian ringgit", symbol: "RM ", decimals: 2, priceDecimals: 2 },
  { code: "TRY", name: "Turkish lira", symbol: "₺", decimals: 2, priceDecimals: 2 },
] as const;

type CurrencyCode = (typeof CURRENCIES)[number]["code"];
type Rates = Partial<Record<CurrencyCode, number>>;
type Basis = "silver" | "gold";
type Unit = "g" | "tola";
type RatesStatus = "loading" | "live" | "failed";
type PriceStatus = { kind: "loading" } | { kind: "live"; label: string } | { kind: "fallback" };

const TROY_OUNCE_G = 31.1034768;
const TOLA_G = 11.664;
const GOLD_NISAB_G = 87.48;
const SILVER_NISAB_G = 612.36;
const DEFAULT_GOLD_USD = 121.5;
const DEFAULT_SILVER_USD = 1.49;
const DEFAULT_RATES: Rates = { USD: 1, PKR: 276.4 };

const FALLBACK_NOTE = "Using prices from 5 Dec 2026 — check today's gold and silver price before paying zakat.";
const NO_RATES_NOTE = "Live exchange rates unavailable — prices shown in USD, check today's rate in your currency.";

function info(code: CurrencyCode) {
  return CURRENCIES.find((item) => item.code === code) ?? CURRENCIES[1];
}

function num(text: string): number {
  const value = parseFloat(text);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function trim(value: number, digits: number): string {
  return String(Number(value.toFixed(digits)));
}

function fmt(value: number, code: CurrencyCode): string {
  const { symbol, decimals } = info(code);
  return `${symbol}${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}

function priceText(usd: number, code: CurrencyCode, rate: number): string {
  return (usd * rate).toFixed(info(code).priceDecimals);
}

function fmtRate(rate: number): string {
  return rate >= 10 ? rate.toFixed(2) : rate.toFixed(4);
}

/** Currency the tool actually works in: the selected one if we have a rate for it, otherwise USD. */
function activeFor(selected: CurrencyCode, rates: Rates): CurrencyCode {
  return rates[selected] ? selected : "USD";
}

// ---------------------------------------------------------------------------
// Shared state: currency, exchange rates and gold / silver prices (used by both tools)
// ---------------------------------------------------------------------------

type ConversionListener = (factor: number, active: CurrencyCode) => void;

type ZakatContextValue = {
  selected: CurrencyCode;
  active: CurrencyCode;
  rate: number;
  ratesStatus: RatesStatus;
  priceStatus: PriceStatus;
  goldUsd: number;
  silverUsd: number;
  setSelected: (next: CurrencyCode) => void;
  setGoldUsd: (value: number) => void;
  setSilverUsd: (value: number) => void;
  refresh: () => void;
  onConvert: (listener: ConversionListener) => () => void;
};

const ZakatContext = createContext<ZakatContextValue | null>(null);

function useZakat(): ZakatContextValue {
  const value = useContext(ZakatContext);
  if (!value) throw new Error("Zakat tools must be rendered inside <ZakatProvider>.");
  return value;
}

export function ZakatProvider({ children }: { children: ReactNode }) {
  const [selected, setSelectedState] = useState<CurrencyCode>("PKR");
  const [rates, setRates] = useState<Rates>(DEFAULT_RATES);
  const [ratesStatus, setRatesStatus] = useState<RatesStatus>("loading");
  const [priceStatus, setPriceStatus] = useState<PriceStatus>({ kind: "loading" });
  const [goldUsd, setGoldUsd] = useState(DEFAULT_GOLD_USD);
  const [silverUsd, setSilverUsd] = useState(DEFAULT_SILVER_USD);

  const selectedRef = useRef(selected);
  const ratesRef = useRef<Rates>(DEFAULT_RATES);
  const listeners = useRef(new Set<ConversionListener>());

  const notify = useCallback((fromActive: CurrencyCode, fromRates: Rates, toActive: CurrencyCode, toRates: Rates) => {
    const before = fromRates[fromActive] ?? 1;
    const after = toRates[toActive] ?? 1;
    if (fromActive === toActive || before <= 0 || after <= 0) return;
    const factor = after / before;
    listeners.current.forEach((listener) => listener(factor, toActive));
  }, []);

  const setSelected = useCallback(
    (next: CurrencyCode) => {
      const current = selectedRef.current;
      if (next === current) return;
      const currentRates = ratesRef.current;
      notify(activeFor(current, currentRates), currentRates, activeFor(next, currentRates), currentRates);
      selectedRef.current = next;
      setSelectedState(next);
    },
    [notify],
  );

  const fetchAll = useCallback(async () => {
    const [goldRes, silverRes, ratesRes] = await Promise.allSettled([
      fetch("https://api.gold-api.com/price/XAU", { cache: "no-store" }).then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json() as Promise<{ price?: unknown }>;
      }),
      fetch("https://api.gold-api.com/price/XAG", { cache: "no-store" }).then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json() as Promise<{ price?: unknown }>;
      }),
      fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" }).then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json() as Promise<{ result?: unknown; rates?: Record<string, unknown> }>;
      }),
    ]);

    // Exchange rates
    let liveRates: Rates | null = null;
    if (ratesRes.status === "fulfilled" && ratesRes.value.rates && typeof ratesRes.value.rates === "object") {
      const next: Rates = { USD: 1 };
      for (const { code } of CURRENCIES) {
        const value = Number(ratesRes.value.rates[code]);
        if (Number.isFinite(value) && value > 0) next[code] = value;
      }
      if (Object.keys(next).length > 1) liveRates = next;
    }

    // Gold and silver (USD per gram)
    let livePrices: { gold: number; silver: number } | null = null;
    if (goldRes.status === "fulfilled" && silverRes.status === "fulfilled") {
      const goldOz = Number(goldRes.value.price);
      const silverOz = Number(silverRes.value.price);
      if (Number.isFinite(goldOz) && Number.isFinite(silverOz) && goldOz > 0 && silverOz > 0) {
        livePrices = { gold: goldOz / TROY_OUNCE_G, silver: silverOz / TROY_OUNCE_G };
      }
    }

    if (liveRates) {
      const previous = ratesRef.current;
      const sel = selectedRef.current;
      notify(activeFor(sel, previous), previous, activeFor(sel, liveRates), liveRates);
      ratesRef.current = liveRates;
      setRates(liveRates);
      setRatesStatus("live");
    } else {
      // Keep any rates from an earlier successful fetch; only report "failed" when we only have the stored defaults.
      setRatesStatus(ratesRef.current === DEFAULT_RATES ? "failed" : "live");
    }

    if (liveRates && livePrices) {
      setGoldUsd(livePrices.gold);
      setSilverUsd(livePrices.silver);
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Karachi",
      }).format(now);
      const date = new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Karachi",
      }).format(now);
      setPriceStatus({ kind: "live", label: `Live prices as of ${time} PKT, ${date}` });
    } else {
      setPriceStatus({ kind: "fallback" });
    }
  }, [notify]);

  useEffect(() => {
    // Deferred so no state is set synchronously inside the effect body.
    void Promise.resolve().then(fetchAll);
  }, [fetchAll]);

  const refresh = useCallback(() => {
    setPriceStatus({ kind: "loading" });
    setRatesStatus("loading");
    void fetchAll();
  }, [fetchAll]);

  const onConvert = useCallback((listener: ConversionListener) => {
    listeners.current.add(listener);
    return () => {
      listeners.current.delete(listener);
    };
  }, []);

  const active = activeFor(selected, rates);
  const value: ZakatContextValue = {
    selected,
    active,
    rate: rates[active] ?? 1,
    ratesStatus,
    priceStatus,
    goldUsd,
    silverUsd,
    setSelected,
    setGoldUsd,
    setSilverUsd,
    refresh,
    onConvert,
  };

  return (
    <ZakatContext.Provider value={value}>
      <div className="space-y-8">{children}</div>
    </ZakatContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const cardClass = "space-y-4 rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 sm:p-6";
const subClass = "space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5";
const noteClass = "text-sm leading-relaxed text-[var(--muted)]";
const primaryBtn =
  "inline-flex rounded-full bg-[var(--green)] px-5 py-2.5 text-sm text-[#f7f3ea] print:hidden dark:text-[#14241c]";
const secondaryBtn =
  "inline-flex rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm text-[var(--ink)] print:hidden";
const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function Field({
  id,
  label,
  note,
  children,
}: {
  id: string;
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--ink)]">
        {label}
      </label>
      {children}
      {note ? <p className={noteClass}>{note}</p> : null}
    </div>
  );
}

function AmountInput({
  id,
  value,
  onChange,
  onBlur,
  placeholder = "0",
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      type="number"
      inputMode="decimal"
      min="0"
      step="any"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      onBlur={onBlur}
      className={inputClass}
    />
  );
}

function UnitToggle({ name, value, onChange }: { name: string; value: Unit; onChange: (value: Unit) => void }) {
  return (
    <div role="radiogroup" aria-label={`${name} unit`} className="flex gap-2">
      {(["g", "tola"] as const).map((unit) => (
        <button
          key={unit}
          type="button"
          role="radio"
          aria-checked={value === unit}
          onClick={() => onChange(unit)}
          className={`rounded-full border px-4 py-2 text-sm ${
            value === unit
              ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
              : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
          }`}
        >
          {unit === "g" ? "grams" : "tola"}
        </button>
      ))}
    </div>
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}

// ---------------------------------------------------------------------------
// Main calculator (hero card)
// ---------------------------------------------------------------------------

export function ZakatCalculator() {
  const { selected, active, rate, ratesStatus, priceStatus, goldUsd, silverUsd, setSelected, setGoldUsd, setSilverUsd, refresh, onConvert } =
    useZakat();

  const [basis, setBasis] = useState<Basis>("silver");
  const [goldEdit, setGoldEdit] = useState<string | null>(null);
  const [silverEdit, setSilverEdit] = useState<string | null>(null);

  const [cash, setCash] = useState("");
  const [goldAmt, setGoldAmt] = useState("");
  const [goldKarat, setGoldKarat] = useState("22");
  const [goldUnit, setGoldUnit] = useState<Unit>("g");
  const [silverAmt, setSilverAmt] = useState("");
  const [silverUnit, setSilverUnit] = useState<Unit>("g");
  const [stock, setStock] = useState("");
  const [shares, setShares] = useState("");
  const [owed, setOwed] = useState("");
  const [other, setOther] = useState("");
  const [debts, setDebts] = useState("");
  const [paid, setPaid] = useState("");
  const [hawl, setHawl] = useState(true);
  const [copied, setCopied] = useState(false);

  // When the working currency changes, convert the money the user has already typed.
  useEffect(() => {
    return onConvert((factor) => {
      const convert = (setter: (updater: (text: string) => string) => void) =>
        setter((text) => (num(text) > 0 ? trim(num(text) * factor, 2) : text));
      convert(setCash);
      convert(setStock);
      convert(setShares);
      convert(setOwed);
      convert(setOther);
      convert(setDebts);
      convert(setPaid);
      setGoldEdit(null);
      setSilverEdit(null);
    });
  }, [onConvert]);

  const goldText = goldEdit ?? priceText(goldUsd, active, rate);
  const silverText = silverEdit ?? priceText(silverUsd, active, rate);

  function changeGoldPrice(text: string) {
    setGoldEdit(text);
    setGoldUsd(num(text) / rate);
  }

  function changeSilverPrice(text: string) {
    setSilverEdit(text);
    setSilverUsd(num(text) / rate);
  }

  function changeUnit(current: Unit, next: Unit, amount: string, setAmount: (value: string) => void, setUnit: (value: Unit) => void) {
    if (current === next) return;
    const value = num(amount);
    if (value > 0) setAmount(trim(next === "tola" ? value / TOLA_G : value * TOLA_G, 4));
    setUnit(next);
  }

  function reset() {
    setCash("");
    setGoldAmt("");
    setSilverAmt("");
    setStock("");
    setShares("");
    setOwed("");
    setOther("");
    setDebts("");
    setPaid("");
    setHawl(true);
  }

  // ---- calculation ----
  const goldPrice = goldUsd * rate;
  const silverPrice = silverUsd * rate;
  const goldGrams = num(goldAmt) * (goldUnit === "tola" ? TOLA_G : 1);
  const silverGrams = num(silverAmt) * (silverUnit === "tola" ? TOLA_G : 1);
  const goldValue = goldGrams * (Number(goldKarat) / 24) * goldPrice;
  const silverValue = silverGrams * silverPrice;

  const rows: [string, number][] = [
    ["Cash in hand + bank accounts", num(cash)],
    [`Gold (${trim(goldGrams, 3)} g, ${goldKarat}K)`, goldValue],
    [`Silver (${trim(silverGrams, 3)} g)`, silverValue],
    ["Business stock / inventory", num(stock)],
    ["Shares & investments", num(shares)],
    ["Money owed to you", num(owed)],
    ["Other zakatable assets", num(other)],
  ];
  const totalAssets = rows.reduce((sum, [, value]) => sum + value, 0);
  const debtsDue = num(debts);
  const net = Math.max(0, totalAssets - debtsDue);
  const nisab = basis === "silver" ? SILVER_NISAB_G * silverPrice : GOLD_NISAB_G * goldPrice;
  const nisabLabel = basis === "silver" ? `Silver nisab (${SILVER_NISAB_G} g)` : `Gold nisab (${GOLD_NISAB_G} g)`;
  const above = net > 0 && net >= nisab;
  const zakat = above ? net * 0.025 : 0;
  const alreadyPaid = num(paid);
  const remaining = Math.max(0, zakat - alreadyPaid);
  const headline = above ? (alreadyPaid > 0 ? remaining : zakat) : 0;

  async function copySummary() {
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    const lines = [
      `Zakat summary (${active})`,
      `Total assets: ${fmt(totalAssets, active)}`,
      `Debts due now: ${fmt(debtsDue, active)}`,
      `Net zakatable wealth: ${fmt(net, active)}`,
      `Nisab (${nisabLabel}): ${fmt(nisab, active)}`,
      hawl
        ? above
          ? `Zakat due (2.5%): ${fmt(zakat, active)}${alreadyPaid > 0 ? ` (${fmt(alreadyPaid, active)} already paid — remaining: ${fmt(remaining, active)})` : ""}`
          : "Zakat due: none — below the nisab"
        : "Zakat due: not due yet — one full lunar year (hawl) has not passed",
      `Date: ${date}`,
      "Calculated on TasbihHub — tasbihhub.com/zakat-calculator",
    ];
    if (await copyText(lines.join("\n"))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  }

  const rateNote =
    ratesStatus === "loading"
      ? "Fetching live exchange rates…"
      : active === "USD"
        ? "Prices in US dollars."
        : ratesStatus === "live"
          ? `1 USD = ${fmtRate(rate)} ${active} (live)`
          : `1 USD = ${fmtRate(rate)} ${active} (stored rate, 5 Dec 2026)`;

  const ratesMissing = ratesStatus !== "loading" && selected !== active;
  const priceNote =
    priceStatus.kind === "loading"
      ? "Fetching live prices…"
      : priceStatus.kind === "live"
        ? priceStatus.label
        : ratesMissing
          ? NO_RATES_NOTE
          : FALLBACK_NOTE;

  const priceLabel = info(active).symbol.trim();

  const results = (
    <div aria-live="polite" className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex rounded-full px-4 py-1.5 text-sm font-medium ${
            above
              ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100"
              : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"
          }`}
        >
          {above ? "Above nisab — zakat is due" : "Below nisab — no zakat due on this total"}
        </span>
      </div>

      {hawl ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5">
          <p className="text-sm text-[var(--muted)]">{"Zakat due (2.5%)"}</p>
          <p className="font-display text-4xl text-[var(--ink)] sm:text-5xl" data-testid="zakat-due">
            {fmt(headline, active)}
          </p>
          {alreadyPaid > 0 && above ? (
            <p className="mt-2 text-base text-[var(--ink)]">
              {`Zakat due: ${fmt(zakat, active)} (${fmt(alreadyPaid, active)} already paid — remaining: ${fmt(remaining, active)})`}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-base text-[var(--ink)]">
          {"Zakat is not due yet — it becomes due after one full lunar year of holding wealth above the nisab."}
        </p>
      )}

      <div className="overflow-x-auto" tabIndex={0} aria-label="Zakat breakdown">
        <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th scope="col" className={th}>{"Item"}</th>
              <th scope="col" className={`${th} text-right`}>{`Amount (${active})`}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td className={td}>{label}</td>
                <td className={`${td} text-right`}>{fmt(value, active)}</td>
              </tr>
            ))}
            <tr>
              <td className={`${td} font-semibold`}>{"Total assets"}</td>
              <td className={`${td} text-right font-semibold`} data-testid="total-assets">{fmt(totalAssets, active)}</td>
            </tr>
            <tr>
              <td className={td}>{"Minus debts due now"}</td>
              <td className={`${td} text-right`}>{debtsDue > 0 ? `− ${fmt(debtsDue, active)}` : fmt(0, active)}</td>
            </tr>
            <tr>
              <td className={`${td} font-semibold`}>{"Net zakatable wealth"}</td>
              <td className={`${td} text-right font-semibold`} data-testid="net-wealth">{fmt(net, active)}</td>
            </tr>
            <tr>
              <td className={td}>{`Nisab threshold — ${nisabLabel}`}</td>
              <td className={`${td} text-right`} data-testid="nisab">{fmt(nisab, active)}</td>
            </tr>
            <tr>
              <td className={`${td} font-semibold`}>{"Zakat due (2.5%)"}</td>
              <td className={`${td} text-right font-semibold`}>{hawl ? fmt(zakat, active) : "Not due yet"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => void copySummary()} className={primaryBtn}>
          {copied ? "Copied" : "Copy summary"}
        </button>
        <button type="button" onClick={() => window.print()} className={secondaryBtn}>
          Print
        </button>
        <button type="button" onClick={reset} className={secondaryBtn}>
          Reset
        </button>
      </div>

      <p className={noteClass}>{"All calculations happen in your browser. Nothing you enter is sent anywhere or stored."}</p>
      <p className={noteClass}>
        {"This is a guide, not a fatwa. For complex cases — business, shares, long-term debts, livestock, crops — ask a qualified scholar."}
      </p>
    </div>
  );

  return (
    <div className="rounded-3xl border-2 border-[var(--gold-soft)] bg-[var(--bg-elevated)] p-4 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-display text-3xl sm:text-4xl">{"Calculate your zakat"}</h2>
        <div className="w-full space-y-1.5 sm:w-72">
          <label htmlFor="zc-currency" className="block text-sm font-medium text-[var(--ink)]">
            Currency
          </label>
          <select
            id="zc-currency"
            value={selected}
            onChange={(event) => setSelected(event.target.value as CurrencyCode)}
            className={inputClass}
          >
            {CURRENCIES.map((item) => (
              <option key={item.code} value={item.code}>
                {`${item.code} — ${item.name}`}
              </option>
            ))}
          </select>
          <p className={noteClass}>{rateNote}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <section className={subClass} aria-labelledby="zc-assets">
            <h3 id="zc-assets" className="font-display text-2xl">{"Your assets"}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="zc-cash" label="Cash in hand + bank accounts">
                <AmountInput id="zc-cash" value={cash} onChange={setCash} />
              </Field>
              <Field id="zc-stock" label="Business stock / inventory" note="Value at today's market price.">
                <AmountInput id="zc-stock" value={stock} onChange={setStock} />
              </Field>
              <Field
                id="zc-shares"
                label="Shares & investments"
                note="Only the zakatable portion. Shares held for trading count in full; long-term shares are a scholarly question — ask a scholar."
              >
                <AmountInput id="zc-shares" value={shares} onChange={setShares} />
              </Field>
              <Field
                id="zc-owed"
                label="Money owed to you"
                note="Only count debts you realistically expect to receive."
              >
                <AmountInput id="zc-owed" value={owed} onChange={setOwed} />
              </Field>
              <Field id="zc-other" label="Other zakatable assets (optional)">
                <AmountInput id="zc-other" value={other} onChange={setOther} />
              </Field>
            </div>

            <div className="grid gap-4 border-t border-[var(--line)] pt-4 sm:grid-cols-2">
              <div className="space-y-3">
                <Field id="zc-gold-amt" label={`Gold (${goldUnit === "g" ? "grams" : "tola"})`}>
                  <AmountInput id="zc-gold-amt" value={goldAmt} onChange={setGoldAmt} />
                </Field>
                <UnitToggle name="Gold" value={goldUnit} onChange={(next) => changeUnit(goldUnit, next, goldAmt, setGoldAmt, setGoldUnit)} />
                <Field id="zc-karat" label="Karat">
                  <select
                    id="zc-karat"
                    value={goldKarat}
                    onChange={(event) => setGoldKarat(event.target.value)}
                    className={inputClass}
                  >
                    {["24", "22", "21", "18"].map((karat) => (
                      <option key={karat} value={karat}>
                        {karat}K
                      </option>
                    ))}
                  </select>
                </Field>
                <p className="text-sm font-medium text-[var(--ink)]" aria-live="polite">
                  {`Gold value: ${fmt(goldValue, active)}`}
                </p>
                <p className={noteClass}>{"1 tola = 11.664 g. Value = grams × (karat ÷ 24) × gold price per gram."}</p>
              </div>
              <div className="space-y-3">
                <Field id="zc-silver-amt" label={`Silver (${silverUnit === "g" ? "grams" : "tola"})`}>
                  <AmountInput id="zc-silver-amt" value={silverAmt} onChange={setSilverAmt} />
                </Field>
                <UnitToggle name="Silver" value={silverUnit} onChange={(next) => changeUnit(silverUnit, next, silverAmt, setSilverAmt, setSilverUnit)} />
                <p className="text-sm font-medium text-[var(--ink)]" aria-live="polite">
                  {`Silver value: ${fmt(silverValue, active)}`}
                </p>
              </div>
            </div>
          </section>

          <section className={subClass} aria-labelledby="zc-prices">
            <h3 id="zc-prices" className="font-display text-2xl">{"Gold and silver prices"}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="zc-gold-price" label={`Gold price per gram (24K), ${priceLabel}`}>
                <AmountInput id="zc-gold-price" value={goldText} onChange={changeGoldPrice} onBlur={() => setGoldEdit(null)} />
              </Field>
              <Field id="zc-silver-price" label={`Silver price per gram, ${priceLabel}`}>
                <AmountInput id="zc-silver-price" value={silverText} onChange={changeSilverPrice} onBlur={() => setSilverEdit(null)} />
              </Field>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={refresh} className={secondaryBtn}>
                Refresh prices
              </button>
              <p className={noteClass} role="status" aria-live="polite">
                {priceNote}
              </p>
            </div>
            <p className={noteClass}>{"You can type today's local price in any price field."}</p>
          </section>

          <section className={subClass} aria-labelledby="zc-basis">
            <h3 id="zc-basis" className="font-display text-2xl">{"Nisab basis"}</h3>
            <div role="radiogroup" aria-label="Nisab basis" className="flex flex-wrap gap-2">
              {(
                [
                  ["silver", "Silver nisab (recommended)"],
                  ["gold", "Gold nisab"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={basis === value}
                  onClick={() => setBasis(value)}
                  className={`rounded-full border px-5 py-2 text-sm ${
                    basis === value
                      ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                      : "border-[var(--line)] bg-[var(--bg-elevated)] text-[var(--ink)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className={noteClass}>
              {"Most scholars recommend the silver nisab — it is lower, so more people qualify to pay, which benefits the poor. Some use the gold nisab. Either is a valid scholarly position."}
            </p>
            <p className={noteClass}>
              {"Classical weights: gold 87.48 g (7.5 tola), silver 612.36 g (52.5 tola). Some scholars use 85 g / 595 g — the difference is small."}
            </p>
          </section>

          <section className={subClass} aria-labelledby="zc-deductions">
            <h3 id="zc-deductions" className="font-display text-2xl">{"Deductions"}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="zc-debts"
                label="Debts you owe that are due now"
                note="Bills, instalments and loans due now. Long-term debts: scholars differ on deducting the full amount vs only the next year's instalments — ask a scholar."
              >
                <AmountInput id="zc-debts" value={debts} onChange={setDebts} />
              </Field>
              <Field
                id="zc-paid"
                label="Zakat already paid this year (optional)"
                note="Deducted from the final zakat due, not from your wealth."
              >
                <AmountInput id="zc-paid" value={paid} onChange={setPaid} />
              </Field>
            </div>
          </section>

          <section className={subClass} aria-labelledby="zc-hawl">
            <h3 id="zc-hawl" className="font-display text-2xl">{"Hawl (the lunar year)"}</h3>
            <label className="flex items-start gap-3 text-base text-[var(--ink)]">
              <input
                type="checkbox"
                checked={hawl}
                onChange={(event) => setHawl(event.target.checked)}
                className="mt-1.5 h-4 w-4"
              />
              <span>{"I have held this wealth for one full lunar year (hawl — about 354 days)."}</span>
            </label>
          </section>

          {/* Mobile: keep the live answer in view while the user types. */}
          <div
            aria-hidden="true"
            className="sticky bottom-3 z-10 flex items-center justify-between gap-3 rounded-full border border-[var(--gold-soft)] bg-[var(--navy,var(--green))] px-5 py-3 text-[#f7f3ea] shadow-lg lg:hidden print:hidden"
          >
            <span className="text-sm">{hawl ? "Zakat due" : "Not due yet"}</span>
            {hawl ? <span className="font-display text-xl">{fmt(headline, active)}</span> : null}
          </div>
        </div>

        <section className="lg:col-span-2 lg:self-start lg:sticky lg:top-24" aria-labelledby="zc-results">
          <div className={cardClass}>
            <h3 id="zc-results" className="font-display text-2xl">{"Results"}</h3>
            {results}
          </div>
        </section>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Zakat al-Fitr mini-calculator (uses the page currency)
// ---------------------------------------------------------------------------

export function FitranaCalculator() {
  const { active, onConvert } = useZakat();
  const [people, setPeople] = useState("1");
  const [amount, setAmount] = useState("");
  const total = num(people) * num(amount);

  useEffect(() => {
    return onConvert((factor) => {
      setAmount((text) => (num(text) > 0 ? trim(num(text) * factor, 2) : text));
    });
  }, [onConvert]);

  return (
    <section className={cardClass} aria-labelledby="zc-fitr">
      <h3 id="zc-fitr" className="font-display text-2xl">{"Zakat al-Fitr mini-calculator"}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="zf-people" label="Number of people in your household">
          <AmountInput id="zf-people" value={people} onChange={setPeople} placeholder="1" />
        </Field>
        <Field id="zf-amount" label={`Fitrana amount per person (${active})`}>
          <AmountInput id="zf-amount" value={amount} onChange={setAmount} placeholder="Enter your local fitrana amount" />
        </Field>
      </div>
      <p className={noteClass}>
        {"Your mosque or local scholars announce the fitrana amount each Ramadan — it is the price of one sa' (about 2.5–3 kg) of staple food."}
      </p>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5" aria-live="polite">
        <p className="text-sm text-[var(--muted)]">{"Total fitrana"}</p>
        <p className="font-display text-3xl text-[var(--ink)]" data-testid="fitrana-total">
          {fmt(total, active)}
        </p>
      </div>
    </section>
  );
}
