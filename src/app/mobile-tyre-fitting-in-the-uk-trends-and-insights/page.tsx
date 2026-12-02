import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import { BUSINESS_ID } from "@/lib/businessSchema";

const PAGE_URL = "https://rapid-tyres.com/mobile-tyre-fitting-in-the-uk-trends-and-insights";
const HEADLINE = "Mobile Tyre Fitting in the UK: Trends and Insights";
const TITLE = "Mobile Tyre Fitting Trends in the UK | Rapid Mobile Tyres";
const DESCRIPTION =
  "How mobile tyre fitting is changing in the UK, what drivers now expect, getting tyres fitted at work, and the checks to make before you book.";
const OG_IMAGE = "https://rapid-tyres.com/rapid-mobile-tyres-open-graph.webp";
const FLEET_GUIDE_PATH =
  "/fleet-management-solutions-keeping-your-business-rolling-with-rapid-mobile-tyres";
const TYRE_NEWS_URL =
  "https://www.tyrenews.co.uk/news/why-scale-data-and-mobility-are-reshaping-tyre-retail";
const AM_ONLINE_URL =
  "https://www.am-online.com/news/mobile-servicing-demand-grows-as-evs-reshape-aftersales";
const HIGHWAY_CODE_URL =
  "https://www.gov.uk/guidance/the-highway-code/annex-6-vehicle-maintenance-safety-and-security";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

function ArticleLink({ href, children }: { href: string; children: string }) {
  const className = "text-orange-500 hover:underline";
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className} target="_blank" rel="noopener">{children}</a>
  );
}

const faqItems = [
  {
    question: "What is mobile tyre fitting?",
    answer: [
      "A tyre technician comes to the vehicle with a fitting van, instead of you driving to a garage. The tyre can be replaced at home, at work or at a suitable roadside spot, as long as there is enough safe space around the vehicle to work.",
    ],
  },
  {
    question: "Can a mobile tyre fitter come to my workplace?",
    answer: [
      "Yes, in many cases. Most work car parks, business parks and yards are suitable if the vehicle is on reasonably level ground with room around the wheel. Check you're allowed to have work done there, and tell us about any barriers, security gates or height limits when you call.",
    ],
  },
  {
    question: "Is mobile tyre fitting more expensive than going to a garage?",
    answer: [
      "It depends on the tyre, the time of day and the job. Our ",
      { label: "mobile tyre fitting cost guide", href: "/how-much-does-mobile-tyre-fitting-cost-in-bristol-2026-honest-price-guide" },
      " explains what affects the price in Bristol. Ask for the full price before the job is booked.",
    ],
  },
  {
    question: "How do I choose a mobile tyre fitter?",
    answer: [
      "Check that they cover your postcode, can get your exact tyre size, tell you the price before booking and give a realistic arrival window. Our guide to ",
      { label: "choosing a mobile tyre fitter in Bristol", href: "/how-to-choose-mobile-tyre-fitter-bristol" },
      " lists the checks in full.",
    ],
  },
  {
    question: "What is the legal minimum tyre tread depth in the UK?",
    answer: [
      "For cars, light vans and light trailers, at least 1.6 mm across the central three-quarters of the tread and around the whole circumference (",
      { label: "The Highway Code, Annex 6", href: HIGHWAY_CODE_URL },
      "). Tyres must also be inflated to the manufacturer's specification and free from certain cuts and defects.",
    ],
  },
  {
    question: "Can every tyre job be done at the roadside?",
    answer: [
      "No. Replacing a tyre can usually be done where the car is parked, but some work, such as wheel alignment, needs workshop equipment (",
      { label: "Tyre News Media", href: TYRE_NEWS_URL },
      "). If a job can't be done safely where you are, we'll tell you when you call.",
    ],
  },
  {
    question: "Does Rapid Mobile Tyres cover the whole UK?",
    answer: [
      "No. Rapid Mobile Tyres covers Bristol and the surrounding areas. See ",
      { label: "areas we cover", href: "/areas-we-cover" },
      " or call 07494 247246 with your postcode to check.",
    ],
  },
  {
    question: "Can you fit tyres on vans and business vehicles?",
    answer: [
      "Yes, for suitable vans and light commercial vehicles. See ",
      { label: "van tyre fitting in Bristol", href: "/mobile-van-tyre-fitting-bristol" },
      ", and for several vehicles read our guide to ",
      { label: "fleet tyre management", href: FLEET_GUIDE_PATH },
      ".",
    ],
  },
];

const faqs = faqItems.map(({ question, answer }) => ({
  question,
  answer: answer.map((part) => typeof part === "string" ? part : part.label).join(""),
  answerContent: answer.map((part) =>
    typeof part === "string" ? part : (
      <ArticleLink key={part.href} href={part.href}>{part.label}</ArticleLink>
    )
  ),
}));

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": PAGE_URL + "#article",
  mainEntityOfPage: PAGE_URL,
  headline: HEADLINE,
  description: DESCRIPTION,
  inLanguage: "en-GB",
  datePublished: "2026-10-04",
  dateModified: "2026-12-02",
  author: {
    "@type": "Organization",
    name: "Rapid Mobile Tyres",
    url: "https://rapid-tyres.com",
  },
  publisher: { "@id": BUSINESS_ID },
  image: OG_IMAGE,
  citation: [TYRE_NEWS_URL, AM_ONLINE_URL, HIGHWAY_CODE_URL],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://rapid-tyres.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://rapid-tyres.com/blog" },
    { "@type": "ListItem", position: 3, name: HEADLINE, item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": PAGE_URL + "#faq",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const sections = [
  {
    title: "What Is Mobile Tyre Fitting?",
    icon: (
      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 3a1 1 0 011 1v3.586l2.293 2.293a1 1 0 01-1.414 1.414l-2.586-2.586A1 1 0 019 10V6a1 1 0 011-1z" />
    ),
    body: (
      <>
        <p>
          Mobile tyre fitting means the technician comes to the vehicle, rather than the vehicle
          travelling to a garage. A fully equipped van arrives at a home, workplace or roadside
          location and carries out the tyre replacement or balancing on site.
        </p>
        <p>
          The appeal is simple: no towing a damaged vehicle, no waiting room, and no need to
          rearrange a day around a garage appointment. The job happens wherever the car already is.
        </p>
      </>
    ),
  },
  {
    title: "Key Trends Driving Growth",
    icon: (
      <path
        fillRule="evenodd"
        d="M3 17a1 1 0 001 1h12a1 1 0 100-2H5.414l3.293-3.293a1 1 0 011.414 0l2 2a1 1 0 001.414 0l4-4a1 1 0 10-1.414-1.414L13 12.414l-1.293-1.293a1 1 0 00-1.414 0L6 15.414V17z"
        clipRule="evenodd"
      />
    ),
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Convenience-first expectations.</strong> Drivers are increasingly used to
          on-demand services and expect the same flexibility for vehicle maintenance.
        </li>
        <li>
          <strong>Home and hybrid working.</strong> If you work from home some days, a tyre can
          be fitted on the driveway rather than you taking time off to visit a garage.
        </li>
        <li>
          <strong>Avoiding towing and recovery.</strong> A mobile callout can resolve a flat or
          damaged tyre without the cost and delay of arranging recovery to a garage.
        </li>
        <li>
          <strong>Easier online booking.</strong> Many providers now offer straightforward phone
          or online booking, making mobile fitting as simple to arrange as a traditional visit.
        </li>
        <li>
          <strong>Fleet and business adoption.</strong> Businesses with vans or company cars use
          mobile fitting to keep vehicles working rather than off the road at a depot. See our
          guide to <ArticleLink href={FLEET_GUIDE_PATH}>fleet tyre management</ArticleLink>{"."}
        </li>
      </ul>
    ),
  },
  {
    title: "What the 2026 Industry Reporting Says",
    icon: (
      <path d="M3 3h2v12h12v2H3V3zm4 7h2v3H7v-3zm4-3h2v6h-2V7zm4-3h2v9h-2V4z" />
    ),
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Mobile fitting is growing alongside garages, not replacing them.</strong>{" "}
          A June
          2026 Tyre News Media analysis expects mobile and on-site fitting to take a larger share
          of tyre retail, especially where convenience and downtime matter most, while some jobs
          still need a workshop&apos;s ramps and alignment equipment
          {" ("}<ArticleLink href={TYRE_NEWS_URL}>Tyre News Media</ArticleLink>{")."}
        </li>
        <li>
          <strong>Drivers now expect digital booking and clear prices.</strong> The same analysis
          says motorists increasingly want to see clear prices, book a slot and get updates, much
          as they do with other online services
          {" ("}<ArticleLink href={TYRE_NEWS_URL}>Tyre News Media</ArticleLink>{")."}
        </li>
        <li>
          <strong>Mobile servicing is rising too.</strong> Fleet Assist data reported by AM-online
          in July 2026 shows mobile units now complete 21.3% of electric car service, maintenance
          and repair jobs, up from 0.3% in 2022, and 7.6% of jobs on internal-combustion (petrol and
          diesel) cars, up from 0.2% {"("}<ArticleLink href={AM_ONLINE_URL}>AM-online</ArticleLink>{"). "}
          These figures cover servicing generally, not tyres alone, but they point the same way:
          more work is being done where the car is parked.
        </li>
      </ul>
    ),
  },
  {
    title: "What Customers Expect Today",
    icon: (
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
        clipRule="evenodd"
      />
    ),
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>24/7 availability for emergencies, not just daytime bookings</li>
        <li>Clear, upfront pricing before a technician is dispatched</li>
        <li>A realistic arrival time window, with updates if plans change</li>
        <li>A reasonable range of tyre brands and sizes carried on the van</li>
        <li>A simple way to book — by phone or online — without a complicated process</li>
      </ul>
    ),
  },
  {
    title: "Technology Behind the Shift",
    icon: (
      <path
        fillRule="evenodd"
        d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm2 13a1 1 0 100 2h4a1 1 0 100-2H8z"
        clipRule="evenodd"
      />
    ),
    body: (
      <p>
        Mobile tyre fitting depends on more than a van and a technician. Route planning helps
        dispatch the nearest available technician, stock tracking helps ensure the right tyre
        size is loaded before setting off, and digital payment and invoicing make the whole
        process easier to manage for both the customer and the provider.
      </p>
    ),
  },
  {
    title: "Regional Patterns Across the UK",
    icon: (
      <path
        fillRule="evenodd"
        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
        clipRule="evenodd"
      />
    ),
    body: (
      <p>
        Mobile fitting is especially handy in busy urban and commuter areas such as{" "}
        <Link href="/mobile-tyre-fitting" className="text-orange-500 hover:underline">
          Bristol
        </Link>{", "}where traffic, parking and commuting distances can make a garage visit
        harder to fit into the day. Coverage in rural areas can depend more heavily on
        technician availability and travel distance, which is why confirming coverage for a
        specific postcode is always worthwhile.
      </p>
    ),
  },
  {
    title: "Who Benefits Most",
    icon: (
      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
    ),
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Daily commuters who cannot afford to lose a working day to a garage visit</li>
        <li>Families, where coordinating a garage trip around school runs and childcare is difficult</li>
        <li>Fleet and business vehicles, where downtime has a direct cost</li>
        <li>Drivers without a usable spare tyre, who need a prompt on-site solution</li>
      </ul>
    ),
  },
  {
    title: "Tyres Fitted at Work: What Makes It Possible",
    icon: (
      <path fillRule="evenodd" d="M6 4a2 2 0 012-2h4a2 2 0 012 2v1h2a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2h2V4zm2 1h4V4H8v1z" clipRule="evenodd" />
    ),
    body: (
      <>
        <p>
          Having a tyre replaced in the work car park is one of the most practical uses of
          mobile fitting. It goes smoothly when:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>You&apos;re allowed to have work done there.</strong>{" "}
            Check with the site or
            car park operator if you&apos;re not sure.
          </li>
          <li>
            <strong>There&apos;s room around the wheel.</strong> The car should be on reasonably
            level ground, not boxed in, with space for the technician to work safely.
          </li>
          <li>
            <strong>Access is clear.</strong>{" "}
            Tell us about barriers, security gates, allocated
            bays or height-restricted car parks when you book, and let reception or security
            know we&apos;re coming.
          </li>
          <li>
            <strong>You have the details ready.</strong> Your registration, tyre size and the
            exact address and entrance.
          </li>
        </ul>
        <p>
          Call <a href="tel:+447494247246" className="text-orange-500 hover:underline">07494 247246</a>
          {" "}to check whether we can reach your workplace in Bristol or the surrounding areas.
        </p>
      </>
    ),
  },
  {
    title: "Challenges the Industry Faces",
    icon: (
      <path
        fillRule="evenodd"
        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    ),
    body: (
      <p>
        Mobile fitting has limits. Technicians still work around weather conditions, demand can
        spike sharply during cold snaps or after sudden road hazards, and no single van can carry
        every tyre size for every vehicle. Providing accurate tyre and vehicle details when
        booking makes it far more likely the correct tyre is available on arrival. Our guide to{" "}
        <ArticleLink href="/how-to-read-your-tyre-sidewall-markings">reading your tyre sidewall</ArticleLink>
        {" "}shows where to find the size.
      </p>
    ),
  },
  {
    title: "Where the Industry Is Heading",
    icon: (
      <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
    ),
    body: (
      <p>
        Expect continued growth in online booking, clearer pricing, and closer integration between
        booking, dispatch and payment as the service becomes a mainstream expectation rather than
        a niche alternative.
      </p>
    ),
  },
  {
    title: "Before You Book: The Checks That Matter Most",
    icon: (
      <path d="M7 2h6l1 2h3v14H3V4h3l1-2zm0 6v2h7V8H7zm0 4v2h7v-2H7z" />
    ),
    body: (
      <>
        <p>Trends aside, a few things decide whether a mobile tyre visit goes well:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Is the tyre still legal?</strong> Cars and light vans need at least 1.6 mm of
            tread across the central three-quarters of the tyre and around its whole circumference
            {" ("}<ArticleLink href={HIGHWAY_CODE_URL}>The Highway Code, Annex 6</ArticleLink>{")."}
          </li>
          <li>
            <strong>Do you know the size?</strong> It&apos;s on the sidewall; our{" "}
            <ArticleLink href="/how-to-read-your-tyre-sidewall-markings">sidewall guide</ArticleLink>
            {" "}shows where.
          </li>
          <li>
            <strong>What will it cost?</strong> Ask for the full price before booking; our{" "}
            <ArticleLink href="/how-much-does-mobile-tyre-fitting-cost-in-bristol-2026-honest-price-guide">
              cost guide
            </ArticleLink>{" "}
            explains what affects it.
          </li>
          <li>
            <strong>Is the fitter right for you?</strong> Coverage, stock and a realistic arrival
            window matter more than slogans. See{" "}
            <ArticleLink href="/how-to-choose-mobile-tyre-fitter-bristol">
              how to choose a mobile tyre fitter in Bristol
            </ArticleLink>{"."}
          </li>
        </ul>
      </>
    ),
  },
];

export default function MobileTyreFittingUkTrendsPage() {
  return (
    <>
      {[blogPostingSchema, breadcrumbSchema, faqSchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <Header />
      <main className="flex-1">
        <PageHero
          title={HEADLINE}
          breadcrumb="Home / Blog / Mobile Tyre Fitting in the UK: Trends and Insights"
          subtitle="How mobile tyre fitting is growing across the UK, what's driving the shift, and what it means for drivers."
        />

        <section className="bg-zinc-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-6 sm:px-10">
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-zinc-100">
              <Image
                src="/rapid-mobile-tyres-fleet-service-vans-bristol.webp"
                alt="A fleet of Rapid Mobile Tyres service vans in Bristol"
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
                preload
              />
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100">
              <p className="leading-7 text-zinc-600">
                Tyre problems used to mean one thing: driving carefully to a garage, or worse,
                arranging a tow. Today many drivers can have a tyre replaced where the car is
                parked instead. Here&apos;s a look at what is driving that shift, what customers
                now expect, and where the service is headed.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {sections.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                      {section.icon}
                    </svg>
                  </div>
                  <h2 className="mb-3 text-xl font-bold text-zinc-900">{section.title}</h2>
                  <div className="leading-7 text-zinc-600 [&>p+p]:mt-4">{section.body}</div>
                </div>
              ))}
            </div>

            <div id="faq">
              <Faq
                items={faqs}
                renderAllAnswers
                className="mt-8 rounded-2xl bg-white py-8 shadow-sm ring-1 ring-zinc-100"
              />
            </div>

            <div className="mt-8 rounded-2xl bg-zinc-900 p-8 text-center text-zinc-50 ring-1 ring-zinc-800 sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight">
                Need Mobile Tyre Fitting Today?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-zinc-300">
                Rapid Mobile Tyres provides{" "}
                <Link href="/" className="text-orange-400 underline underline-offset-2 hover:text-orange-300">
                  24/7 mobile tyre fitting across Bristol
                </Link>{" "}
                and the South West. Call now or request a callback and we&apos;ll come to you.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="tel:+447494247246"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-500 sm:w-auto"
                >
                  Call 07494 247246
                </a>
                <Link
                  href="/contact"
                  className="flex h-12 w-full items-center justify-center rounded-full border border-zinc-700 px-6 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 sm:w-auto"
                >
                  Request a Callback
                </Link>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/blog" className="text-sm font-semibold text-orange-600 hover:underline">
                ← Back to all articles
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
