import type { Metadata } from "next";
import type { ReactNode } from "react";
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

function Mail({ subject }: { subject: string }) {
  return (
    <a href={mailtoHref(subject)} className={linkClass}>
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

const th = "border-b border-[var(--line)] bg-[var(--band)] px-3 py-3 font-medium text-[var(--ink)]";
const td = "border-b border-[var(--line)] px-3 py-3 align-top whitespace-normal leading-relaxed";

export default function WriteForUsPage() {
  return (
    <PageShell crumbs={[{ name: "Home", href: "/" }, { name: "Write for Us" }]}>
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <header className="space-y-4">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{"Write for Us"}</h1>
        <p className="leading-[1.7]"><em>{"Written and maintained by Muhammad Suleman."}</em></p>
        <p>{"TasbihHub welcomes sponsored guest posts from writers, brands and agencies in the USA, Canada, UK and beyond. If you can write clearly about dhikr, daily adhkar, prayer, Ramadan or Muslim life in the West — in simple, honest English, with real sources — we want to hear from you."}</p>
        <p>
          <strong>{"Guest posting on TasbihHub is paid only. There are no free placements."}</strong>
          {" Choose a package, pitch your idea, and if it fits our readers we will publish it under your name, with your links in place. Payment is made before publishing. Every published guest post is clearly labelled as sponsored content."}
        </p>
        <p>
          <strong>
            {"To pitch, email "}
            <Mail subject={SUBJECT_SPONSORED} />
            {` with the subject "Sponsored Post — TasbihHub".`}
          </strong>
          {" We reply within 7 days if your idea fits. Sending a pitch is no guarantee of publication — payment does not buy publication."}
        </p>
      </header>
      <nav aria-label="Table of contents" className="space-y-3">
        <p className="font-display text-3xl text-[var(--ink)]">Table of contents</p>
        <ol className="list-decimal space-y-2 pl-5">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={linkClass}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="who-reads-tasbihhub" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Who Reads TasbihHub"}</h2>
        <p>
          {"TasbihHub started as a free online Tasbih counter — SubhanAllah, Alhamdulillah, Allahu Akbar, Istighfar, Salawat — with no account needed. It has grown into a guide to dhikr and daily duas: the "}
          <TextLink href="/duas">{"duas hub"}</TextLink>
          {" and the "}
          <TextLink href="/adhkar">{"adhkar hub"}</TextLink>
          {", with full guides to the duas Muslims actually search for — Dua Qunoot, Istikhara, Sayyidul Istighfar, Dua for Anxiety, Dua for Sleeping, Dua for Rizq, and more."}
        </p>
        <p>{"Our readers are Muslims in the USA, Canada, the UK and other English-speaking countries, and Muslims in Pakistan and around the world who read in English. They are not scholars — they are ordinary Muslims trying to pray better, remember Allah more, and live their faith at work, at school, and at home. Write for them: plain English, short sentences, no jargon, and every claim backed by a source they can check."}</p>
      </section>

      <section id="three-ways-to-publish" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Three Ways to Publish"}</h2>
        <h3 className="font-display text-2xl">{"1. Sponsored Guest Post"}</h3>
        <p>{`A full original article, written for TasbihHub, published under your name, clearly labelled "Sponsored". You write it (or we can discuss it), we edit it, we publish it.`}</p>
        <h3 className="font-display text-2xl">{"2. Link Insertion (Niche Edit)"}</h3>
        <p>
          {"A link added to an "}
          <strong>{"existing published TasbihHub article"}</strong>
          {" — a niche edit. You tell us the article and the link, we check the fit, and if it reads naturally we add it. See the Link Insertions section below for the rules."}
        </p>
        <h3 className="font-display text-2xl">{"3. Partnerships for Agencies & Brands"}</h3>
        <p>{"Ongoing sponsored placements — regular guest posts, link insertions across our existing articles, and coordinated content campaigns, all under one agreement with a single point of contact. Tell us your monthly volume and target topics, and we will put together a partnership package to match."}</p>
      </section>

      <section id="sponsored-post-packages" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Sponsored Post Packages"}</h2>
        <p>{"Every package includes editorial review and a sponsored label on the published post. Payment is required before publishing."}</p>
        <div className="overflow-x-auto" tabIndex={0} aria-label="Sponsored post packages">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className={th}>{"Package"}</th>
                <th scope="col" className={th}>{"Price"}</th>
                <th scope="col" className={th}>{"What you get"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}><strong>{"Standard"}</strong></td>
                <td className={td}><strong>{"$25"}</strong></td>
                <td className={td}>{"One sponsored guest post — a 1,000+ word original article. One link, in the article or in your author bio. Editorial review included. Published within 7 days of approval and payment."}</td>
              </tr>
              <tr>
                <td className={td}><strong>{"Premium"}</strong></td>
                <td className={td}><strong>{"$50"}</strong></td>
                <td className={td}>{"Everything in Standard. Up to 2 links. Featured placement on the duas/adhkar hub listing. Priority review — published within 3 days."}</td>
              </tr>
              <tr>
                <td className={td}><strong>{"Partner"}</strong></td>
                <td className={td}><strong>{"$100"}</strong></td>
                <td className={td}>{"Everything in Premium. Up to 3 links. Featured on the hub listing, plus a homepage placement. Fastest priority — published within 48 hours. Shared on TasbihHub's social channels."}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Link insertion: $15 per link"}</strong>{", added to an existing published article (see below)."}</li>
          <li><strong>{"Extra link: $10"}</strong>{" for each additional link in your sponsored post."}</li>
        </ul>
        <p>
          <strong>{"Our link policy, stated plainly."}</strong>
          {" We link where it helps the reader, never to pass ranking value. Paid links are "}
          <Code>{`rel="sponsored"`}</Code>
          {`, and every paid post is labelled "Sponsored" and disclosed in the post itself. We never sell a dofollow link — not for any price. That is Google's rule, and it is ours too: Google's spam policies treat selling links that pass ranking credit as link spam, and the penalty lands on the publisher — on us. So if you are writing to us only to buy a dofollow link, do not pitch. If you want to reach our readers with a clearly labelled sponsored article or a natural link insertion, you are welcome.`}
        </p>
      </section>

      <section id="what-we-are-looking-for" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"What We Are Looking For"}</h2>
        <p>{"We publish original English articles about dhikr, daily adhkar, prayer, Ramadan, and Muslim life in the West. Good pitches answer a question our readers are actually asking, with something new — a fresh angle, a tested method, a personal experience, or deeper detail than what already ranks."}</p>
        <p><strong>{"Topics we want most right now:"}</strong></p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Ramadan 2027 in the USA, UK and Canada"}</strong>{" — fasting, Taraweeh, and working while fasting. Dates are expected, not final: first fast expected Monday 8 February 2027 (Tuesday 9 February possible), Eid al-Fitr expected Wednesday 10 March 2027."}</li>
          <li><strong>{"Dhikr After Salah"}</strong>{" — a complete post-prayer adhkar guide."}</li>
          <li><strong>{"Dhikr for Anxiety and Better Sleep"}</strong>{" — a nightly routine that actually works."}</li>
          <li><strong>{"How to Keep a Daily Dhikr Habit at Work or School in the West"}</strong>{" — practical, not preachy."}</li>
          <li><strong>{"Teaching Kids Dhikr"}</strong>{" — a family Tasbih routine using the counter."}</li>
          <li><strong>{"Du'as for everyday moments"}</strong>{" — eating, travel, entering home and mosque, protection, success, health, parents, marriage."}</li>
          <li><strong>{"Muslim life in the West"}</strong>{" — raising children, finding community, keeping faith at work, Ramadan away from home."}</li>
        </ul>
        <p>
          <strong>{"What a good pitch looks like:"}</strong>
          {" a working title, three sentences on the angle, and one post of ours you would build on — and what you would add. That last part matters most. It proves you have read the site, and it tells us your piece will fit it. Pitches that skip it are usually rejected."}
        </p>
      </section>

      <section id="what-we-do-not-publish" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"What We Do Not Publish"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>{"Gambling, adult content, CBD or cannabis, payday or high-risk loans, crypto speculation, weapons, essay-writing services."}</strong>{" These are never accepted, in any package."}</li>
          <li><strong>{"Press releases or product announcements rewritten as articles."}</strong>{" If it is an ad, say so — it goes in the sponsored track, labelled."}</li>
          <li><strong>{"General overviews that could have been written without any experience."}</strong>{` "What is dhikr?" is already covered. Show us something you have done, tested, or lived.`}</li>
          <li><strong>{"Listicles of tools or apps."}</strong>{" A list with no testing is not a guide."}</li>
          <li><strong>{"Pieces that exist only to place a link."}</strong>{" If the link is the point, the article is not — and we will reject it even if you pay."}</li>
          <li><strong>{"Sectarian content, political campaigning, or fatwas."}</strong>{` TasbihHub is not a fatwa site. If a ruling is needed, the article must say "ask your local scholar" — we do not issue rulings.`}</li>
          <li><strong>{"Anything that promises a guaranteed spiritual result"}</strong>{` — "recite this 41 times and your wish will be granted", "this dua guarantees marriage", "this surah guarantees wealth". The Quran and Sunnah do not promise that, and neither do we.`}</li>
          <li><strong>{"Anything that violates Google's spam policies"}</strong>{" — scaled content abuse, site reputation abuse, or link spam."}</li>
        </ul>
      </section>

      <section id="the-rules" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"The Rules"}</h2>
        <p>{"Every article — guest post or link insertion — must meet all of these before it is published."}</p>
        <p><strong>{"Originality."}</strong>{" 100% original, unpublished, and exclusive to TasbihHub. Every draft is checked with a plagiarism checker. Copied text beyond short cited quotes is returned. Spun, paraphrased, or tool-rewritten articles are rejected."}</p>
        <p><strong>{"Human-written."}</strong>{" Written by the named author, in your own words. AI-generated or AI-rewritten text is not accepted. You may use AI to check your spelling — not to write the article."}</p>
        <p><strong>{"Length."}</strong>{" At least 1,000 words. Shorter pieces are returned without review."}</p>
        <p>
          <strong>{"Sources."}</strong>
          {" Every religious claim must carry its source, with the exact number: the Quran by surah and verse, or the hadith by book and number (for example, Sahih al-Bukhari 6369, Sunan Abi Dawud 1554). Unsourced claims about what the Prophet "}
          <Pbuh />
          {" said are removed. If a narration is weak, say so — do not present it as authentic. See our "}
          <TextLink href="/duas/dua-for-anxiety">{"Dua for Anxiety"}</TextLink>
          {" and "}
          <TextLink href="/duas/dua-for-sleeping">{"Dua for Sleeping"}</TextLink>
          {" pages for the standard we hold ourselves to."}
        </p>
        <p><strong>{"English."}</strong>{" Simple, clear English. Short sentences. No keyword stuffing, no repeating the same phrase to rank for it, no sales language. Our readers are not scholars — write so a 16-year-old in London or Toronto can follow you."}</p>
        <p><strong>{"Links."}</strong>{" Your package sets how many links your post includes — see the pricing above. In-body links only where they are the best available source for the reader — never with keyword-stuffed anchor text. We may add internal links to our own pages during editing."}</p>
        <p><strong>{"Disclosure."}</strong>{" If you have a relationship with any product, person, or organisation you mention, disclose it in the first paragraph. Readers trust articles more when they know who is speaking."}</p>
        <p><strong>{"Editing."}</strong>{" We edit every accepted article for clarity, style, accuracy, and length. We may change the title, the headings, and the links. We will not change the meaning of your religious claims without asking you. Up to two revision rounds; after that, we publish or we decline."}</p>
        <p><strong>{"Author."}</strong>{` A real, named author, with a short bio and a photo. No pen names, no agencies writing under a fake name, no "team" bylines.`}</p>
      </section>

      <section id="how-to-submit" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"How to Submit"}</h2>
        <p>{"Four simple steps, from first pitch to published post. Do not send a finished article cold — pitch the idea first so we can confirm the topic fits and is not already covered."}</p>
        <p>
          <strong>{"Step 1 — Pitch."}</strong>
          {" Email "}
          <Mail subject={SUBJECT_SPONSORED} />
          {" with the subject "}
          <strong>{`"Sponsored Post — TasbihHub"`}</strong>
          {". Tell us the article title, the primary topic, and a short summary — there is no need to send a finished article yet. Include a working title, three sentences on the angle, one post of ours you would build on and what you would add, and two or three samples of your published writing (links, not attachments)."}
        </p>
        <p>
          <strong>{"Step 2 — Review."}</strong>
          {" Our editor reviews every pitch for topic fit, originality, and reader value, and replies with an approval, constructive feedback, or a polite no — within "}
          <strong>{"7 days"}</strong>
          {" if your idea fits. If you hear nothing in 7 days, the answer is no. We read every pitch; we cannot reply to all of them."}
        </p>
        <p><strong>{"Step 3 — Payment."}</strong>{" Once your pitch is approved, choose your package. We send an invoice, and payment is completed before publishing — there are no free placements."}</p>
        <p><strong>{"Step 4 — Publish."}</strong>{" Send the finished article (as a Google Doc, within 14 days of approval) and we edit it lightly, label it as sponsored, and publish it within your package's timeframe — then share the live link with you."}</p>
      </section>

      <section id="link-insertions-niche-edits" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Link Insertions (Niche Edits)"}</h2>
        <p>
          {"A link insertion — also called a niche edit — is a link added to an "}
          <strong>{"existing published TasbihHub article"}</strong>
          {", instead of a new guest post. It costs "}
          <strong>{"$15 per link"}</strong>
          {"."}
        </p>
        <p><strong>{"How it works:"}</strong></p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            {"Tell us the article you want the link in, the page you want to link to, and the anchor text you want. Email "}
            <Mail subject={SUBJECT_LINK} />
            {" with the subject "}
            <strong>{`"Link Insertion — TasbihHub"`}</strong>
            {"."}
          </li>
          <li>{"We check the fit. The link must belong in that article — the same topic, the same reader, a sentence where the link genuinely helps. If it does not fit naturally, we decline it. A forced link is never added, even if you pay."}</li>
          <li>
            {"We add the link with "}
            <Code>{`rel="sponsored"`}</Code>
            {", and the article is marked to show it contains a sponsored link. Payment is made before the link goes live."}
          </li>
          <li>{"The link stays live for at least 12 months."}</li>
        </ol>
        <p><strong>{"Rules for link insertions:"}</strong></p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{"The linked page must be in the same niche — Islamic content, dhikr, duas, prayer, Ramadan, or Muslim life. We do not insert links to gambling, adult, CBD, payday-loan, crypto, weapons, or essay-writing pages, in any article."}</li>
          <li>{"One link per insertion. No keyword-stuffed anchor text — the anchor must read like a normal sentence."}</li>
          <li>{"We do not insert links into the homepage, the Tasbih counter, or the About page."}</li>
          <li>{"We may decline a link insertion even after payment is offered. If we decline before you pay, nothing is owed. If you already paid and we cannot place the link, we refund the fee."}</li>
        </ul>
      </section>

      <section id="partnerships-for-agencies-and-brands" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Partnerships for Agencies & Brands"}</h2>
        <p>{"Agencies, SaaS brands, and marketing teams can partner with TasbihHub for ongoing sponsored placements — regular guest posts, link insertions across our existing articles, and coordinated content campaigns, all under one agreement with a single point of contact."}</p>
        <p>
          {"Tell us your monthly volume and target topics, and we will put together a partnership package to match. Email "}
          <Mail subject={SUBJECT_PARTNERSHIP} />
          {" with the subject "}
          <strong>{`"Partnership — TasbihHub"`}</strong>
          {"."}
        </p>
      </section>

      <section id="what-happens-after-publication" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"What Happens After Publication"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>{"We promote it."}</strong>
            {" Sponsored articles are linked from the relevant hub page ("}
            <TextLink href="/duas">{"duas"}</TextLink>
            {" or "}
            <TextLink href="/adhkar">{"adhkar"}</TextLink>
            {") and shared with our readers. Partner-package articles are also shared on our social channels."}
          </li>
          <li><strong>{"We may update it."}</strong>{" If a source is corrected or a fact changes, we update the article and note the change. You will be told."}</li>
          <li><strong>{"We may remove it."}</strong>{" If an article is found to break these rules after publication — plagiarism, a false religious claim, a hidden commercial link — we remove it without notice and refund the fee. The rules do not end at publication."}</li>
          <li><strong>{"You keep the credit."}</strong>{" Your name, bio, and photo stay on the article. You may link to the published article from your own site and social media."}</li>
        </ul>
      </section>

      <section id="frequently-asked-questions" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-3xl">{"Frequently Asked Questions"}</h2>
        {faqs.map((item) => (
          <div key={item.question} className="space-y-4">
            <h3 className="font-display text-2xl">{item.question}</h3>
            <p>
              <WithEmail text={item.answer} subject={item.subject ?? SUBJECT_SPONSORED} />
            </p>
          </div>
        ))}
      </section>

      <hr className="border-[var(--line)]" />

      <section className="space-y-4">
        <p>
          <strong>{"Ready to pitch?"}</strong>
          {" Email "}
          <Mail subject={SUBJECT_SPONSORED} />
          {" — subject "}
          <strong>{`"Sponsored Post — TasbihHub"`}</strong>
          {" for a guest post, "}
          <strong>{`"Link Insertion — TasbihHub"`}</strong>
          {" for a niche edit, or "}
          <strong>{`"Partnership — TasbihHub"`}</strong>
          {" for ongoing placements. Include a working title, three sentences on the angle, one post of ours you would build on and what you would add, and two or three samples of your writing."}
        </p>
        <p>
          {"And if you just want to use the counter, it is free, with no account needed — "}
          <TextLink href="/">{"open the Tasbih counter"}</TextLink>
          {"."}
        </p>
      </section>

      <PrintPdfButton />
    </PageShell>
  );
}
