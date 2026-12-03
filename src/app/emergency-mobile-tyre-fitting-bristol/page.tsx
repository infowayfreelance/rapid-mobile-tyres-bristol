import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepList from "@/components/StepList";
import FeatureGrid from "@/components/FeatureGrid";
import Faq from "@/components/Faq";
import { BUSINESS_ID } from "@/lib/businessSchema";
import { siteConfig } from "@/lib/data";

const PAGE_URL = "https://rapid-tyres.com/emergency-mobile-tyre-fitting-bristol";
const TITLE = "24 Hour Emergency Tyre Fitting Bristol | Rapid Mobile Tyres";
const DESCRIPTION =
  "24/7 emergency tyre fitting in Bristol for flat, blown or damaged tyres at the roadside, at home or at work. Usual arrival 45–60 min. Call 07494 247246.";
const SOCIAL_IMAGE = "/rapid-mobile-tyres-open-graph.webp";
const HIGHWAY_CODE_URL = "https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287";
const HIGHWAY_CODE_LABEL = "The Highway Code, rules 275 to 287";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [{ url: SOCIAL_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

function HighwayCodeLink() {
  return (
    <a
      href={HIGHWAY_CODE_URL}
      target="_blank"
      rel="noopener"
      className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500"
    >
      {HIGHWAY_CODE_LABEL}
    </a>
  );
}

const stats = [
  { value: "24/7", label: "Emergency callouts" },
  { value: "45–60 min", label: "Average arrival time" },
  { value: "All vehicles", label: "Cars, SUVs & vans" },
  { value: "5★", label: "Rated by customers" },
];

const emergencySituations = [
  {
    title: "Roadside Flat Tyre",
    description:
      "Stuck in a lay-by, a car park or a side street with a completely flat tyre? We carry stock across a wide range of sizes and fit on the spot, so you're back on the road fast.",
  },
  {
    title: "Blowout on a Fast Road",
    description:
      "A blowout at speed is dangerous. Get to a safe place if you can, switch on your hazard lights and leave by the side away from traffic only if it is safe to do so. On a motorway, call a breakdown recovery service, or stay belted in with your hazards on and call 999 if you can't get out safely. Call us for fitting once the car is off the motorway and somewhere safe and permitted.",
  },
  {
    title: "Pothole Damage",
    description:
      "A sharp pothole impact can burst a tyre instantly or cause hidden sidewall damage. We check the tyre and replace it on site if it is damaged.",
  },
  {
    title: "Slow Puncture at Home",
    description:
      "Noticed your tyre losing pressure overnight? Don't risk driving on an underinflated tyre. We'll come to your home or workplace and fit a replacement without disrupting your day.",
  },
  {
    title: "Late-Night Tyre Failure",
    description:
      "Tyre emergencies don't keep office hours. Whether it's midnight or 4 am, our 24/7 team will respond to your call and get you moving again safely.",
  },
  {
    title: "No Usable Spare",
    description:
      "Many cars now come with a space-saver or an inflation kit instead of a full-size spare. Read us the tyre size and we'll check we have a replacement before a technician sets off.",
  },
];

const steps = [
  {
    title: "Call Us",
    description:
      "Ring us any time of day or night. Tell us your location and a brief description of the problem — we'll confirm your tyre size and dispatch the nearest available technician.",
  },
  {
    title: "We Come to You",
    description:
      "Our fully stocked mobile unit heads straight to your location. We carry a wide range of tyre sizes so there's no waiting around while parts are sourced.",
  },
  {
    title: "Tyre Fitted on the Spot",
    description:
      "Our technician fits your new tyre at your driveway or another location where it is safe and permitted to work. We torque the wheel to the manufacturer's specification before we leave.",
  },
];

const whyChoose = [
  {
    title: "Around-the-Clock Cover",
    description:
      "We operate 24 hours a day, 7 days a week — including bank holidays. Emergency tyre failures don't wait, and neither do we.",
  },
  {
    title: "Tyres in Stock",
    description:
      "Our vans carry a broad range of tyre sizes for cars, SUVs, and light commercial vehicles, including premium brands and quality budget options.",
  },
  {
    title: "Qualified Technicians",
    description:
      "Every job is handled by an experienced tyre technician using professional-grade equipment — no shortcuts, no guesswork.",
  },
  {
    title: "Price Confirmed First",
    description:
      "We confirm the price for your tyre size on the phone before a technician sets off.",
  },
];

const vehicleTypes = [
  {
    title: "Cars & Hatchbacks",
    description: "Standard passenger car tyres across all common sizes, fitted wherever you are.",
  },
  {
    title: "SUVs & 4×4s",
    description: "High-load SUV and 4×4 tyres, including larger rim sizes.",
  },
  {
    title: "Vans & Light Commercial",
    description: "Heavy-duty van tyres built for load-carrying — ideal for tradespeople and couriers.",
  },
  {
    title: "Not Sure of the Size?",
    description: "Read us the numbers on the tyre sidewall, such as 205/55 R16, and we'll check we have a match on the van before setting off.",
  },
];

const motorwayBeforeSource =
  "Get yourself safe first. If you can, leave the motorway at the next exit or pull into a service area. Otherwise, pull as far left as you safely can into an emergency area or onto the hard shoulder and turn on your hazard lights. If you can get out safely, leave by the side away from traffic and wait well clear of the car, behind a barrier where there is one. The Highway Code says not to attempt repairs on a motorway (";
const motorwayAfterSource =
  "). If you can't get out safely, stay belted in with your hazard lights on and call 999 immediately for the police. Otherwise, call a breakdown recovery service if you're still on the motorway. Once the car is off the motorway and somewhere safe and permitted, call us on 07494 247246 to fit the tyre.";

const faqs = [
  {
    question: "How quickly can you reach me for an emergency tyre fitting?",
    answer:
      "We aim to reach you within 45–60 minutes anywhere in the South West and surrounding areas. Exact timing depends on traffic and your location. Call us on 07494 247246 for a real-time ETA.",
  },
  {
    question: "Is your emergency tyre fitting service genuinely available 24 hours a day?",
    answer:
      "Yes — we operate around the clock, every day of the year including bank holidays and weekends. We confirm the full price before any work starts.",
  },
  {
    question: "Can you come to a motorway or dual carriageway?",
    answer: motorwayBeforeSource + HIGHWAY_CODE_LABEL + motorwayAfterSource,
    answerContent: (
      <>
        {motorwayBeforeSource}<HighwayCodeLink />{motorwayAfterSource}
      </>
    ),
  },
  {
    question: "How do I know which tyre size I need?",
    answer:
      "Your tyre size is printed on the sidewall of your current tyre in a format such as 205/55 R16. You can also check your vehicle handbook or the sticker inside the driver-side door. Just read us the numbers when you call and we'll confirm we have the right tyre on the van.",
  },
  {
    question: "Do you carry tyres in stock or do I have to wait for parts?",
    answer:
      "Our vans carry a wide range of tyre sizes for the most common cars, SUVs, and light commercial vehicles. In most emergency callouts we can fit on the spot without needing to source parts separately.",
  },
  {
    question: "What does emergency mobile tyre fitting cost?",
    answer:
      "The cost depends on your tyre size and vehicle type, and we confirm it before a technician sets off. Call us on 07494 247246 with the size from the tyre sidewall for a quote.",
  },
  {
    question: "I don't have a usable spare. Can you still help?",
    answer:
      "Yes. Many cars come with a space-saver or an inflation kit instead of a full-size spare. Read us the size from the tyre sidewall and we'll check we have a replacement before a technician sets off, so the new tyre is fitted where the car is.",
  },
  {
    question: "Should I drive to a garage on a flat tyre?",
    answer:
      "No. Driving on a flat tyre can damage the wheel and make the car harder to control. Stop as soon as you can do so safely, put your hazard lights on if your vehicle is causing an obstruction and call 07494 247246 with your location.",
  },
  {
    question: "What should I do while I wait for the technician?",
    answer:
      "If you can get out safely, wait well away from the car and traffic. If the vehicle is causing an obstruction, put its hazard lights on. Keep your phone switched on so the technician can call you to find the car, and tell us if anything about your location changes.",
  },
  {
    question: "Which parts of Bristol do you cover for emergency tyre callouts?",
    answer:
      "We attend emergency callouts across Bristol, including the city centre, Clifton, Redland, Bishopston, Southville, Bedminster, Knowle, Brislington, Fishponds, Filton, Shirehampton and Avonmouth. If you are outside these areas, call with your postcode and we'll tell you whether we can reach you.",
  },
  {
    question: "Can you come out late at night?",
    answer:
      "Yes. Emergency callouts are taken 24 hours a day, including nights, weekends and bank holidays. At night, a postcode or a shared map pin and a nearby landmark help the technician find you quickly.",
  },
];

const bristolAreas = [
  "City Centre", "Clifton", "Redland", "Bishopston", "Southville",
  "Bedminster", "Knowle", "Brislington", "Fishponds", "Filton",
  "Shirehampton", "Avonmouth",
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": PAGE_URL + "#service",
  name: "24 Hour Emergency Mobile Tyre Fitting in Bristol",
  serviceType: "Emergency mobile tyre fitting",
  url: PAGE_URL,
  description:
    "24/7 emergency mobile tyre fitting for cars, SUVs and vans in Bristol. Flat, blown and damaged tyres are replaced at the roadside, at home or at work where it is safe and permitted.",
  provider: { "@id": BUSINESS_ID },
  areaServed: ["Bristol", ...bristolAreas.slice(1)].map((name) => ({
    "@type": "Place",
    name,
  })),
  availableChannel: {
    "@type": "ServiceChannel",
    servicePhone: {
      "@type": "ContactPoint",
      telephone: "+447494247246",
      contactType: "emergency tyre callout",
      availableLanguage: "en-GB",
    },
  },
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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://rapid-tyres.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://rapid-tyres.com/services" },
    { "@type": "ListItem", position: 3, name: "Emergency Tyre Fitting", item: PAGE_URL },
  ],
};

export default function EmergencyMobileTyreFittingBristolPage() {
  return (
    <>
      {[serviceSchema, faqSchema, breadcrumbSchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <Header />
      <main className="flex-1">
        {/* Split hero */}
        <section className="relative overflow-hidden bg-zinc-950 text-zinc-50">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-red-600/20 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:items-center lg:py-28">
            <div>
              <p className="mb-4 inline-flex items-center rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.15em] text-orange-500">
                24/7 Emergency Tyre Fitting
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                Emergency Mobile Tyre Fitting in Bristol
              </h1>

              <p className="mt-3 text-lg font-medium text-zinc-200">
                Flat tyre on the road? We arrive in 45–60 minutes, day or night.
              </p>

              <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                A tyre emergency can strike at any time — a blowout on the motorway, a pothole burst
                at midnight, or a slow puncture discovered first thing in the morning.{" "}
                <Link href="/mobile-tyre-fitting" className="text-orange-400 underline underline-offset-2 hover:text-orange-300">
                  Our mobile tyre fitting service
                </Link>{" "}
                covers both planned and emergency callouts, but this page focuses on exactly that:
                urgent, fast-response tyre replacement at any time where it is safe and permitted to work.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "No towing or garage queues",
                  "Available 24/7, including bank holidays",
                  "Fully-equipped mobile workshop on every van",
                  "Fitted at the roadside, home, or workplace",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange-500"
                      aria-hidden
                    >
                      <path
                        d="M4 10.5l3.5 3.5L16 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="tel:+447494247246"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
                >
                  Emergency Call: 07494 247246
                </a>
                <Link
                  href="/contact"
                  className="flex h-12 items-center justify-center rounded-full border border-zinc-700 px-6 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                >
                  Request a Callback
                </Link>
              </div>

              <p className="mt-6 inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-orange-400">
                Monday–Sunday: 24 Hours
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative overflow-hidden rounded-3xl border border-zinc-800 shadow-2xl">
                <Image
                  src="/emergency-mobile-tyre-fitting-evening-hero.webp"
                  alt="Rapid Mobile Tyres technician attending an evening emergency callout in a car park"
                  width={1672}
                  height={941}
                  className="h-auto w-full"
                  preload
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-4 shadow-xl sm:block">
                <p className="text-2xl font-bold text-orange-500">45-60 min</p>
                <p className="text-xs text-zinc-400">Average arrival time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="border-b border-zinc-200 bg-white py-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:px-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-zinc-950 sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-zinc-500 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <FeatureGrid
          eyebrow="When to call us"
          title="Emergency Tyre Situations We Handle"
          intro="From a roadside blowout to a slow puncture noticed at home — these are the emergency scenarios we deal with every day."
          items={emergencySituations}
          tone="light"
          columns={3}
        />

        <StepList steps={steps} />

        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Flat or Blowout in Bristol: What to Do First
              </h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-zinc-600">
                <li>
                  <strong>Stop as soon as you can do so safely.</strong>{" "}Look for a side street,
                  car park or lay-by, away from junctions, bus stops and bends.
                </li>
                <li>
                  <strong>Use your hazard lights if you are causing an obstruction.</strong>{" "}
                  If you can leave the car safely, get out on the side away from traffic and
                  wait well away from the car{" ("}<HighwayCodeLink />{")."}
                </li>
                <li>
                  <strong>Don&apos;t drive on to a garage on the flat.</strong>{" "}It can damage
                  the wheel and make the car harder to control.
                </li>
                <li>
                  <strong>Call 07494 247246</strong>{" "}with your postcode or a shared map pin,
                  a nearby landmark and the tyre size from the sidewall if you can read it safely.
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                On the M4, M5 or M32? Get Safe Before You Call Us
              </h2>
              <p className="mt-4 text-zinc-600">
                The M4, M5 and M32 serve Bristol, and a tyre that fails at motorway speed needs
                a different plan. If you can, leave at the next exit or pull into a service area.
                If you can&apos;t, pull into an emergency area or onto the hard shoulder if you
                can reach one safely. Put on your hazard lights. If it&apos;s safe to get out,
                use the side away from traffic and wait well clear of the car, behind a barrier
                where there is one.
              </p>
              <p className="mt-4 text-zinc-600">
                The Highway Code says not to attempt repairs on a motorway. If you can&apos;t get
                out safely, stay belted in with your hazard lights on and call 999 immediately
                for the police. If you&apos;re safely out of the car but still on the motorway,
                call a breakdown recovery service. Once the car is off the motorway and somewhere
                safe and permitted, such as at home or at work, call us to fit the replacement there.
              </p>
            </div>
          </div>
        </section>

        {/* Photo showcase */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange-600">
                Real emergency callouts
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Whatever the Emergency, We Attend
              </h2>
              <p className="mt-4 text-zinc-600">
                From a split sidewall to a flat outside your front door, our technicians carry the
                stock and equipment to help where it is safe and permitted to work.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-zinc-200">
                <Image
                  src="/damaged-tyre-sidewall-emergency-inspection.webp"
                  alt="Rapid Mobile Tyres technician inspecting a damaged tyre sidewall"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-zinc-200">
                <Image
                  src="/emergency-flat-car-tyre-roadside.webp"
                  alt="A car with a flat tyre parked at the roadside"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-zinc-200">
                <Image
                  src="/emergency-suv-wheel-replacement-on-site.webp"
                  alt="Rapid Mobile Tyres technician replacing a wheel on a jacked-up SUV on site"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <FeatureGrid
          eyebrow="Why choose us"
          title="Why Choose Rapid Mobile Tyres for an Emergency?"
          items={whyChoose}
          tone="light"
        />

        {/* Vehicle types — dark checklist */}
        <section className="bg-zinc-950 py-20 text-zinc-50 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange-500">
                Vehicle coverage
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                All Vehicle Types, All Tyre Sizes
              </h2>
              <p className="mt-4 text-zinc-400">
                We carry stock for the most common vehicle categories so the right tyre is on the van
                before we even set off.
              </p>
            </div>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {vehicleTypes.map((v) => (
                <li
                  key={v.title}
                  className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition-colors hover:border-orange-500/40"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange-500"
                    aria-hidden
                  >
                    <path
                      d="M4 10.5l3.5 3.5L16 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{v.title}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-400">{v.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bristol coverage */}
        <section className="bg-zinc-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange-600">
                Local coverage
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Emergency Cover Across the South West
              </h2>
              <p className="mt-4 text-zinc-600">
                We respond to emergency tyre callouts throughout Bristol and the surrounding areas —
                including Bath, Newport, Weston-Super-Mare, and Chepstow. See our full{" "}
                <Link
                  href="/areas-we-cover"
                  className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500"
                >
                  areas we cover
                </Link>{" "}
                page for details.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {bristolAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm"
                >
                  <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden>
                    <path
                      d="M10 18s6-5.3 6-10a6 6 0 10-12 0c0 4.7 6 10 6 10z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Emergency Tyre Fitting or a Planned Replacement?
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-zinc-600">
                <li>
                  <strong>Flat, blown or damaged tyre and you can&apos;t drive on:</strong>{" "}
                  stay on this page and call 07494 247246, day or night.
                </li>
                <li>
                  <strong>Worn tyres you want changed at a time that suits you:</strong>{" "}see{" "}
                  <Link href="/tyre-replacement-at-home-bristol" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    tyre replacement at home
                  </Link>{" "}or{" "}
                  <Link href="/mobile-car-tyre-fitting-bristol" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    mobile car tyre fitting
                  </Link>{"."}
                </li>
                <li>
                  <strong>Van or SUV:</strong>{" "}see{" "}
                  <Link href="/mobile-van-tyre-fitting-bristol" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    van tyre fitting
                  </Link>{" "}and{" "}
                  <Link href="/suv-tyre-fitting-bristol" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    SUV tyre fitting
                  </Link>{"."}
                </li>
                <li>
                  <strong>The tyre is fine but the car won&apos;t start or is out of fuel:</strong>{" "}see{" "}
                  <Link href="/jumpstarts" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    jump starts
                  </Link>{" "}and{" "}
                  <Link href="/fuel-delivery" className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-500">
                    fuel delivery
                  </Link>{"."}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div id="faq">
          <Faq items={faqs} renderAllAnswers />
        </div>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-zinc-950 py-24 text-zinc-50 sm:py-28">
          <div className="absolute inset-0">
            <Image
              src="/rapid-mobile-tyres-service-van-bristol.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950/70" />
          </div>

          <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Tyre emergency? We&apos;re on our way.
            </h2>
            <p className="mt-4 text-zinc-300">
              Call now — our nearest technician will aim to reach you within 45–60 minutes, anywhere
              across the South West and surrounding areas.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="tel:+447494247246"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-500 sm:w-auto"
              >
                Call 07494 247246
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex h-12 w-full items-center justify-center rounded-full border border-zinc-700 px-6 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900 sm:w-auto"
              >
                Email Us
              </a>
            </div>
            <p className="mt-8 text-sm text-zinc-500">
              Need a jump start or emergency fuel?{" "}
              <Link href="/jumpstarts" className="text-zinc-400 underline underline-offset-2 hover:text-zinc-200">
                Jump start service
              </Link>{" "}
              ·{" "}
              <Link href="/fuel-delivery" className="text-zinc-400 underline underline-offset-2 hover:text-zinc-200">
                Fuel delivery
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
