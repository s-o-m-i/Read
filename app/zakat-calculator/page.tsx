import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";
import { FitranaCalculator, ZakatCalculator, ZakatProvider } from "./ZakatCalculator";

const title = "Muslim Zakat Calculator: Calculate Your Zakat in 2 Minutes";
// Twitter card and WebPage schema name were left on the previous wording (only the title tag and Open Graph title were changed).
const previousTitle = "Zakat Calculator: Calculate Your Zakat in 2 Minutes";
const description = "Free zakat calculator — work out your zakat in 2 minutes. Enter your cash, gold, silver and savings, and get your 2.5% zakat with the nisab explained.";
const canonical = "https://tasbihhub.com/zakat-calculator";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "Tasbih Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: previousTitle,
    description,
  },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "1. How do I calculate my zakat?",
    answer: `Add up your zakatable wealth (cash, savings, gold, silver, investments, business stock and money owed to you), subtract debts due now, and check the total against the nisab. If it is above the nisab and you have held it for a lunar year, pay 2.5%. The calculator above does the arithmetic.`,
  },
  {
    question: "2. What is the nisab for zakat today?",
    answer: `The nisab is the value of 87.48 g of gold or 612.36 g of silver. On 5 Dec 2026 that is about Rs 2,937,806 on gold and about Rs 252,192 on silver (at gold Rs 33,583/g and silver Rs 412/g). Most scholars recommend the silver nisab. Prices change daily — check today's price.`,
  },
  {
    question: "3. How much zakat is due on 1 lakh rupees?",
    answer: `If your total zakatable wealth is Rs 100,000 (1 lakh), it is above the silver nisab and you have held it for a lunar year, your zakat is Rs 2,500. Every 1,000 means 25 of zakat.`,
  },
  {
    question: "4. Is zakat due on gold jewellery I wear?",
    answer: `Schools differ. The Hanafi school says zakat is due on all gold and silver, including jewellery you wear. The majority (Maliki, Shafi'i, Hanbali) say jewellery worn for personal use is exempt. The calculator lets you include it or leave it out — ask your scholar which position you follow.`,
  },
  {
    question: "5. Do I pay zakat on my salary?",
    answer: `No — not on the salary itself. Zakat is on wealth you hold, not income you earn and spend. If you save part of your salary and it stays above the nisab for a lunar year, 2.5% of the saved amount is due.`,
  },
  {
    question: "6. Do I pay zakat on my house and car?",
    answer: `No. Your home, your car, your clothes and furniture are personal-use items and are not zakatable. Only trade goods, savings and precious metals are.`,
  },
  {
    question: "7. What is the lunar year (hawl) for zakat?",
    answer: `One lunar year is about 354 days. Zakat is due once a full lunar year has passed while your wealth stayed above the nisab. Many people pick a date — often in Ramadan — and pay on that date every year.`,
  },
  {
    question: "8. Should I use the gold nisab or the silver nisab?",
    answer: `Most scholars recommend the silver nisab — it is lower (about Rs 252,192 today, against about Rs 2,937,806 on gold), so more people qualify to pay and the poor benefit more. Some use the gold nisab. Either is a valid scholarly position; the calculator defaults to silver.`,
  },
  {
    question: "9. Is zakat 2.5% on everything I own?",
    answer: `No — 2.5% on your *net zakatable wealth*: cash, gold, silver, savings, business stock, shares and money owed to you, minus debts due now. Your home, car and personal items are excluded.`,
  },
  {
    question: "10. Can I give zakat to my parents or children?",
    answer: `No. Your parents, children and spouse are your responsibility — their maintenance is your duty, not your zakat. Give zakat to other poor relatives instead; that combines charity with keeping family ties.`,
  },
  {
    question: "11. Can zakat be given to build a mosque?",
    answer: `No. Zakat has fixed recipients (Quran 9:60) — the poor and needy first. Mosques are built with voluntary charity (sadaqah), not zakat.`,
  },
  {
    question: "12. How much is Zakat al-Fitr per person?",
    answer: `One sa' of staple food per person — about 2.5 to 3 kg of rice, wheat, flour or dates (Bukhari 1503, 1506). Your mosque announces the local money amount each Ramadan. It must be given before the Eid prayer.`,
  },
  {
    question: "13. Can Zakat al-Fitr be paid in money?",
    answer: `Scholars differ: the majority say food, the Hanafi school allows money. Follow your local scholars and your mosque's announcement.`,
  },
  {
    question: "14. Do I pay zakat on money someone owes me?",
    answer: `Yes — if you realistically expect to be repaid. Add it to your zakatable wealth. If the debt will never be repaid, do not count it.`,
  },
  {
    question: "15. When should I pay my zakat?",
    answer: `On your zakat date — the date your wealth first passed the nisab, one lunar year later. Many people pay in Ramadan, when the reward is greater, but zakat is due on your date, not only in Ramadan. Ramadan 2027 begins on 8 February 2027 (expected — the final date rests with the moon sighting).`,
  },
];

/** Plain-text version for the FAQPage schema: the draft's markdown markers removed, wording unchanged. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const toc = [
  { id: "the-calculator", label: "Calculate your zakat" },
  { id: "what-is-zakat", label: "What Is Zakat?" },
  { id: "the-formula", label: "The Formula" },
  { id: "what-counts-as-zakatable-wealth", label: "What Counts as Zakatable Wealth" },
  { id: "zakat-on-shares-stocks-and-401k", label: "Zakat on Shares, Stocks and 401k" },
  { id: "what-does-not-count", label: "What Does NOT Count" },
  { id: "nisab-the-minimum-threshold", label: "Nisab — The Minimum Threshold" },
  { id: "hawl-one-lunar-year", label: "Hawl — One Lunar Year" },
  { id: "worked-example", label: "Worked Example — With Today's Real Prices" },
  { id: "zakat-al-fitr", label: "Zakat al-Fitr — The Charity at the End of Ramadan" },
  { id: "who-can-receive-zakat", label: "Who Can Receive Zakat?" },
  { id: "10-common-mistakes", label: "10 Common Mistakes" },
  { id: "authenticity-and-sources", label: "Authenticity & Sources" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
] as const;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
  })),
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: previousTitle,
  description,
  url: canonical,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: "Tasbih Hub", url: SITE_URL },
};

/** Inline renderer for the draft's text: **bold**, *italic*, [link](/href) and the ﷺ symbol. */
function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\([^)]+\)|ﷺ)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part === "ﷺ") {
          return (
            <span key={index} className="font-arabic" dir="rtl" lang="ar">
              {"ﷺ"}
            </span>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={index}><Rich text={part.slice(2, -2)} /></strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return <TextLink key={index} href={link[2]}>{link[1]}</TextLink>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function P({ t }: { t: string }) {
  return (
    <p>
      <Rich text={t} />
    </p>
  );
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function ScrollTable({ label, minClass, children }: { label: string; minClass: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label={label}>
      <table className={`w-full border-collapse text-left text-sm ${minClass}`}>{children}</table>
    </div>
  );
}

function TextTable({ label, headers, rows }: { label: string; headers: string[]; rows: string[][] }) {
  return (
    <ScrollTable label={label} minClass="min-w-[40rem]">
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index} scope="col" className={th}>
              {header || <span className="sr-only">{"Comparison"}</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index} className={td}><Rich text={cell} /></td>
            ))}
          </tr>
        ))}
      </tbody>
    </ScrollTable>
  );
}

/** The worked-example lines, in the draft's order. "Label: value" lines become two cells; the rest span both. */
const workedExample = [
  `Cash in hand + bank: **Rs 500,000**`,
  `Gold: 50 g of 22K jewellery → 50 × (22 ÷ 24) × Rs 33,583 = **Rs 1,539,202**`,
  `Silver: 200 g → 200 × Rs 412 = **Rs 82,367**`,
  `Debts due now: **Rs 50,000**`,
  `Net zakatable wealth: 500,000 + 1,539,202 + 82,367 − 50,000 = **Rs 2,071,570**`,
  `Nisab (silver): 612.36 g × Rs 412 = **Rs 252,192**`,
  `Rs 2,071,570 is above Rs 252,192 → zakat is due.`,
  `**Zakat = 2.5% × Rs 2,071,570 = Rs 51,789.**`,
];

function WorkedExampleTable() {
  return (
    <ScrollTable label="Worked example of a zakat calculation" minClass="min-w-[34rem]">
      <thead>
        <tr>
          <th scope="col" className={th}>{"Step"}</th>
          <th scope="col" className={th}>{"Working"}</th>
        </tr>
      </thead>
      <tbody>
        {workedExample.map((line, index) => {
          const split = line.startsWith("**") ? -1 : line.indexOf(": ");
          if (split === -1) {
            return (
              <tr key={index}>
                <td colSpan={2} className={td}><Rich text={line} /></td>
              </tr>
            );
          }
          return (
            <tr key={index}>
              <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>{line.slice(0, split + 1)}</th>
              <td className={td}><Rich text={line.slice(split + 2)} /></td>
            </tr>
          );
        })}
      </tbody>
    </ScrollTable>
  );
}

function Section({ id, title: heading, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function ZakatCalculatorPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Zakat Calculator" }]}>
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <ZakatProvider>
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Muslim Zakat Calculator: Calculate Your Zakat in 2 Minutes"}</h1>
        <P t={`**Zakat is 2.5% of your net zakatable wealth above the nisab, paid once a lunar year.** Enter your assets below — the result updates as you type.`} />
      </header>

      <section id="the-calculator" aria-label="Zakat calculator" className="scroll-mt-24">
        <ZakatCalculator />
      </section>

      <div className="space-y-4">
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
        <P t={`**Zakat is 2.5% of your net zakatable wealth — cash, gold, silver, savings, business stock and money owed to you, minus your debts — paid once a lunar year, if that wealth is at or above the nisab.** Enter your assets in the calculator above and it does the rest. All calculations happen in your browser. Nothing you enter is sent anywhere or stored.`} />
      </div>
      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4">{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="what-is-zakat" title="What Is Zakat?">
        <P t={`Zakat is one of the Five Pillars of Islam — an obligatory annual charity of 2.5% on a Muslim's savings and wealth that exceeds the nisab threshold and has been held for one full lunar year. When the Prophet ﷺ sent Mu'adh ibn Jabal to Yemen, he told him: "Teach them that Allah has made it obligatory for them to pay the Zakat from their property, and it is to be taken from the wealthy among them and given to the poor." (Bukhari 1395, Muslim 19)`} />
        <P t={`It is not a tax on your income. It is a share of the wealth you already hold — the money sitting in your account, the gold in your drawer, the stock in your shop. If you earn a salary and spend it, there is no zakat on the salary itself. If you save it, and it stays above the nisab for a lunar year, 2.5% of it is due.`} />
      </Section>

      <Section id="the-formula" title="The Formula">
        <P t={`**Zakat = (cash + gold + silver + investments + business stock + money owed to you − debts due now) × 2.5%**`} />
        <P t={`That is the whole calculation. The calculator above does the arithmetic; the sections below explain each part — what counts, what does not, and where the schools differ.`} />
      </Section>

      <Section id="what-counts-as-zakatable-wealth" title="What Counts as Zakatable Wealth">
        <TextTable
          label="What counts as zakatable wealth"
          headers={["Asset", "Counts?", "Notes"]}
          rows={[
            ["Cash in hand", "Yes", "All of it, in any currency."],
            ["Bank balance", "Yes", "Current and savings accounts."],
            ["Gold", "Yes", "At today's market value, by weight and karat."],
            ["Silver", "Yes", "At today's market value."],
            ["Business stock / inventory", "Yes", "At today's selling value."],
            ["Shares held for trading", "Yes", "At today's market value."],
            ["Money owed to you", "Yes", "Only if you expect to be repaid."],
            ["Rental income saved", "Yes", "The saved portion counts as cash."],
            ["Cryptocurrency", "Yes", "Treated like cash by most contemporary scholars — at today's value."],
          ]}
        />
      </Section>

      <Section id="zakat-on-shares-stocks-and-401k" title="Zakat on Shares, Stocks and 401k">
        <P t={`Shares held for trading count at today's market value — they are trade goods. For long-term shares, scholars differ on whether you pay on the full market value or only on the zakatable portion of the company's assets; the calculator counts the value you enter, so enter the zakatable portion if your scholar advises that.`} />
        <P t={`A 401k (or any retirement account) is a US question: most scholars say zakat is due on the vested, accessible balance — the part you could take out — once it passes the nisab and a lunar year. Some say zakat is due only when you withdraw it. If you are unsure, ask a scholar who knows US retirement accounts, and use the shares field in the calculator for the amount.`} />
      </Section>

      <Section id="what-does-not-count" title="What Does NOT Count">
        <TextTable
          label="What does not count as zakatable wealth"
          headers={["Item", "Counts?", "Notes"]}
          rows={[
            ["Your home", "No", "The house you live in is not zakatable."],
            ["Your car", "No", "Personal use, not trade."],
            ["Clothes, furniture, appliances", "No", "Personal use items."],
            ["**Personal-use jewellery**", "**Schools differ**", "**Hanafi: zakat IS due on all gold and silver, including jewellery you wear. Majority (Maliki, Shafi'i, Hanbali): jewellery worn for personal use is exempt. The calculator lets you include it or leave it out — ask your scholar which position you follow.**"],
            ["Salary you spend", "No", "Only what you save counts, once it passes a lunar year."],
            ["Debts owed to you that will never be repaid", "No", "Only count what you realistically expect to receive."],
          ]}
        />
      </Section>

      <Section id="nisab-the-minimum-threshold" title="Nisab — The Minimum Threshold">
        <P t={`Nisab is the minimum wealth on which zakat is due: the value of **87.48 grams of gold** (7.5 tola) or **612.36 grams of silver** (52.5 tola). One tola is 11.664 grams. Some scholars use 85 g of gold and 595 g of silver — the difference is small, and this calculator uses the classical weights.`} />
        <P t={`**Which nisab should you use?** The silver nisab is much lower than the gold nisab — today, about Rs 252,192 (silver) against about Rs 2,937,806 (gold). Most scholars recommend the silver nisab, because it is lower, so more people qualify to pay, and the poor benefit more. Some use the gold nisab. Either is a valid scholarly position — the calculator lets you choose, and defaults to silver.`} />
        <P t={`**Nisab today (5 Dec 2026, at the prices above):**`} />
        <TextTable
          label="Nisab today"
          headers={["Nisab", "Weight", "Value (USD)", "Value (PKR)"]}
          rows={[
            ["Gold nisab", "87.48 g", "$10,629", "Rs 2,937,806"],
            ["Gold nisab (85 g)", "85 g", "$10,328", "Rs 2,854,521"],
            ["Silver nisab", "612.36 g", "$912", "Rs 252,192"],
            ["Silver nisab (595 g)", "595 g", "$887", "Rs 245,042"],
          ]}
        />
        <P t={`Prices change daily. Check today's gold and silver price before you pay — the calculator fetches live prices when it can, and tells you the date of the prices it is using.`} />
      </Section>

      <Section id="hawl-one-lunar-year" title="Hawl — One Lunar Year">
        <P t={`Zakat is due only once a full lunar year (about 354 days) has passed while your wealth stayed above the nisab. You do not pay zakat on money you received yesterday. Pick a date in the year — many people use Ramadan, or the date they first passed the nisab — and pay on that date every year.`} />
        <P t={`If your wealth dips below the nisab during the year and then rises again, the year restarts from when it rises above the nisab again. If it stays above the nisab all year, zakat is due at the end of that year.`} />
      </Section>

      <Section id="worked-example" title="Worked Example — With Today's Real Prices">
        <P t={`A worked example, using the prices on this page (5 Dec 2026):`} />
        <WorkedExampleTable />
        <P t={`A simpler one: if your total zakatable wealth is Rs 100,000 (1 lakh) and it is above the nisab, your zakat is **Rs 2,500**. Every 1,000 means 25 of zakat.`} />
      </Section>

      <Section id="zakat-al-fitr" title="Zakat al-Fitr — The Charity at the End of Ramadan">
        <P t={`Zakat al-Fitr is different from the zakat on wealth. It is paid at the end of Ramadan, before the Eid prayer, **one sa' of staple food per person** — including children — in your household. The Prophet ﷺ "enjoined zakat al-fitr on the Muslims, one sa' of dates or one sa' of barley, and he commanded that it be given before the people went out to the Eid prayer." (Bukhari 1503) Abu Sa'id al-Khudri said: "We used to give one sa' of food, or one sa' of dates, or one sa' of barley, or one sa' of raisins." (Bukhari 1506)`} />
        <P t={`**How much is one sa'?** A sa' is a measure of volume — four scoops made with two cupped hands — which works out to about **2.5 to 3 kilograms** of staple food, depending on the food (Ibn Baz estimated about 3 kg; Ibn 'Uthaymin estimated 2,100 g for wheat). The Hanafi school counts half a sa' of wheat as enough. The staple food is whatever your country eats — rice, wheat, flour, dates.`} />
        <P t={`**Can it be paid in money?** Scholars differ: the majority say food, the Hanafi school allows money. Your mosque announces the local fitrana amount each Ramadan — it is the price of one sa' of staple food. Use the mini-calculator below: enter the number of people in your household and the local fitrana amount per person.`} />
        <P t={`**Zakat al-Fitr vs Zakat al-Mal:**`} />
        <TextTable
          label="Zakat al-Fitr compared with Zakat al-Mal"
          headers={["", "Zakat al-Fitr", "Zakat al-Mal (wealth)"]}
          rows={[
            ["Amount", "One sa' (~2.5–3 kg) of food per person", "2.5% of net zakatable wealth"],
            ["Who pays", "Every Muslim, even for children", "Only those above the nisab"],
            ["When", "End of Ramadan, before Eid prayer", "Once a lunar year, on your zakat date"],
            ["Needs nisab?", "No", "Yes"],
          ]}
        />
      </Section>

      <Section id="who-can-receive-zakat" title="Who Can Receive Zakat?">
        <P t={`The Quran names eight categories: "Zakat is for the poor and the needy, those who administer it, those whose hearts are to be reconciled, to free captives and debtors, in the way of Allah, and for the stranded traveller." (Quran 9:60)`} />
        <P t={`In practice, for most people, that means: the poor and needy first — including relatives who are poor (but **not** your parents, your children, or your spouse; their maintenance is your duty, not your zakat). Zakat cannot be used to build a mosque, and it cannot be given to a non-Muslim (majority view, from the Mu'adh hadith — "taken from the wealthy among them and given to the poor among them", Bukhari 1395). When in doubt, give to the poor — that is the safest and the most rewarded.`} />
      </Section>

      <Section id="10-common-mistakes" title="10 Common Mistakes">
        <P t={`**1. Paying zakat on your income instead of your wealth.** Zakat is 2.5% of what you *hold*, not what you *earn*. A salary you spend has no zakat. Savings you hold for a lunar year do.`} />
        <P t={`**2. Using stale prices.** Gold and silver prices move daily — silver alone moved between $43 and $46.50 an ounce in a single day this week. The Pakistan competitor's worked example still uses silver at Rs 280 a gram; today it is about Rs 412. Always check today's price before you pay.`} />
        <P t={`**3. Forgetting money owed to you.** Loans you gave that you expect back are zakatable wealth. Add them.`} />
        <P t={`**4. Forgetting your debts.** Bills and instalments due now are deducted. But long-term debts: scholars differ on deducting the full amount versus only the next year's instalments — ask a scholar.`} />
        <P t={`**5. Using the gold nisab to avoid paying.** The silver nisab is lower and most scholars recommend it. Choosing gold because it lets you pay nothing, when silver would make you liable, is the wrong reason to choose.`} />
        <P t={`**6. Counting your home and car.** Personal-use items are not zakatable. Only trade goods, savings and precious metals are.`} />
        <P t={`**7. Paying zakat to your parents, children or spouse.** Their maintenance is your duty, not your zakat. Give to other poor relatives instead — that combines charity with keeping family ties.`} />
        <P t={`**8. Paying zakat to build a mosque.** Mosques are built with sadaqah, not zakat — zakat has fixed recipients (Quran 9:60).`} />
        <P t={`**9. Paying Zakat al-Fitr after the Eid prayer.** It must be given *before* the Eid prayer (Bukhari 1503). After the prayer, it counts as ordinary charity.`} />
        <P t={`**10. Treating the calculator as a fatwa.** It is a guide for the standard case. Business, shares, long-term debts, livestock and crops have their own rules — ask a qualified scholar for those.`} />
      </Section>

      <Section id="authenticity-and-sources" title="Authenticity & Sources">
        <P t={`Every rule on this page carries its source:`} />
        <Ul
          items={[
            `**Zakat is obligatory, taken from the rich and given to the poor:** Bukhari 1395 (Mu'adh to Yemen), Muslim 19.`,
            `**The eight categories:** Quran 9:60.`,
            `**Zakat al-Fitr, one sa' before Eid prayer:** Bukhari 1503, 1506; Abu Dawud 1609 (hasan).`,
            `**Nisab weights:** gold 87.48 g (7.5 tola, 20 mithqal), silver 612.36 g (52.5 tola, 200 dirhams) — classical weights, confirmed on every major calculator; alternates 85 g / 595 g noted.`,
            `**Prices:** gold ~$121.50/g, silver ~$1.49/g, USD/PKR 276.4 — all 4 Dec 2026, from goldprice.com, Kitco, BullionVault, Wise and the State Bank of Pakistan. Prices move daily — the calculator fetches live prices when it can and always shows the date.`,
            `**School differences stated, not hidden:** personal-use jewellery (Hanafi vs majority), gold vs silver nisab, money for fitrana (majority vs Hanafi), long-term debts.`,
          ]}
        />
        <P t={`No figure on this page is invented. Where a number comes from the market, it is dated. Where a rule differs between schools, the difference is stated and no side is imposed.`} />
      </Section>

      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-4">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <P t={item.answer} />
          </div>
        ))}
      </section>

      <FitranaCalculator />

      <hr className="border-[var(--line)]" />

      <p className="leading-[1.7]">
        <em>
          {"This page is a guide, not a fatwa. If you are unsure about a ruling, ask your local scholar. For duas about provision and debt, see our "}
          <TextLink href="/duas/dua-for-rizq">{"Dua for Rizq"}</TextLink>
          {" page, for Ramadan duas see "}
          <TextLink href="/duas/dua-for-ramadan">{"Dua for Ramadan"}</TextLink>
          {", and browse all our guides on the "}
          <TextLink href="/duas">{"duas hub"}</TextLink>
          {"."}
        </em>
      </p>

      <PrintPdfButton />
      </ZakatProvider>
    </PageShell>
  );
}
