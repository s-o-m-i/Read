import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Ban,
  Check,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  FileText,
  Handshake,
  Hourglass,
  Layers,
  Link2,
  Mail as MailIcon,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Tag,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import PageShell, { TextLink } from "@/components/content/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/i18n/locales";
import { SITE_EMAIL } from "@/lib/site";
import { PrintPdfButton } from "@/app/duas/dua-for-marriage/PrintPdfButton";

const title = "Write for Us | Guest & Sponsored Posts — TasbihHub";
const description = "Write for TasbihHub: sponsored guest posts and link insertions on dhikr, duas and Muslim life. See packages and pitch your idea.";
const canonical = "https://tasbihhub.com/write-for-us";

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

const SUBJECT_SPONSORED = "Sponsored Post — TasbihHub";
const SUBJECT_LINK = "Link Insertion — TasbihHub";
const SUBJECT_PARTNERSHIP = "Partnership — TasbihHub";

const linkClass = "text-[var(--green-2)] underline decoration-[var(--gold)] underline-offset-4";

function mailtoHref(subject: string) {
  return `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

const darkLinkClass = "text-[var(--gold-soft)] underline decoration-[var(--gold-soft)] underline-offset-4";

function Mail({ subject, variant }: { subject: string; variant?: "dark" }) {
  return (
    <a href={mailtoHref(subject)} className={`${variant === "dark" ? darkLinkClass : linkClass} break-words`}>
      {SITE_EMAIL}
    </a>
  );
}

function WithEmail({ text, subject }: { text: string; subject: string }) {
  const parts = text.split(SITE_EMAIL);
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? <Mail subject={subject} /> : null}
        </span>
      ))}
    </>
  );
}

function Pbuh() {
  return (
    <span className="font-arabic" dir="rtl" lang="ar">
      {"ﷺ"}
    </span>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-[var(--band)] px-1.5 py-0.5 text-[0.9em]">{children}</code>;
}

type Faq = { question: string; answer: string; subject?: string };

const faqs: Faq[] = [
  {
    question: "1. How do I write for TasbihHub?",
    answer:
      'Email sulemandevofficial@gmail.com with the subject "Sponsored Post — TasbihHub". Include a working title, three sentences on the angle, one post of ours you would build on and what you would add, and two or three samples of your published writing. Do not send a full draft with your first email — pitch first. We reply within 7 days if your idea fits.',
    subject: SUBJECT_SPONSORED,
  },
  {
    question: "2. Is guest posting on TasbihHub free?",
    answer:
      "No. Every guest post on TasbihHub is sponsored content, published under a paid package — Standard $25, Premium $50, or Partner $100. There are no free placements. In return, your post is professionally edited, clearly labelled as sponsored, and published to an agreed schedule.",
  },
  {
    question: "3. How much does a sponsored post cost?",
    answer:
      "Standard is $25 (one 1,000+ word post, 1 link, published within 7 days), Premium is $50 (up to 2 links, featured on the hub listing, within 3 days), and Partner is $100 (up to 3 links, hub + homepage placement, within 48 hours, shared on social channels). A link insertion into an existing article is $15 per link, and each extra link in a sponsored post is $10. Payment is made before publishing.",
  },
  {
    question: "4. Can I add a link to an existing article?",
    answer:
      'Yes. A link insertion (niche edit) into an existing published TasbihHub article costs $15 per link, subject to editorial approval and a natural fit with the article. Email sulemandevofficial@gmail.com with the subject "Link Insertion — TasbihHub" and tell us the article, the page you want to link to, and the anchor text.',
    subject: SUBJECT_LINK,
  },
  {
    question: "5. Can I pay for a dofollow link?",
    answer:
      'No — never, at any price. Paid links are rel="sponsored", and every paid post is labelled "Sponsored" and disclosed. Google\'s spam policies treat selling links that pass ranking credit as link spam, and the penalty lands on the publisher. We will not risk TasbihHub for a link sale.',
  },
  {
    question: "6. How many links do I get?",
    answer:
      "It depends on your package: Standard includes 1 link, Premium up to 2 links, and Partner up to 3 links. You can add extra links to a sponsored post for $10 each. Link insertions are $15 per link, one link per insertion.",
  },
  {
    question: "7. How long until my post is published?",
    answer:
      "After your pitch is approved and payment is complete: within 7 days on Standard, within 3 days on Premium, and within 48 hours on Partner. Link insertions are placed within 7 days of approval and payment.",
  },
  {
    question: "8. How long does my post stay live?",
    answer:
      "Sponsored guest posts stay live permanently, unless they break these rules. Link insertions stay live for at least 12 months.",
  },
  {
    question: "9. Do you accept AI-written articles?",
    answer:
      "No. Articles must be written by the named author, in their own words. AI-generated or AI-rewritten text is not accepted. You may use AI to check your spelling — not to write the article. Every draft is screened for AI-generated text.",
  },
  {
    question: "10. Can I write about my own product, app, or book?",
    answer:
      'Yes — as a sponsored post, clearly labelled "Sponsored", with the relationship disclosed in the first paragraph. A guest post must not pretend to be an independent article while quietly selling a product. If the product is genuinely useful to our readers, a sponsored article is the right track.',
  },
  {
    question: "11. What topics do you accept?",
    answer:
      'Dhikr, daily adhkar, prayer, Ramadan, duas for everyday moments, and Muslim life in the West — especially for readers in the USA, Canada and the UK. We do not accept gambling, adult content, CBD or cannabis, payday loans, crypto speculation, weapons, essay-writing services, sectarian content, political campaigning, or fatwas. See "What We Do Not Publish" above for the full list.',
  },
  {
    question: "12. Who owns the article after publication?",
    answer:
      "TasbihHub publishes it and keeps it live. You keep the credit — your name, bio and photo stay on the article — and the right to link to it and quote short excerpts. You may not republish the full article elsewhere.",
  },
  {
    question: "13. I am not a scholar. Can I still write for you?",
    answer:
      'Yes — most of our writers are not scholars. You do not need to be one. You need to write clearly, back every religious claim with its exact source, and say "ask your local scholar" where a ruling is needed. If you are unsure about a source, say so in your pitch and we will check it together.',
  },
  {
    question: "14. What if my pitch is rejected?",
    answer:
      "Most pitches are rejected — usually because the idea is already covered, the angle is not new, or the pitch skipped the guidelines on this page. Read two of our articles, find a gap, and pitch again with a sharper angle. There is no limit on re-pitching, but please do not send the same pitch twice.",
  },
];

const toc = [
  { id: "who-reads-tasbihhub", label: "Who Reads TasbihHub" },
  { id: "three-ways-to-publish", label: "Three Ways to Publish" },
  { id: "sponsored-post-packages", label: "Sponsored Post Packages" },
  { id: "what-we-are-looking-for", label: "What We Are Looking For" },
  { id: "what-we-do-not-publish", label: "What We Do Not Publish" },
  { id: "the-rules", label: "The Rules" },
  { id: "how-to-submit", label: "How to Submit" },
  { id: "link-insertions-niche-edits", label: "Link Insertions (Niche Edits)" },
  { id: "partnerships-for-agencies-and-brands", label: "Partnerships for Agencies & Brands" },
  { id: "what-happens-after-publication", label: "What Happens After Publication" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
] as const;

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: canonical,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: "Tasbih Hub", url: SITE_URL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/* ------------------------------------------------------------------ */
/* Layout helpers — presentation only; every word on the page is kept. */
/* ------------------------------------------------------------------ */

const bodyClass = "text-base leading-[1.75] text-[var(--ink)] [&_li]:text-[var(--ink)]! [&_p]:text-[var(--ink)]!";
const cardBase =
  "scroll-mt-24 rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 shadow-[0_1px_0_rgba(11,37,69,0.04)] sm:p-8";
const darkCard =
  "on-navy scroll-mt-24 rounded-3xl border border-[var(--navy)] bg-[var(--navy)] p-5 shadow-[0_24px_60px_-36px_rgba(11,37,69,0.7)] sm:p-8";
const innerCard = "rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5";
/** A paragraph that starts with a bold label: show the label as a small heading. */
const labelledP =
  "[&>strong:first-child]:mb-1 [&>strong:first-child]:block [&>strong:first-child]:font-display [&>strong:first-child]:text-lg [&>strong:first-child]:text-[var(--ink)]";

type IconType = LucideIcon;

function IconBadge({ icon: Icon, dark, tone }: { icon: IconType; dark?: boolean; tone?: "rose" }) {
  const color =
    tone === "rose"
      ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
      : dark
        ? "bg-white/10 text-[var(--gold-soft)]"
        : "bg-[var(--band)] text-[var(--green-2)]";
  return (
    <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-2xl ${color}`}>
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

function SectionCard({
  id,
  title: heading,
  icon,
  dark,
  children,
}: {
  id: string;
  title: string;
  icon: IconType;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${dark ? darkCard : cardBase} space-y-5 ${dark ? "" : bodyClass}`}>
      <div className="flex items-center gap-3">
        <IconBadge icon={icon} dark={dark} />
        <h2 className={`font-display text-2xl leading-tight sm:text-3xl `}>{heading}</h2>
      </div>
      <div className={`space-y-4 ${dark ? "leading-[1.75]" : ""}`}>{children}</div>
    </section>
  );
}

/** A list item with a small status icon (used for checklists and "do not" lists). */
function Item({ icon: Icon, tone, children }: { icon: IconType; tone?: "rose"; children: ReactNode }) {
  const wrap =
    tone === "rose"
      ? "border-rose-200 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/20"
      : "border-[var(--line)] bg-[var(--bg)]";
  const icon =
    tone === "rose"
      ? "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300"
      : "bg-[var(--band)] text-[var(--green-2)]";
  return (
    <li className={`flex gap-3 rounded-2xl border p-4 ${wrap}`}>
      <span aria-hidden="true" className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${icon}`}>
        <Icon className="size-3.5" strokeWidth={2.5} />
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

const th = "bg-[var(--band)] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]";
const td =
  "border-t border-[var(--line)] px-4 py-4 align-top leading-relaxed max-md:block max-md:border-t-0 max-md:p-0 max-md:before:mb-1 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:uppercase max-md:before:tracking-wide max-md:before:text-[var(--muted)] max-md:before:content-[attr(data-label)]";

export default function WriteForUsPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Write for Us" }]}>
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <div className="mx-auto w-full max-w-6xl space-y-8">
        {/* ------------------------------ Hero ------------------------------ */}
        <header className="grid gap-6 rounded-[2rem] border border-[var(--gold-soft)]/50 bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--band)] p-6 shadow-[0_24px_60px_-40px_rgba(11,37,69,0.5)] sm:p-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
          <div className="space-y-5">
            <span aria-hidden="true" className="block h-1 w-14 rounded-full bg-[var(--gold)]" />
            <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{"Write for Us"}</h1>
            <p className="leading-[1.7] text-[var(--muted)]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
            <p className="ink text-lg leading-[1.75]">{"TasbihHub welcomes sponsored guest posts from writers, brands and agencies in the USA, Canada, UK and beyond. If you can write clearly about dhikr, daily adhkar, prayer, Ramadan or Muslim life in the West — in simple, honest English, with real sources — we want to hear from you."}</p>
            <p className="ink rounded-2xl border-l-4 border-[var(--gold)] bg-[var(--bg-elevated)] px-5 py-4 leading-[1.75] shadow-[0_1px_0_rgba(11,37,69,0.04)]">
              <strong>{"Guest posting on TasbihHub is paid only. There are no free placements."}</strong>
              {" Choose a package, pitch your idea, and if it fits our readers we will publish it under your name, with your links in place. Payment is made before publishing. Every published guest post is clearly labelled as sponsored content."}
            </p>
          </div>
          <p className="on-navy self-start rounded-3xl bg-[var(--navy)] p-6 leading-[1.75] shadow-[0_24px_60px_-36px_rgba(11,37,69,0.7)] sm:p-8 [&>strong]:mb-3 [&>strong]:block [&>strong]:font-display [&>strong]:text-xl [&>strong]:leading-snug">
            <strong>
              {"To pitch, email "}
              <Mail subject={SUBJECT_SPONSORED} variant="dark" />
              {` with the subject "Sponsored Post — TasbihHub".`}
            </strong>
            {" We reply within 7 days if your idea fits. Sending a pitch is no guarantee of publication — payment does not buy publication."}
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
          {/* ------------------------------ Table of contents ------------------------------ */}
          <nav
            aria-label="Table of contents"
            className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
          >
            <p className="mb-3 font-display text-2xl text-[var(--ink)]">Table of contents</p>
            <ol className="grid gap-1 [counter-reset:toc] sm:grid-cols-2 lg:grid-cols-1">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-start gap-3 rounded-xl px-2 py-2 text-sm leading-snug text-[var(--ink)] transition-colors before:mt-px before:grid before:size-6 before:shrink-0 before:place-items-center before:rounded-full before:bg-[var(--band)] before:text-xs before:font-semibold before:text-[var(--green-2)] before:content-[counter(toc)] before:[counter-increment:toc] hover:bg-[var(--band)] hover:text-[var(--green-2)]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 space-y-8">
            {/* ------------------------------ Who reads ------------------------------ */}
            <SectionCard id="who-reads-tasbihhub" title="Who Reads TasbihHub" icon={Users}>
              <p>
                {"TasbihHub started as a free online Tasbih counter — SubhanAllah, Alhamdulillah, Allahu Akbar, Istighfar, Salawat — with no account needed. It has grown into a guide to dhikr and daily duas: the "}
                <TextLink href="/duas">{"duas hub"}</TextLink>
                {" and the "}
                <TextLink href="/adhkar">{"adhkar hub"}</TextLink>
                {", with full guides to the duas Muslims actually search for — Dua Qunoot, Istikhara, Sayyidul Istighfar, Dua for Anxiety, Dua for Sleeping, Dua for Rizq, and more."}
              </p>
              <p>{"Our readers are Muslims in the USA, Canada, the UK and other English-speaking countries, and Muslims in Pakistan and around the world who read in English. They are not scholars — they are ordinary Muslims trying to pray better, remember Allah more, and live their faith at work, at school, and at home. Write for them: plain English, short sentences, no jargon, and every claim backed by a source they can check."}</p>
            </SectionCard>

            {/* ------------------------------ Three ways ------------------------------ */}
            <SectionCard id="three-ways-to-publish" title="Three Ways to Publish" icon={Layers}>
              <div className="grid gap-4 md:grid-cols-3">
                <div className={`${innerCard} space-y-3`}>
                  <IconBadge icon={FileText} />
                  <h3 className="font-display text-xl leading-snug">{"1. Sponsored Guest Post"}</h3>
                  <p>{`A full original article, written for TasbihHub, published under your name, clearly labelled "Sponsored". You write it (or we can discuss it), we edit it, we publish it.`}</p>
                </div>
                <div className={`${innerCard} space-y-3`}>
                  <IconBadge icon={Link2} />
                  <h3 className="font-display text-xl leading-snug">{"2. Link Insertion (Niche Edit)"}</h3>
                  <p>
                    {"A link added to an "}
                    <strong>{"existing published TasbihHub article"}</strong>
                    {" — a niche edit. You tell us the article and the link, we check the fit, and if it reads naturally we add it. See the Link Insertions section below for the rules."}
                  </p>
                </div>
                <div className={`${innerCard} space-y-3`}>
                  <IconBadge icon={Handshake} />
                  <h3 className="font-display text-xl leading-snug">{"3. Partnerships for Agencies & Brands"}</h3>
                  <p>{"Ongoing sponsored placements — regular guest posts, link insertions across our existing articles, and coordinated content campaigns, all under one agreement with a single point of contact. Tell us your monthly volume and target topics, and we will put together a partnership package to match."}</p>
                </div>
              </div>
            </SectionCard>

            {/* ------------------------------ Packages ------------------------------ */}
            <SectionCard id="sponsored-post-packages" title="Sponsored Post Packages" icon={Tag}>
              <p>{"Every package includes editorial review and a sponsored label on the published post. Payment is required before publishing."}</p>
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]" aria-label="Sponsored post packages">
                <table className="w-full border-collapse text-left text-sm sm:text-base max-md:block">
                  <thead className="max-md:sr-only">
                    <tr>
                      <th scope="col" className={th}>{"Package"}</th>
                      <th scope="col" className={th}>{"Price"}</th>
                      <th scope="col" className={th}>{"What you get"}</th>
                    </tr>
                  </thead>
                  <tbody className="max-md:block">
                    <tr className="max-md:block max-md:space-y-3 max-md:border-b max-md:border-[var(--line)] max-md:p-5 max-md:last:border-b-0">
                      <td className={`${td} font-display text-xl`} data-label="Package"><strong>{"Standard"}</strong></td>
                      <td className={`${td} font-display text-3xl whitespace-nowrap text-[var(--green-2)]`} data-label="Price"><strong>{"$25"}</strong></td>
                      <td className={td} data-label="What you get">{"One sponsored guest post — a 1,000+ word original article. One link, in the article or in your author bio. Editorial review included. Published within 7 days of approval and payment."}</td>
                    </tr>
                    <tr className="max-md:block max-md:space-y-3 max-md:border-b max-md:border-[var(--line)] max-md:p-5 max-md:last:border-b-0">
                      <td className={`${td} font-display text-xl`} data-label="Package"><strong>{"Premium"}</strong></td>
                      <td className={`${td} font-display text-3xl whitespace-nowrap text-[var(--green-2)]`} data-label="Price"><strong>{"$50"}</strong></td>
                      <td className={td} data-label="What you get">{"Everything in Standard. Up to 2 links. Featured placement on the duas/adhkar hub listing. Priority review — published within 3 days."}</td>
                    </tr>
                    <tr className="max-md:block max-md:space-y-3 max-md:border-b max-md:border-[var(--line)] max-md:p-5 max-md:last:border-b-0">
                      <td className={`${td} font-display text-xl`} data-label="Package"><strong>{"Partner"}</strong></td>
                      <td className={`${td} font-display text-3xl whitespace-nowrap text-[var(--green-2)]`} data-label="Price"><strong>{"$100"}</strong></td>
                      <td className={td} data-label="What you get">{"Everything in Premium. Up to 3 links. Featured on the hub listing, plus a homepage placement. Fastest priority — published within 48 hours. Shared on TasbihHub's social channels."}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                <li className={innerCard}><strong>{"Link insertion: $15 per link"}</strong>{", added to an existing published article (see below)."}</li>
                <li className={innerCard}><strong>{"Extra link: $10"}</strong>{" for each additional link in your sponsored post."}</li>
              </ul>
              <p className="rounded-2xl border border-[var(--gold-soft)]/60 bg-[var(--band)] p-5">
                <strong>{"Our link policy, stated plainly."}</strong>
                {" We link where it helps the reader, never to pass ranking value. Paid links are "}
                <Code>{`rel="sponsored"`}</Code>
                {`, and every paid post is labelled "Sponsored" and disclosed in the post itself. We never sell a dofollow link — not for any price. That is Google's rule, and it is ours too: Google's spam policies treat selling links that pass ranking credit as link spam, and the penalty lands on the publisher — on us. So if you are writing to us only to buy a dofollow link, do not pitch. If you want to reach our readers with a clearly labelled sponsored article or a natural link insertion, you are welcome.`}
              </p>
            </SectionCard>

            {/* ------------------------------ Looking for ------------------------------ */}
            <SectionCard id="what-we-are-looking-for" title="What We Are Looking For" icon={Search}>
              <p>{"We publish original English articles about dhikr, daily adhkar, prayer, Ramadan, and Muslim life in the West. Good pitches answer a question our readers are actually asking, with something new — a fresh angle, a tested method, a personal experience, or deeper detail than what already ranks."}</p>
              <p className="font-display text-xl"><strong>{"Topics we want most right now:"}</strong></p>
              <ul className="grid gap-3 md:grid-cols-2">
                <Item icon={Check}><strong>{"Ramadan 2027 in the USA, UK and Canada"}</strong>{" — fasting, Taraweeh, and working while fasting. Dates are expected, not final: first fast expected Monday 8 February 2027 (Tuesday 9 February possible), Eid al-Fitr expected Wednesday 10 March 2027."}</Item>
                <Item icon={Check}><strong>{"Dhikr After Salah"}</strong>{" — a complete post-prayer adhkar guide."}</Item>
                <Item icon={Check}><strong>{"Dhikr for Anxiety and Better Sleep"}</strong>{" — a nightly routine that actually works."}</Item>
                <Item icon={Check}><strong>{"How to Keep a Daily Dhikr Habit at Work or School in the West"}</strong>{" — practical, not preachy."}</Item>
                <Item icon={Check}><strong>{"Teaching Kids Dhikr"}</strong>{" — a family Tasbih routine using the counter."}</Item>
                <Item icon={Check}><strong>{"Du'as for everyday moments"}</strong>{" — eating, travel, entering home and mosque, protection, success, health, parents, marriage."}</Item>
                <Item icon={Check}><strong>{"Muslim life in the West"}</strong>{" — raising children, finding community, keeping faith at work, Ramadan away from home."}</Item>
              </ul>
              <p className="rounded-2xl border-l-4 border-[var(--gold)] bg-[var(--band)] px-5 py-4">
                <strong>{"What a good pitch looks like:"}</strong>
                {" a working title, three sentences on the angle, and one post of ours you would build on — and what you would add. That last part matters most. It proves you have read the site, and it tells us your piece will fit it. Pitches that skip it are usually rejected."}
              </p>
            </SectionCard>

            {/* ------------------------------ Do not publish ------------------------------ */}
            <SectionCard id="what-we-do-not-publish" title="What We Do Not Publish" icon={Ban}>
              <ul className="grid gap-3">
                <Item icon={X} tone="rose"><strong>{"Gambling, adult content, CBD or cannabis, payday or high-risk loans, crypto speculation, weapons, essay-writing services."}</strong>{" These are never accepted, in any package."}</Item>
                <Item icon={X} tone="rose"><strong>{"Press releases or product announcements rewritten as articles."}</strong>{" If it is an ad, say so — it goes in the sponsored track, labelled."}</Item>
                <Item icon={X} tone="rose"><strong>{"General overviews that could have been written without any experience."}</strong>{` "What is dhikr?" is already covered. Show us something you have done, tested, or lived.`}</Item>
                <Item icon={X} tone="rose"><strong>{"Listicles of tools or apps."}</strong>{" A list with no testing is not a guide."}</Item>
                <Item icon={X} tone="rose"><strong>{"Pieces that exist only to place a link."}</strong>{" If the link is the point, the article is not — and we will reject it even if you pay."}</Item>
                <Item icon={X} tone="rose"><strong>{"Sectarian content, political campaigning, or fatwas."}</strong>{` TasbihHub is not a fatwa site. If a ruling is needed, the article must say "ask your local scholar" — we do not issue rulings.`}</Item>
                <Item icon={X} tone="rose"><strong>{"Anything that promises a guaranteed spiritual result"}</strong>{` — "recite this 41 times and your wish will be granted", "this dua guarantees marriage", "this surah guarantees wealth". The Quran and Sunnah do not promise that, and neither do we.`}</Item>
                <Item icon={X} tone="rose"><strong>{"Anything that violates Google's spam policies"}</strong>{" — scaled content abuse, site reputation abuse, or link spam."}</Item>
              </ul>
            </SectionCard>

            {/* ------------------------------ Rules ------------------------------ */}
            <SectionCard id="the-rules" title="The Rules" icon={ShieldCheck}>
              <p>{"Every article — guest post or link insertion — must meet all of these before it is published."}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <p className={`${innerCard} ${labelledP}`}><strong>{"Originality."}</strong>{" 100% original, unpublished, and exclusive to TasbihHub. Every draft is checked with a plagiarism checker. Copied text beyond short cited quotes is returned. Spun, paraphrased, or tool-rewritten articles are rejected."}</p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"Human-written."}</strong>{" Written by the named author, in your own words. AI-generated or AI-rewritten text is not accepted. You may use AI to check your spelling — not to write the article."}</p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"Length."}</strong>{" At least 1,000 words. Shorter pieces are returned without review."}</p>
                <p className={`${innerCard} ${labelledP} md:col-span-2`}>
                  <strong>{"Sources."}</strong>
                  {" Every religious claim must carry its source, with the exact number: the Quran by surah and verse, or the hadith by book and number (for example, Sahih al-Bukhari 6369, Sunan Abi Dawud 1554). Unsourced claims about what the Prophet "}
                  <Pbuh />
                  {" said are removed. If a narration is weak, say so — do not present it as authentic. See our "}
                  <TextLink href="/duas/dua-for-anxiety">{"Dua for Anxiety"}</TextLink>
                  {" and "}
                  <TextLink href="/duas/dua-for-sleeping">{"Dua for Sleeping"}</TextLink>
                  {" pages for the standard we hold ourselves to."}
                </p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"English."}</strong>{" Simple, clear English. Short sentences. No keyword stuffing, no repeating the same phrase to rank for it, no sales language. Our readers are not scholars — write so a 16-year-old in London or Toronto can follow you."}</p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"Links."}</strong>{" Your package sets how many links your post includes — see the pricing above. In-body links only where they are the best available source for the reader — never with keyword-stuffed anchor text. We may add internal links to our own pages during editing."}</p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"Disclosure."}</strong>{" If you have a relationship with any product, person, or organisation you mention, disclose it in the first paragraph. Readers trust articles more when they know who is speaking."}</p>
                <p className={`${innerCard} ${labelledP}`}><strong>{"Editing."}</strong>{" We edit every accepted article for clarity, style, accuracy, and length. We may change the title, the headings, and the links. We will not change the meaning of your religious claims without asking you. Up to two revision rounds; after that, we publish or we decline."}</p>
                <p className={`${innerCard} ${labelledP} md:col-span-2`}><strong>{"Author."}</strong>{` A real, named author, with a short bio and a photo. No pen names, no agencies writing under a fake name, no "team" bylines.`}</p>
              </div>
            </SectionCard>

            {/* ------------------------------ How to submit ------------------------------ */}
            <SectionCard id="how-to-submit" title="How to Submit" icon={Send}>
              <p>{"Four simple steps, from first pitch to published post. Do not send a finished article cold — pitch the idea first so we can confirm the topic fits and is not already covered."}</p>
              <div className="space-y-4">
                <div className={`${innerCard} flex gap-4`}>
                  <IconBadge icon={MailIcon} />
                  <p className={`min-w-0 ${labelledP}`}>
                    <strong>{"Step 1 — Pitch."}</strong>
                    {" Email "}
                    <Mail subject={SUBJECT_SPONSORED} />
                    {" with the subject "}
                    <strong>{`"Sponsored Post — TasbihHub"`}</strong>
                    {". Tell us the article title, the primary topic, and a short summary — there is no need to send a finished article yet. Include a working title, three sentences on the angle, one post of ours you would build on and what you would add, and two or three samples of your published writing (links, not attachments)."}
                  </p>
                </div>
                <div className={`${innerCard} flex gap-4`}>
                  <IconBadge icon={ClipboardCheck} />
                  <p className={`min-w-0 ${labelledP}`}>
                    <strong>{"Step 2 — Review."}</strong>
                    {" Our editor reviews every pitch for topic fit, originality, and reader value, and replies with an approval, constructive feedback, or a polite no — within "}
                    <strong>{"7 days"}</strong>
                    {" if your idea fits. If you hear nothing in 7 days, the answer is no. We read every pitch; we cannot reply to all of them."}
                  </p>
                </div>
                <div className={`${innerCard} flex gap-4`}>
                  <IconBadge icon={CreditCard} />
                  <p className={`min-w-0 ${labelledP}`}><strong>{"Step 3 — Payment."}</strong>{" Once your pitch is approved, choose your package. We send an invoice, and payment is completed before publishing — there are no free placements."}</p>
                </div>
                <div className={`${innerCard} flex gap-4`}>
                  <IconBadge icon={Rocket} />
                  <p className={`min-w-0 ${labelledP}`}><strong>{"Step 4 — Publish."}</strong>{" Send the finished article (as a Google Doc, within 14 days of approval) and we edit it lightly, label it as sponsored, and publish it within your package's timeframe — then share the live link with you."}</p>
                </div>
              </div>
            </SectionCard>

            {/* ------------------------------ Link insertions ------------------------------ */}
            <SectionCard id="link-insertions-niche-edits" title="Link Insertions (Niche Edits)" icon={Link2}>
              <p>
                {"A link insertion — also called a niche edit — is a link added to an "}
                <strong>{"existing published TasbihHub article"}</strong>
                {", instead of a new guest post. It costs "}
                <strong>{"$15 per link"}</strong>
                {"."}
              </p>
              <p className="font-display text-xl"><strong>{"How it works:"}</strong></p>
              <ol className="space-y-3 [counter-reset:step]">
                {[
                  <>
                    {"Tell us the article you want the link in, the page you want to link to, and the anchor text you want. Email "}
                    <Mail subject={SUBJECT_LINK} />
                    {" with the subject "}
                    <strong>{`"Link Insertion — TasbihHub"`}</strong>
                    {"."}
                  </>,
                  <>{"We check the fit. The link must belong in that article — the same topic, the same reader, a sentence where the link genuinely helps. If it does not fit naturally, we decline it. A forced link is never added, even if you pay."}</>,
                  <>
                    {"We add the link with "}
                    <Code>{`rel="sponsored"`}</Code>
                    {", and the article is marked to show it contains a sponsored link. Payment is made before the link goes live."}
                  </>,
                  <>{"The link stays live for at least 12 months."}</>,
                ].map((content, index) => (
                  <li
                    key={index}
                    className={`${innerCard} relative pl-16 sm:pl-16 before:absolute before:left-4 before:top-4 before:grid before:size-8 before:place-items-center before:rounded-full before:bg-[var(--green)] before:text-sm before:font-semibold before:text-[#f7f3ea] before:content-[counter(step)] before:[counter-increment:step] dark:before:text-[#14241c]`}
                  >
                    {content}
                  </li>
                ))}
              </ol>
              <p className="font-display text-xl"><strong>{"Rules for link insertions:"}</strong></p>
              <ul className="grid gap-3">
                <Item icon={Check}>{"The linked page must be in the same niche — Islamic content, dhikr, duas, prayer, Ramadan, or Muslim life. We do not insert links to gambling, adult, CBD, payday-loan, crypto, weapons, or essay-writing pages, in any article."}</Item>
                <Item icon={Check}>{"One link per insertion. No keyword-stuffed anchor text — the anchor must read like a normal sentence."}</Item>
                <Item icon={Check}>{"We do not insert links into the homepage, the Tasbih counter, or the About page."}</Item>
                <Item icon={Check}>{"We may decline a link insertion even after payment is offered. If we decline before you pay, nothing is owed. If you already paid and we cannot place the link, we refund the fee."}</Item>
              </ul>
            </SectionCard>

            {/* ------------------------------ Partnerships ------------------------------ */}
            <SectionCard id="partnerships-for-agencies-and-brands" title="Partnerships for Agencies & Brands" icon={Handshake} dark>
              <p>{"Agencies, SaaS brands, and marketing teams can partner with TasbihHub for ongoing sponsored placements — regular guest posts, link insertions across our existing articles, and coordinated content campaigns, all under one agreement with a single point of contact."}</p>
              <p>
                {"Tell us your monthly volume and target topics, and we will put together a partnership package to match. Email "}
                <Mail subject={SUBJECT_PARTNERSHIP} variant="dark" />
                {" with the subject "}
                <strong>{`"Partnership — TasbihHub"`}</strong>
                {"."}
              </p>
            </SectionCard>

            {/* ------------------------------ After publication ------------------------------ */}
            <SectionCard id="what-happens-after-publication" title="What Happens After Publication" icon={Hourglass}>
              <ul className="grid gap-4 sm:grid-cols-2">
                <li className={`${innerCard} ${labelledP}`}>
                  <strong>{"We promote it."}</strong>
                  {" Sponsored articles are linked from the relevant hub page ("}
                  <TextLink href="/duas">{"duas"}</TextLink>
                  {" or "}
                  <TextLink href="/adhkar">{"adhkar"}</TextLink>
                  {") and shared with our readers. Partner-package articles are also shared on our social channels."}
                </li>
                <li className={`${innerCard} ${labelledP}`}><strong>{"We may update it."}</strong>{" If a source is corrected or a fact changes, we update the article and note the change. You will be told."}</li>
                <li className={`${innerCard} ${labelledP}`}><strong>{"We may remove it."}</strong>{" If an article is found to break these rules after publication — plagiarism, a false religious claim, a hidden commercial link — we remove it without notice and refund the fee. The rules do not end at publication."}</li>
                <li className={`${innerCard} ${labelledP}`}><strong>{"You keep the credit."}</strong>{" Your name, bio, and photo stay on the article. You may link to the published article from your own site and social media."}</li>
              </ul>
            </SectionCard>

            {/* ------------------------------ FAQ ------------------------------ */}
            <SectionCard id="frequently-asked-questions" title="Frequently Asked Questions" icon={CircleHelp}>
              <div className="space-y-4">
                {faqs.map((item) => (
                  <div key={item.question} className={`${innerCard} space-y-2 border-l-4 border-l-[var(--gold-soft)]`}>
                    <h3 className="font-display text-xl leading-snug">{item.question}</h3>
                    <p>
                      <WithEmail text={item.answer} subject={item.subject ?? SUBJECT_SPONSORED} />
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* ------------------------------ Closing call to action ------------------------------ */}
            <section className="space-y-4">
              <p className={`${darkCard} text-lg leading-[1.75]`}>
                <strong>{"Ready to pitch?"}</strong>
                {" Email "}
                <Mail subject={SUBJECT_SPONSORED} variant="dark" />
                {" — subject "}
                <strong>{`"Sponsored Post — TasbihHub"`}</strong>
                {" for a guest post, "}
                <strong>{`"Link Insertion — TasbihHub"`}</strong>
                {" for a niche edit, or "}
                <strong>{`"Partnership — TasbihHub"`}</strong>
                {" for ongoing placements. Include a working title, three sentences on the angle, one post of ours you would build on and what you would add, and two or three samples of your writing."}
              </p>
              <p className={`${innerCard} ${bodyClass}`}>
                {"And if you just want to use the counter, it is free, with no account needed — "}
                <TextLink href="/">{"open the Tasbih counter"}</TextLink>
                {"."}
              </p>
            </section>

            <PrintPdfButton />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
