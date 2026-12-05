import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";
import { QiblaFinder, type QiblaCity } from "./QiblaFinder";

const title = "Find the Qibla: Qibla Finder, Compass & Direction";
const description = "Find the Qibla direction in seconds: live compass, exact bearing and distance to Makkah, plus sun and shadow methods that work without a compass.";
const canonical = "https://tasbihhub.com/qibla-finder";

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
    title,
    description,
  },
};

/** Approximate bearings (from true north) and great-circle distances to the Kaaba, from the spec's city table. */
const cities: QiblaCity[] = [
  { name: "Karachi", bearing: 268, word: "West", km: 2800 },
  { name: "Lahore", bearing: 260, word: "West", km: 3598 },
  { name: "Islamabad", bearing: 256, word: "West-southwest", km: 3528 },
  { name: "Rawalpindi", bearing: 256, word: "West-southwest", km: 3527 },
  { name: "Dubai", bearing: 258, word: "West", km: 1631 },
  { name: "Jeddah", bearing: 96, word: "East", km: 66 },
  { name: "Madinah", bearing: 176, word: "South", km: 346 },
  { name: "Istanbul", bearing: 152, word: "South-southeast", km: 2405 },
  { name: "Delhi", bearing: 267, word: "West", km: 3835 },
  { name: "London", bearing: 119, word: "East-southeast", km: 4794 },
  { name: "Paris", bearing: 119, word: "East-southeast", km: 4496 },
  { name: "New York", bearing: 58, word: "Northeast", km: 10306 },
  { name: "Toronto", bearing: 55, word: "Northeast", km: 10496 },
  { name: "Chicago", bearing: 49, word: "Northeast", km: 11146 },
  { name: "Houston", bearing: 45, word: "Northeast", km: 12574 },
  { name: "Los Angeles", bearing: 24, word: "Northeast", km: 13424 },
  { name: "Jakarta", bearing: 295, word: "West-northwest", km: 7920 },
  { name: "Kuala Lumpur", bearing: 293, word: "West-northwest", km: 6974 },
  { name: "Sydney", bearing: 277, word: "West", km: 13236 },
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "1. Which direction is the Qibla from my location?",
    answer: `The page detects your location automatically when it loads and shows your exact bearing in degrees from true north, plus the distance to Makkah. If location is blocked, tap "Detect my location again" or pick your city from the table: from Karachi it is about 268° (west), from London about 119°, from New York about 58°.`,
  },
  {
    question: "2. How do I find the Qibla with my phone?",
    answer: `Open this page on your phone and allow location and compass access when asked — the direction appears automatically. Hold the phone flat and level away from metal, and turn until the Kaaba marker sits at the top of the dial.`,
  },
  {
    question: "3. How do I find the Qibla without a compass?",
    answer: `Use the sun. At solar noon the shadow of a vertical stick points to true north (in the northern hemisphere); turn from there by your Qibla bearing. Or use the sun-over-Kaaba moments (27–28 May and 15–16 July) — the shadow then points exactly away from the Qibla.`,
  },
  {
    question: "4. Why is the Qibla from New York north-east, not south-east?",
    answer: `Because the Earth is a sphere. The Qibla is the great-circle bearing — the shortest path over the globe — not a straight line on a flat map. From New York that path starts at about 58°, north-east.`,
  },
  {
    question: "5. What is the Qibla direction from Karachi / Lahore / Islamabad?",
    answer: `About 268° from Karachi, 260° from Lahore, 256° from Islamabad and Rawalpindi — all roughly west. Use the tool above for your exact street, or the city table for the approximate figure.`,
  },
  {
    question: "6. Is the Qibla the same everywhere in one city?",
    answer: `Near enough for prayer — the bearing changes by less than a degree across a city. It changes properly only when you travel to another town.`,
  },
  {
    question: "7. Do I need an app for the Qibla?",
    answer: `No. This page works in your browser with nothing to install and no account. A phone compass helps, but the bearing number and the sun methods work without any sensor.`,
  },
  {
    question: "8. Why does my phone compass disagree with the bearing?",
    answer: `Phone compasses point to magnetic north, not true north, and they drift near metal, speakers and chargers. Calibrate with a figure-8 outdoors, hold the phone flat, and cross-check with a sun method.`,
  },
  {
    question: "9. What are the Qibla days when the sun is over the Kaaba?",
    answer: `Around 27–28 May at 09:18 UTC (12:18 Makkah time) and around 15–16 July at 09:27 UTC (12:27 Makkah time). At those moments a shadow points exactly away from the Qibla.`,
  },
  {
    question: "10. Can I find the Qibla at night?",
    answer: `Yes — the bearing number never changes, so use the figure from the tool or the city table with any compass. In the northern hemisphere Polaris (the North Star) sits within about a degree of true north and does not move through the night.`,
  },
  {
    question: "11. Is my location stored or shared?",
    answer: `No. The calculation happens in your browser. Your location is never stored, sent or shared with anyone.`,
  },
  {
    question: "12. Does this page give prayer times too?",
    answer: `Not yet — this tool is the Qibla direction only. Prayer times may be added later; for now use your local masjid timetable, and note that solar noon (close to Dhuhr) is the moment the shadow method uses.`,
  },
  {
    question: "13. What is the Qibla angle?",
    answer: `The Qibla angle is the bearing in degrees clockwise from true north — e.g. about 268° from Karachi, 119° from London, 58° from New York.`,
  },
  {
    question: "14. How far is Makkah from me?",
    answer: `The finder shows the great-circle distance — e.g. about 2,800 km from Karachi, 4,794 km from London, 10,306 km from New York.`,
  },
  {
    question: "15. What if I am travelling?",
    answer: `Re-run the finder at your new location. The bearing changes with where you stand, so a bearing saved from home is wrong abroad.`,
  },
];

/** Plain-text version for the FAQPage schema: the draft's markdown markers removed, wording unchanged. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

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
  name: title,
  description,
  url: canonical,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: "Tasbih Hub", url: SITE_URL },
};

/** Inline renderer for the draft's text: **bold**, *italic* and [link](/href). */
function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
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

function Ol({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ol>
  );
}

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

function Section({ id, title: heading, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-3xl">{heading}</h2>
      {children}
    </section>
  );
}

export default function QiblaFinderPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Qibla Finder" }]}>
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <p className="text-sm">
        <TextLink href="/tools">← All Tools</TextLink>
      </p>
      <header className="space-y-3">
        <h1 className="font-display text-3xl leading-tight sm:text-5xl">{"Find the Qibla: Qibla Finder, Compass & Direction"}</h1>
        <P t={`**The Qibla is the direction of the Kaaba in Makkah.** Tap the button for your exact bearing and distance — or pick your city.`} />
      </header>

      <section id="the-finder" aria-label="Qibla finder" className="scroll-mt-24">
        <QiblaFinder cities={cities} />
      </section>

      <Section id="what-is-the-qibla-direction" title="What is the Qibla direction?">
        <P t={`The Qibla is the direction Muslims face in prayer (salah): toward the Kaaba, the cube-shaped structure at the centre of the Sacred Mosque (Masjid al-Haram) in Makkah, Saudi Arabia. Allah says: "Turn your face toward al-Masjid al-Haram" (Quran 2:144). Wherever you are on Earth, the Qibla is a single compass bearing from your exact location — and this tool calculates it from your coordinates.`} />
      </Section>

      <Section id="why-the-qibla-is-not-a-straight-line-on-a-map" title="Why the Qibla is not a straight line on a map">
        <P t={`Because the Earth is a sphere, the true direction to Makkah is rarely a straight line on a flat map. It is the **great-circle bearing**: the first bearing of the shortest path across the globe to the Kaaba (21.4225° N, 39.8262° E). That is why the Qibla from New York is about 58° — north-east — while a flat map suggests south-east (about 101°). The map is wrong; the great circle is right. The same maths was already being computed by Muslim astronomers such as al-Biruni in the 11th century.`} />
        <P t={`Worked example (Karachi): from 24.8607° N, 67.0011° E, the great-circle bearing to the Kaaba is ≈ 268° — almost due west, slightly south of west. On a flat map the line looks like it should point south-west; the great circle is the shorter path over the curve of the Earth, which is why it points west.`} />
      </Section>

      <Section id="how-to-use-the-qibla-finder" title="How to use the Qibla finder (3 steps)">
        <Ol
          items={[
            `**Allow location when asked.** The page detects your location automatically when it loads and shows your Qibla direction right away. Your location stays in your browser — it is never stored or sent. If you blocked location, tap "Detect my location again" or pick your city below instead.`,
            `**On a phone, allow the compass** (iOS asks with a tap), hold the phone flat and level, away from metal and magnets, and turn until the Kaaba marker sits at the top of the dial.`,
            `**No compass? Use the bearing.** On a desktop, or if your phone has no compass sensor, read the degrees (e.g. 268°) and face that bearing from true north using any compass — or use one of the sun methods below.`,
          ]}
        />
        <div className="overflow-x-auto" tabIndex={0} aria-label="Qibla bearing and distance from major cities">
          <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
            <caption className="pb-2 text-left text-sm text-[var(--muted)]">
              {"Qibla bearing (from true north) and distance to Makkah from major cities — approximate."}
            </caption>
            <thead>
              <tr>
                <th scope="col" className={th}>{"City"}</th>
                <th scope="col" className={th}>{"Qibla bearing (from true north)"}</th>
                <th scope="col" className={th}>{"Distance to Makkah"}</th>
              </tr>
            </thead>
            <tbody>
              {cities.map((city) => (
                <tr key={city.name}>
                  <th scope="row" className={`${td} font-medium text-[var(--ink)]`}>{city.name}</th>
                  <td className={td}>{`≈ ${city.bearing}° (${city.word})`}</td>
                  <td className={td}>{`≈ ${city.km.toLocaleString("en-US")} km`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="find-the-qibla-without-a-compass" title="Find the Qibla without a compass — three sun methods">
        <P t={`**1. The sun over the Kaaba (twice a year — the gold standard).** Twice a year the sun stands directly above the Kaaba: around **27–28 May at 09:18 UTC (12:18 Makkah time)** and around **15–16 July at 09:27 UTC (12:27 Makkah time)**. At that exact moment, anywhere the sun is visible, the shadow of an upright object points **exactly away** from the Qibla. Stand facing opposite the shadow and you are facing the Qibla. It needs no compass, no phone and no calculation, and it is the standard other methods are checked against. Its limit is that it exists for two instants a year, and it is useless where the sun is below the horizon at that time. Within a week either side of those dates the sun's position shifts by less than a degree, so you can still mark a prayer line at home.`} />
        <P t={`**2. The solar-noon shadow (any clear day).** At local solar noon — close to Dhuhr time — the shadow of a vertical stick lies exactly on the north–south line. North of the Tropic of Cancer the shadow points to true north. Mark that line once in the room you pray in, then turn from it by your Qibla bearing (from the table above). You now have a permanent true-north reference, good for as long as the furniture stays put.`} />
        <P t={`**3. The 15-minute shadow stick.** Plant a straight stick upright on flat, sunlit ground and mark the tip of its shadow (Point A). Wait 15–20 minutes, then mark the new shadow tip (Point B). The line from A to B runs west to east. Stand with Point A on your left and Point B on your right — you are facing true north, with zero magnetic error. Then turn clockwise by your Qibla bearing.`} />
      </Section>

      <Section id="true-north-vs-magnetic-north" title="True north vs magnetic north — the mistake that matters most">
        <P t={`A compass points to **magnetic** north, which differs from true north by an amount called magnetic declination — 10° or more in parts of the world, and it drifts a little every year. The rule: compass bearing = true bearing minus easterly declination (or plus westerly declination). Indoors the problem is worse than declination: reinforced concrete, air conditioners, chargers and speakers make phone readings unreliable. Step onto a balcony or into a yard, calibrate by tracing a figure-8, then read. When in doubt, the sun methods above have no magnetic error at all.`} />
      </Section>

      <Section id="5-common-mistakes" title="5 common mistakes">
        <Ol
          items={[
            `**Trusting a flat map.** The straight line on a map is not the shortest path on a sphere. From New York the map says south-east; the real Qibla is north-east (58°).`,
            `**Using magnetic north as true north.** Without the declination correction you can be 10°+ out. The live dial corrects where the browser supplies true heading; a hand compass needs the local declination.`,
            `**Reading a compass indoors.** Steel, speakers and chargers bend the reading. Go outside or to a balcony, calibrate with a figure-8, then read.`,
            `**Borrowing a neighbour's bearing.** The bearing changes as you travel — even a neighbouring town's number is wrong for you. Use your own coordinates or your own city from the table.`,
            `**Trusting one app reading.** Check once with a sun method and mark the spot at home. The direction never changes for your location, so you only need to get it right once.`,
          ]}
        />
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

      <PrintPdfButton />
    </PageShell>
  );
}
