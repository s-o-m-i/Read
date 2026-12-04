"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Currency = "PKR" | "USD";
type Basis = "silver" | "gold";
type Unit = "g" | "tola";
type PriceStatus = { kind: "loading" } | { kind: "live"; label: string } | { kind: "fallback" };

const TROY_OUNCE_G = 31.1034768;
const TOLA_G = 11.664;
const GOLD_NISAB_G = 87.48;
const SILVER_NISAB_G = 612.36;
const DEFAULT_RATE = 276.4;
const DEFAULT_GOLD_USD = 121.5;
const DEFAULT_SILVER_USD = 1.49;

const FALLBACK_NOTE = "Using prices from 5 Dec 2026 — check today's gold and silver price before paying zakat.";

function num(text: string): number {
  const value = parseFloat(text);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function trim(value: number, digits: number): string {
  return String(Number(value.toFixed(digits)));
}

function fmt(value: number, currency: Currency): string {
  if (currency === "PKR") return `Rs ${Math.round(value).toLocaleString("en-US")}`;
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function priceText(usd: number, currency: Currency, rate: number): string {
  return currency === "PKR" ? String(Math.round(usd * rate)) : usd.toFixed(2);
}

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";
const cardClass = "space-y-4 rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 sm:p-6";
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
  placeholder = "0",
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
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

export function ZakatCalculator() {
  const [currency, setCurrency] = useState<Currency>("PKR");
  const [rate, setRate] = useState(String(DEFAULT_RATE));
  const [goldUsd, setGoldUsd] = useState(DEFAULT_GOLD_USD);
  const [silverUsd, setSilverUsd] = useState(DEFAULT_SILVER_USD);
  const [goldText, setGoldText] = useState(priceText(DEFAULT_GOLD_USD, "PKR", DEFAULT_RATE));
  const [silverText, setSilverText] = useState(priceText(DEFAULT_SILVER_USD, "PKR", DEFAULT_RATE));
  const [status, setStatus] = useState<PriceStatus>({ kind: "loading" });
  const [basis, setBasis] = useState<Basis>("silver");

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

  const rateNum = num(rate) > 0 ? num(rate) : DEFAULT_RATE;

  // Refs let the async fetch read the latest currency / rate without re-creating the callback.
  const currencyRef = useRef(currency);
  const rateRef = useRef(rateNum);
  useEffect(() => {
    currencyRef.current = currency;
    rateRef.current = rateNum;
  });

  const fetchPrices = useCallback(async () => {
    try {
      const [goldRes, silverRes] = await Promise.all([
        fetch("https://api.gold-api.com/price/XAU", { cache: "no-store" }),
        fetch("https://api.gold-api.com/price/XAG", { cache: "no-store" }),
      ]);
      if (!goldRes.ok || !silverRes.ok) throw new Error("bad response");
      const gold = (await goldRes.json()) as { price?: unknown };
      const silver = (await silverRes.json()) as { price?: unknown };
      const goldOz = Number(gold.price);
      const silverOz = Number(silver.price);
      if (!Number.isFinite(goldOz) || !Number.isFinite(silverOz) || goldOz <= 0 || silverOz <= 0) {
        throw new Error("bad price");
      }
      const nextGold = goldOz / TROY_OUNCE_G;
      const nextSilver = silverOz / TROY_OUNCE_G;
      setGoldUsd(nextGold);
      setSilverUsd(nextSilver);
      setGoldText(priceText(nextGold, currencyRef.current, rateRef.current));
      setSilverText(priceText(nextSilver, currencyRef.current, rateRef.current));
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
      setStatus({ kind: "live", label: `Live prices as of ${time} PKT, ${date}` });
    } catch {
      setStatus({ kind: "fallback" });
    }
  }, []);

  useEffect(() => {
    void fetchPrices();
  }, [fetchPrices]);

  function changeCurrency(next: Currency) {
    if (next === currency) return;
    const factor = next === "USD" ? 1 / rateNum : rateNum;
    const convert = (text: string, setter: (value: string) => void) => {
      const value = num(text);
      if (value > 0) setter(trim(value * factor, 2));
    };
    convert(cash, setCash);
    convert(stock, setStock);
    convert(shares, setShares);
    convert(owed, setOwed);
    convert(other, setOther);
    convert(debts, setDebts);
    convert(paid, setPaid);
    setCurrency(next);
    setGoldText(priceText(goldUsd, next, rateNum));
    setSilverText(priceText(silverUsd, next, rateNum));
  }

  function changeRate(text: string) {
    setRate(text);
    const next = num(text) > 0 ? num(text) : DEFAULT_RATE;
    setGoldText(priceText(goldUsd, currency, next));
    setSilverText(priceText(silverUsd, currency, next));
  }

  function changeGoldPrice(text: string) {
    setGoldText(text);
    setGoldUsd(currency === "PKR" ? num(text) / rateNum : num(text));
  }

  function changeSilverPrice(text: string) {
    setSilverText(text);
    setSilverUsd(currency === "PKR" ? num(text) / rateNum : num(text));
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
  const goldPrice = currency === "PKR" ? goldUsd * rateNum : goldUsd;
  const silverPrice = currency === "PKR" ? silverUsd * rateNum : silverUsd;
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

  async function copySummary() {
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    const lines = [
      `Zakat summary (${currency})`,
      `Total assets: ${fmt(totalAssets, currency)}`,
      `Debts due now: ${fmt(debtsDue, currency)}`,
      `Net zakatable wealth: ${fmt(net, currency)}`,
      `Nisab (${nisabLabel}): ${fmt(nisab, currency)}`,
      hawl
        ? above
          ? `Zakat due (2.5%): ${fmt(zakat, currency)}${alreadyPaid > 0 ? ` (${fmt(alreadyPaid, currency)} already paid — remaining: ${fmt(remaining, currency)})` : ""}`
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

  const priceLabel = currency === "PKR" ? "Rs" : "$";

  return (
    <div className="space-y-6">
      <section className={cardClass} aria-labelledby="zc-prices">
        <h3 id="zc-prices" className="font-display text-2xl">{"1. Currency and prices"}</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="zc-currency" label="Currency">
            <div id="zc-currency" role="radiogroup" aria-label="Currency" className="flex gap-2">
              {(["PKR", "USD"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={currency === option}
                  onClick={() => changeCurrency(option)}
                  className={`rounded-full border px-5 py-2 text-sm ${
                    currency === option
                      ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                      : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </Field>
          <Field
            id="zc-rate"
            label="USD/PKR rate"
            note="Used to convert prices between PKR and USD. Check today's rate."
          >
            <AmountInput id="zc-rate" value={rate} onChange={changeRate} placeholder={String(DEFAULT_RATE)} />
          </Field>
          <Field id="zc-gold-price" label={`Gold price per gram (24K), ${priceLabel}`}>
            <AmountInput id="zc-gold-price" value={goldText} onChange={changeGoldPrice} />
          </Field>
          <Field id="zc-silver-price" label={`Silver price per gram, ${priceLabel}`}>
            <AmountInput id="zc-silver-price" value={silverText} onChange={changeSilverPrice} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus({ kind: "loading" });
              void fetchPrices();
            }}
            className={secondaryBtn}
          >
            Refresh prices
          </button>
          <p className={noteClass} role="status" aria-live="polite">
            {status.kind === "loading"
              ? "Fetching live prices…"
              : status.kind === "live"
                ? status.label
                : FALLBACK_NOTE}
          </p>
        </div>
      </section>

      <section className={cardClass} aria-labelledby="zc-basis">
        <h3 id="zc-basis" className="font-display text-2xl">{"2. Nisab basis"}</h3>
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
                  : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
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

      <section className={cardClass} aria-labelledby="zc-assets">
        <h3 id="zc-assets" className="font-display text-2xl">{"3. Your assets"}</h3>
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
              {`Gold value: ${fmt(goldValue, currency)}`}
            </p>
            <p className={noteClass}>{"1 tola = 11.664 g. Value = grams × (karat ÷ 24) × gold price per gram."}</p>
          </div>
          <div className="space-y-3">
            <Field id="zc-silver-amt" label={`Silver (${silverUnit === "g" ? "grams" : "tola"})`}>
              <AmountInput id="zc-silver-amt" value={silverAmt} onChange={setSilverAmt} />
            </Field>
            <UnitToggle name="Silver" value={silverUnit} onChange={(next) => changeUnit(silverUnit, next, silverAmt, setSilverAmt, setSilverUnit)} />
            <p className="text-sm font-medium text-[var(--ink)]" aria-live="polite">
              {`Silver value: ${fmt(silverValue, currency)}`}
            </p>
          </div>
        </div>
      </section>

      <section className={cardClass} aria-labelledby="zc-deductions">
        <h3 id="zc-deductions" className="font-display text-2xl">{"4. Deductions"}</h3>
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

      <section className={cardClass} aria-labelledby="zc-hawl">
        <h3 id="zc-hawl" className="font-display text-2xl">{"5. Hawl (the lunar year)"}</h3>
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

      <section className={cardClass} aria-labelledby="zc-results">
        <h3 id="zc-results" className="font-display text-2xl">{"6. Results"}</h3>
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
                {fmt(above ? (alreadyPaid > 0 ? remaining : zakat) : 0, currency)}
              </p>
              {alreadyPaid > 0 && above ? (
                <p className="mt-2 text-base text-[var(--ink)]">
                  {`Zakat due: ${fmt(zakat, currency)} (${fmt(alreadyPaid, currency)} already paid — remaining: ${fmt(remaining, currency)})`}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-base text-[var(--ink)]">
              {"Zakat is not due yet — it becomes due after one full lunar year of holding wealth above the nisab."}
            </p>
          )}

          <div className="overflow-x-auto" tabIndex={0} aria-label="Zakat breakdown">
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>{"Item"}</th>
                  <th scope="col" className={`${th} text-right`}>{`Amount (${currency})`}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, value]) => (
                  <tr key={label}>
                    <td className={td}>{label}</td>
                    <td className={`${td} text-right`}>{fmt(value, currency)}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} font-semibold`}>{"Total assets"}</td>
                  <td className={`${td} text-right font-semibold`} data-testid="total-assets">{fmt(totalAssets, currency)}</td>
                </tr>
                <tr>
                  <td className={td}>{"Minus debts due now"}</td>
                  <td className={`${td} text-right`}>{debtsDue > 0 ? `− ${fmt(debtsDue, currency)}` : fmt(0, currency)}</td>
                </tr>
                <tr>
                  <td className={`${td} font-semibold`}>{"Net zakatable wealth"}</td>
                  <td className={`${td} text-right font-semibold`} data-testid="net-wealth">{fmt(net, currency)}</td>
                </tr>
                <tr>
                  <td className={td}>{`Nisab threshold — ${nisabLabel}`}</td>
                  <td className={`${td} text-right`} data-testid="nisab">{fmt(nisab, currency)}</td>
                </tr>
                <tr>
                  <td className={`${td} font-semibold`}>{"Zakat due (2.5%)"}</td>
                  <td className={`${td} text-right font-semibold`}>
                    {hawl ? fmt(zakat, currency) : "Not due yet"}
                  </td>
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
      </section>
    </div>
  );
}

export function FitranaCalculator() {
  const [currency, setCurrency] = useState<Currency>("PKR");
  const [people, setPeople] = useState("1");
  const [amount, setAmount] = useState("");
  const total = num(people) * num(amount);

  return (
    <section className={cardClass} aria-labelledby="zc-fitr">
      <h3 id="zc-fitr" className="font-display text-2xl">{"7. Zakat al-Fitr mini-calculator"}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="zf-people" label="Number of people in your household">
          <AmountInput id="zf-people" value={people} onChange={setPeople} placeholder="1" />
        </Field>
        <Field id="zf-amount" label={`Fitrana amount per person (${currency})`}>
          <AmountInput id="zf-amount" value={amount} onChange={setAmount} placeholder="Enter your local fitrana amount" />
        </Field>
        <Field id="zf-currency" label="Currency">
          <div id="zf-currency" role="radiogroup" aria-label="Fitrana currency" className="flex gap-2">
            {(["PKR", "USD"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={currency === option}
                onClick={() => setCurrency(option)}
                className={`rounded-full border px-5 py-2 text-sm ${
                  currency === option
                    ? "border-[var(--green)] bg-[var(--green)] text-[#f7f3ea] dark:text-[#14241c]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </Field>
      </div>
      <p className={noteClass}>
        {"Your mosque or local scholars announce the fitrana amount each Ramadan — it is the price of one sa' (about 2.5–3 kg) of staple food."}
      </p>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5" aria-live="polite">
        <p className="text-sm text-[var(--muted)]">{"Total fitrana"}</p>
        <p className="font-display text-3xl text-[var(--ink)]" data-testid="fitrana-total">
          {fmt(total, currency)}
        </p>
      </div>
    </section>
  );
}