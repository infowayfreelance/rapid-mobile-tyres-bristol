import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TyreBrands from "@/components/TyreBrands";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import { BUSINESS_ID } from "@/lib/businessSchema";
import { siteConfig } from "@/lib/data";

const PAGE_URL = "https://rapid-tyres.com/mobile-tyre-fitting-bishopton";
const TITLE = "Mobile Tyre Fitting Bishopston BS7 | Rapid Mobile Tyres";
const DESCRIPTION =
  "24/7 mobile tyre fitting in Bishopston, Bristol BS7: tyres replaced at home, at work or on the street off Gloucester Road. Call 07494 247246.";
const SOCIAL_IMAGE = "/rapid-mobile-tyres-open-graph.webp";

const BISHOPSTON_SOURCE = {
  href: "https://en.wikipedia.org/wiki/Bishopston,_Bristol",
  label: "Bishopston, Bristol – Wikipedia",
};
const BISHOPTON_SOURCE = {
  href: "https://en.wikipedia.org/wiki/Bishopton,_Renfrewshire",
  label: "Bishopton – Wikipedia",
};
const GLOUCESTER_ROAD_SOURCE = {
  href: "https://en.wikipedia.org/wiki/Gloucester_Road,_Bristol",
  label: "Gloucester Road, Bristol – Wikipedia",
};
const HIGHWAY_CODE_SOURCE = {
  href: "https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287",
  label: "The Highway Code, rules 275 to 287",
};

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

type Source = { href: string; label: string };

function SourceLink({
  href,
  label,
  className = "text-orange-500 hover:underline",
}: Source & { className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {label}
    </a>
  );
}

const stats = [
  { value: "24/7", label: "Available, every day" },
  { value: "45–60 min", label: "Usual arrival time" },
  { value: "Cars, Vans & SUVs", label: "All vehicle types" },
  { value: "5★", label: "Rated by customers" },
];

const vehicleServices = [
  {
    title: "Mobile Car Tyre Fitting",
    href: "/mobile-car-tyre-fitting-bristol",
    description:
      "We provide mobile car tyre fitting in Bishopston for many common makes, models and tyre sizes. Whether you need to replace one damaged tyre or arrange a planned change, providing your tyre size when calling helps us check suitable availability before travelling.",
    image: "/mobile-car-tyre-fitting-bmw-i3-bristol.webp",
  },
  {
    title: "Mobile Van Tyre Fitting",
    href: "/mobile-van-tyre-fitting-bristol",
    description:
      "For tradespeople, delivery drivers and other van users, a tyre problem can affect more than the journey — it can interrupt the entire working day. Our mobile van tyre fitting in Bishopston brings replacement tyre fitting to your location, helping reduce the need to arrange recovery or take the vehicle to a depot.",
    image: "/van-tyre-fitting-road-service-bristol.webp",
  },
  {
    title: "SUV & 4x4 Tyre Fitting",
    href: "/suv-tyre-fitting-bristol",
    description:
      "SUVs and 4x4s can use larger tyre sizes and different load or performance specifications. Our SUV tyre fitting in Bishopston is available for suitable vehicles and tyre sizes. Providing the details printed on the existing tyre helps us identify an appropriate replacement.",
    image: "/suv-tyre-fitting-volkswagen-tiguan-bristol.webp",
  },
];

const steps = [
  {
    title: "Describe the Problem",
    description:
      "Tell us whether you have a puncture, blowout, worn tyre, sidewall damage or another tyre issue.",
  },
  {
    title: "Give Us Your Vehicle and Tyre Details",
    description:
      "Provide the tyre size where possible. Your vehicle make, model or registration can also help when checking the required specification.",
  },
  {
    title: "Confirm Where the Vehicle Is",
    description:
      "Let us know whether you are at home, at work or stopped at the roadside. An accurate postcode or shared location is particularly useful for callouts.",
  },
  {
    title: "We Bring the Fitting Service to You",
    description:
      "After the tyre and location details are confirmed, a technician can attend with the equipment needed to replace the tyre where conditions allow safe working.",
  },
];

const faqs = [
  {
    question: "Do you provide 24 hour mobile tyre fitting in Bishopston?",
    answer:
      "Yes. Our 24 hour mobile tyre fitting in Bishopston is available day and night, subject to technician availability and the required tyre being available.",
  },
  {
    question: "How quickly can a mobile tyre fitter reach Bishopston?",
    answer:
      "Our usual arrival time is around 45–60 minutes, although traffic, your exact location and technician availability can affect the actual arrival time.",
  },
  {
    question: "Can you replace my tyre at home?",
    answer:
      "Yes. Mobile tyre replacement in Bishopston can be carried out at a residential address where there is a safe and suitable working area around the vehicle.",
  },
  {
    question: "Do you provide roadside tyre assistance near Gloucester Road?",
    answer:
      "We can provide roadside tyre assistance in Bishopston and around the local road network where access is safe and permitted. If the vehicle is stopped somewhere hazardous, follow the appropriate roadside safety guidance first.",
  },
  {
    question: "Can I arrange emergency tyre fitting late at night?",
    answer:
      "Yes. Emergency tyre fitting in Bishopston is available 24/7, including evenings, nights and weekends, subject to technician availability.",
  },
  {
    question: "Do you offer mobile car tyre fitting?",
    answer:
      "Yes. We provide mobile car tyre fitting for many common vehicle types and tyre sizes. Giving us the tyre dimensions when calling helps us check the correct replacement.",
  },
  {
    question: "Can you replace tyres on vans?",
    answer:
      "Yes. Our mobile van tyre fitting service covers suitable light commercial vehicles. Because van tyres can require specific load ratings, provide the existing tyre specification when booking.",
  },
  {
    question: "Do you fit tyres to SUVs and 4x4s?",
    answer:
      "Yes. SUV and 4x4 tyre fitting is available for suitable sizes and specifications, subject to stock availability.",
  },
  {
    question: "Can I book tyre replacement even if the tyre is not flat?",
    answer:
      "Yes. Our mobile tyre service in Bishopston can also be used for planned tyre replacement when your tyres are worn or approaching the point where they need changing.",
  },
  {
    question: "What should I tell you when requesting a callout?",
    answer:
      "Your exact location, tyre size and vehicle details are the most useful information. If you are stopped at the roadside, a postcode, road name or shared location can also help.",
  },
  {
    question: "Do you cover areas surrounding Bishopston?",
    answer:
      "Yes, our wider mobile service covers Bristol and surrounding areas. If you are outside the immediate Bishopston area, call with your postcode so availability can be confirmed.",
  },
  {
    question: "Is this page for Bishopston in Bristol or Bishopton in Scotland?",
    answer:
      "This page is for Bishopston, the suburb in north Bristol around Gloucester Road (BS7) ("
        + BISHOPSTON_SOURCE.label
        + "). Bishopton near Erskine in Renfrewshire, Scotland ("
        + BISHOPTON_SOURCE.label
        + ") is outside the area we cover.",
    answerContent: (
      <>
        {"This page is for Bishopston, the suburb in north Bristol around Gloucester Road (BS7) ("}
        <SourceLink {...BISHOPSTON_SOURCE} />
        {"). Bishopton near Erskine in Renfrewshire, Scotland ("}
        <SourceLink {...BISHOPTON_SOURCE} />
        {") is outside the area we cover."}
      </>
    ),
  },
  {
    question: "How do I describe where my car is in Bishopston?",
    answer:
      "Give us the full BS7 postcode and the street name. On Gloucester Road, the name of the nearest shop helps; on a side street, tell us the house number and which side of the road the car is parked on. A shared map pin also works.",
  },
  {
    question: "Can you change a tyre on a car parked on a narrow Bishopston street?",
    answer:
      "Often, yes. The technician needs safe room beside the flat tyre, so tell us if the car is tight against the kerb, a wall or another car. If there isn't room to work safely, we'll explain the options when you call.",
  },
  {
    question: "My tyre went while I was driving on Gloucester Road. What should I do?",
    answer:
      "Stop as soon as you can do so safely, ideally in a quieter side street. Put your hazard lights on if you are causing an obstruction. If everyone can get out safely, use the pavement side and move away from the vehicle and traffic ("
        + HIGHWAY_CODE_SOURCE.label
        + "). Once you are safe, call 07494 247246 with the street name and a nearby landmark.",
    answerContent: (
      <>
        {"Stop as soon as you can do so safely, ideally in a quieter side street. Put your hazard lights on if you are causing an obstruction. If everyone can get out safely, use the pavement side and move away from the vehicle and traffic ("}
        <SourceLink {...HIGHWAY_CODE_SOURCE} />
        {"). Once you are safe, call 07494 247246 with the street name and a nearby landmark."}
      </>
    ),
  },
  {
    question: "Can you tell me the price before a technician comes out?",
    answer:
      "Yes. Read us the size from the tyre sidewall when you call 07494 247246 and we'll check what we have in stock and confirm the price before a technician sets off.",
  },
];

const areasServed = [
  { name: "Horfield", href: null },
  { name: "St Andrew's", href: null },
  { name: "Redland", href: null },
  { name: "Montpelier", href: null },
  { name: "Bristol", href: "/" },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": PAGE_URL + "#service",
  name: "Mobile Tyre Fitting in Bishopston",
  serviceType: "Mobile tyre fitting",
  url: PAGE_URL,
  description:
    "Mobile tyre fitting for cars, vans and SUVs in Bishopston, Bristol (BS7) and nearby Horfield, St Andrew's, Redland and Montpelier. Flat, worn and damaged tyres are replaced at homes, workplaces and suitable street or roadside locations where access is safe.",
  provider: { "@id": BUSINESS_ID },
  areaServed: ["Bishopston", ...areasServed.map(({ name }) => name)].map((name) => ({
    "@type": "Place",
    name,
  })),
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
    {
      "@type": "ListItem",
      position: 2,
      name: "Areas We Serve",
      item: "https://rapid-tyres.com/areas-we-cover",
    },
    { "@type": "ListItem", position: 3, name: "Bishopston", item: PAGE_URL },
  ],
};

const locationPinSvg = (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
    <path
      fillRule="evenodd"
      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Page() {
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
      <main>
        {/* Hero */}
        <section className="relative bg-zinc-900 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/mobile-tyre-fitting-technician-bristol.webp"
              alt="Mobile tyre fitting technician fitting a tyre at a customer's location"
              fill
              className="object-cover opacity-30"
              priority
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-1.5 text-sm font-medium text-orange-300 ring-1 ring-orange-500/30">
                {locationPinSvg}
                Bishopston, Bristol BS7
              </div>
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Mobile Tyre Fitting in{" "}
                <span className="text-orange-400">Bishopston</span>, Bristol
              </h1>
              <p className="mb-8 text-lg text-zinc-300 sm:text-xl">
                A tyre problem can stop your plans immediately, especially when the vehicle is no
                longer safe to drive. Rapid Mobile Tyres provides mobile tyre fitting in Bishopston,
                bringing tyre replacement directly to your home, workplace or suitable roadside
                location — 24/7 for cars, vans and SUVs.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+447494247246"
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-orange-600 transition-colors"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  07494 247246
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 hover:bg-white/20 transition-colors"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="bg-orange-500 text-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.value} className="text-center">
                  <div className="text-2xl font-extrabold">{s.value}</div>
                  <div className="text-sm font-medium text-orange-100">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tyre Fitting Built Around Your Location */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                  Tyre Fitting Built Around Your Location
                </h2>
                <p className="mb-8 text-zinc-600">
                  Traditional tyre fitting means taking the vehicle to the tyre centre. Mobile
                  fitting works the other way around — the tyre service comes to the vehicle. Our
                  mobile tyre fitters in Bishopston can attend suitable residential locations,
                  workplaces and roadside positions, helping you avoid driving unnecessarily on a
                  damaged or completely flat tyre.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">Tyre Replacement at Your Home</h3>
                      <p className="text-zinc-600">
                        Finding a tyre problem while your vehicle is parked at home is inconvenient,
                        but it does mean the vehicle may already be somewhere safe. Where there is
                        enough suitable working space, we can carry out{" "}
                        <Link
                          href="/tyre-replacement-at-home-bristol"
                          className="text-orange-500 hover:underline"
                        >
                          tyre replacement at home
                        </Link>{" "}
                        in Bishopston on your driveway or at another appropriate residential location.
                        Home fitting can also be arranged when tyres are worn and due for replacement.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                        <path
                          fillRule="evenodd"
                          d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                          clipRule="evenodd"
                        />
                        <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">Mobile Tyre Fitting at Work</h3>
                      <p className="text-zinc-600">
                        If your vehicle develops a tyre problem while parked at work, leaving to
                        visit a garage may not be practical. Our mobile service can attend suitable
                        workplace locations and carry out the replacement while the vehicle remains
                        parked, helping reduce disruption to your working day.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">
                        Roadside Assistance for Tyre Problems
                      </h3>
                      <p className="text-zinc-600">
                        A blowout or sudden loss of pressure can leave you unable to continue
                        driving safely. Our roadside tyre assistance in Bishopston can attend
                        suitable locations where there is safe and permitted access. If your vehicle
                        is stopped in a hazardous position, personal safety should come first —
                        follow the appropriate roadside guidance before arranging assistance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/mobile-tyre-fitting-technician-bristol.webp"
                    alt="Mobile tyre fitting technician fitting a tyre at a customer's location"
                    width={600}
                    height={450}
                    className="w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-xl bg-orange-500 px-5 py-3 text-white shadow-lg">
                  <div className="text-xl font-extrabold">45–60 min</div>
                  <div className="text-sm text-orange-100">Usual arrival time</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Mobile Tyre Fitting */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Emergency Mobile Tyre Fitting in Bishopston
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Some tyre problems develop gradually, while others happen with no warning at all.
                Rapid Mobile Tyres provides emergency tyre fitting in Bishopston for unexpected
                punctures, blowouts, sidewall damage and tyres that can no longer be driven on
                safely.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6" aria-hidden>
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-zinc-900">Available 24/7</h3>
                <p className="text-zinc-600">
                  Our mobile service operates 24 hours a day, giving drivers access to tyre
                  assistance outside normal garage opening times as well as during the working day.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6" aria-hidden>
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-zinc-900">We Come to You</h3>
                <p className="text-zinc-600">
                  Our usual arrival time is around 45–60 minutes, depending on traffic, your exact
                  location and technician availability. No need to arrange recovery or drive on a
                  damaged tyre.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6" aria-hidden>
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-5h3l3 4h-1a1 1 0 000 2h1.5a1 1 0 00.8-.4l1.5-2a1 1 0 000-1.2L18 9.4V9a1 1 0 00-1-1h-4V5a1 1 0 00-1-1H3z" />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-zinc-900">Right Tyre on the Van</h3>
                <p className="text-zinc-600">
                  Our technicians carry a range of tyre stock. Providing your tyre size when calling
                  helps ensure we can check the right replacement is available before setting off.
                </p>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/emergency-mobile-tyre-fitting-bristol"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow hover:bg-orange-600 transition-colors"
              >
                Learn about our emergency tyre service
              </Link>
            </div>
          </div>
        </section>

        {/* Vehicle Services */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Mobile Tyre Fitting for Cars, Vans and SUVs
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Vehicle type matters when selecting a replacement tyre. Tyre dimensions, load
                capacity and manufacturer requirements can differ significantly between a small
                passenger car, a working van and a larger SUV.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {vehicleServices.map((v) => (
                <Link
                  key={v.title}
                  href={v.href}
                  className="group rounded-2xl overflow-hidden ring-1 ring-zinc-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={v.image}
                      alt={v.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-bold text-zinc-900 group-hover:text-orange-500 transition-colors">
                      {v.title}
                    </h3>
                    <p className="text-sm text-zinc-600">{v.description}</p>
                  </div>
                </Link>
              ))}
            </div>
            {/* Orange CTA banner */}
            <div className="mt-12 rounded-2xl bg-orange-500 px-8 py-10 text-center text-white">
              <p className="mb-4 text-xl font-bold">
                Not sure which service you need? Call us and we&apos;ll help.
              </p>
              <a
                href="tel:+447494247246"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-orange-600 hover:bg-orange-50 transition-colors"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                07494 247246
              </a>
            </div>
          </div>
        </section>

        {/* How it works / Steps */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                From Your Call to the Completed Tyre Change
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Knowing what information to provide can make arranging a mobile fitting much easier.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-100"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-lg font-extrabold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mb-2 font-bold text-zinc-900">{step.title}</h3>
                  <p className="text-sm text-zinc-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roads section */}
        <section className="relative bg-zinc-900 py-20 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/van-tyre-fitting-road-service-bristol.webp"
              alt="Mobile tyre fitting van on a Bristol road"
              fill
              className="object-cover opacity-20"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="mb-6 text-3xl font-extrabold">
                Mobile Tyre Assistance Around Gloucester Road and the A38
              </h2>
              <p className="mb-4 text-zinc-300">
                Gloucester Road is Bishopston&apos;s main street: a long run of independent shops
                with homes on either side, part of the A38 and in the BS7 postcode district
                {" ("}<SourceLink {...GLOUCESTER_ROAD_SOURCE} className="text-orange-400 hover:underline" />
                {"). "}To the north, the A38 continues through Horfield towards Filton and the M5.
              </p>
              <p className="mb-4 text-zinc-300">
                Busy urban roads can make an unexpected tyre problem particularly disruptive,
                especially during commuter periods. Our mobile tyre service can attend suitable
                locations around the local road network where it is safe and permitted to carry out
                the work.
              </p>
              <p className="text-zinc-300">
                When requesting roadside assistance, providing the road name, nearby landmark,
                postcode or an accurate shared location can help identify where your vehicle is
                stopped.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              Flat Tyre on a Bishopston Side Street
            </h2>
            <p className="mb-4 max-w-2xl text-zinc-600">
              On the terraced side streets near Gloucester Road, cars are often parked in a row.
              A tyre can usually be changed where the car is parked, as long as there is safe
              room beside the flat wheel. When you call, tell us:
            </p>
            <ul className="mb-4 max-w-2xl list-disc space-y-3 pl-5 text-zinc-600">
              <li>
                <strong>which wheel is flat</strong>{" "}and whether the car is tight against the
                kerb, a wall or another car;
              </li>
              <li>
                <strong>the street and house number,</strong>{" "}or the nearest shop if you are
                on Gloucester Road;
              </li>
              <li>
                <strong>anything that limits access,</strong>{" "}such as a narrow pavement, a
                dropped kerb you shouldn&apos;t block or a car parked very close behind.
              </li>
            </ul>
            <p className="max-w-2xl text-zinc-600">
              If there isn&apos;t room to work safely where the car is, we&apos;ll tell you on the
              phone rather than when we arrive.
            </p>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              If a Tyre Goes While You&apos;re Driving Through Bishopston
            </h2>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 text-zinc-600">
              <li>
                <strong>Stop as soon as you can do so safely.</strong>{" "}If a quiet side street
                off Gloucester Road is within safe reach, look for a suitable place to pull over,
                away from bus stops, junctions and loading bays.
              </li>
              <li>
                <strong>Use your hazard lights if you are causing an obstruction.</strong>{" "}
                If everyone can get out safely, use the pavement side and move away from the
                vehicle and traffic{" ("}<SourceLink {...HIGHWAY_CODE_SOURCE} />{")."}
              </li>
              <li>
                <strong>Don&apos;t try to change the wheel next to passing traffic.</strong>{" "}
                Once you are safe, call{" "}<strong>07494 247246</strong>{" "}with the street,
                a nearby landmark and your tyre size. We only work where it is safe and permitted.
              </li>
            </ul>
          </div>
        </section>

        {/* Tyre Options */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                  Finding the Right Replacement Tyre
                </h2>
                <p className="mb-4 text-zinc-600">
                  A replacement tyre needs to match the requirements of the vehicle rather than
                  simply being the same diameter as the wheel. Important details can include tyre
                  width, profile, rim diameter, load index and speed rating.
                </p>
                <p className="mb-4 text-zinc-600">
                  Our mobile tyre replacement in Bishopston can include different tyre options
                  depending on the specification required and current stock availability. If you are
                  unsure what information to provide, the tyre size printed on the sidewall is
                  usually the best place to start.
                </p>
                <a
                  href="tel:+447494247246"
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call to check tyre availability
                </a>
              </div>
              <div className="rounded-2xl bg-zinc-50 p-8 ring-1 ring-zinc-100">
                <h3 className="mb-4 font-bold text-zinc-900">What to have ready when you call</h3>
                <ul className="space-y-3 text-zinc-600">
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      1
                    </span>
                    <span>
                      <strong>Tyre size</strong> — printed on the sidewall (e.g. 205/55 R16)
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      2
                    </span>
                    <span>
                      <strong>Vehicle details</strong> — make, model or registration
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      3
                    </span>
                    <span>
                      <strong>Your location</strong> — postcode, road name or shared location
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      4
                    </span>
                    <span>
                      <strong>Nature of the problem</strong> — puncture, blowout, worn tread or
                      sidewall damage
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <TyreBrands />

        {/* Why Mobile Tyre Fitting Makes Sense */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Why Mobile Tyre Fitting Makes Sense in a Busy Bristol Area
              </h2>
              <p className="max-w-2xl text-zinc-600">
                Driving through a busy urban area on a damaged tyre is rarely worth the risk.
                Mobile fitting allows the vehicle to remain where it is while the technician travels
                to you, which can be particularly useful at residential properties, workplaces and
                suitable roadside locations.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  ),
                  title: "24/7 Availability",
                  body: "Rapid Mobile Tyres provides 24 hour mobile tyre fitting in Bishopston for both unexpected failures and planned tyre replacement.",
                },
                {
                  icon: (
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  ),
                  title: "No Need to Drive",
                  body: "Your vehicle stays where it is. There's no need to risk driving on a damaged tyre to reach a garage.",
                },
                {
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  ),
                  title: "Flexible Locations",
                  body: "We attend homes, workplaces and suitable roadside locations. The service fits around where you and your vehicle are.",
                },
                {
                  icon: (
                    <>
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-5h3l3 4h-1a1 1 0 000 2h1.5a1 1 0 00.8-.4l1.5-2a1 1 0 000-1.2L18 9.4V9a1 1 0 00-1-1h-4V5a1 1 0 00-1-1H3z" />
                    </>
                  ),
                  title: "Cars, Vans & SUVs",
                  body: "The service is available for cars, vans and SUVs, with additional roadside help available when the problem involves a flat battery or running out of fuel.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                      {card.icon}
                    </svg>
                  </div>
                  <h3 className="mb-2 font-bold text-zinc-900">{card.title}</h3>
                  <p className="text-sm text-zinc-600">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Areas Served */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Covering Bishopston and Nearby Bristol Neighbourhoods
              </h2>
              <p className="max-w-2xl text-zinc-600">
                Bishopston sits beside Horfield and Redland in north Bristol, with St Andrew&apos;s
                and Montpelier close by{" ("}<SourceLink {...BISHOPSTON_SOURCE} />
                {"). "}Gloucester Road runs through the middle of it. Because our mobile service
                operates across{" "}
                <Link href="/" className="text-orange-500 hover:underline">
                  Bristol
                </Link>{" "}
                and surrounding areas, assistance may also be available beyond Bishopston itself. If
                you are unsure whether your exact location is covered, provide your postcode when
                calling so current coverage and technician availability can be checked.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {areasServed.map((area) =>
                area.href ? (
                  <Link
                    key={area.name}
                    href={area.href}
                    className="rounded-full bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600 ring-1 ring-orange-200 hover:bg-orange-100 transition-colors"
                  >
                    {area.name}
                  </Link>
                ) : (
                  <span
                    key={area.name}
                    className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700"
                  >
                    {area.name}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              Bishopston, BS7 — Not Bishopton in Scotland
            </h2>
            <p className="max-w-2xl text-zinc-600">
              This page covers <strong>Bishopston</strong>, the suburb in north Bristol in the{" "}
              <strong>BS7 postcode district</strong>
              {" ("}<SourceLink {...BISHOPSTON_SOURCE} />{"). "}
              Bishopton, without the &quot;s&quot;, is a village near Erskine in Renfrewshire,
              Scotland{" ("}<SourceLink {...BISHOPTON_SOURCE} />{"), "}which we don&apos;t cover.
              If you are in Bishopston, a full BS7 postcode is the quickest way to get a technician
              to the right street. For other help in Bristol, see{" "}
              <Link href="/emergency-mobile-tyre-fitting-bristol" className="text-orange-500 hover:underline">
                emergency tyre fitting
              </Link>{", "}
              <Link href="/tyre-replacement-at-home-bristol" className="text-orange-500 hover:underline">
                tyre replacement at home
              </Link>{" "}and{" "}
              <Link href="/mobile-car-tyre-fitting-bristol" className="text-orange-500 hover:underline">
                mobile car tyre fitting
              </Link>{"."}
            </p>
          </div>
        </section>

        {/* More Services */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Other Mobile Roadside Services Available
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Tyres are not the only reason a vehicle can become stranded. This means you can
                request the service that best matches the problem rather than relying on a general
                callout.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/emergency-mobile-tyre-fitting-bristol",
                  title: "Emergency Tyre Fitting",
                  body: "24/7 emergency mobile tyre fitting for unexpected punctures, blowouts and sidewall damage — any time of day or night.",
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  ),
                },
                {
                  href: "/tyre-replacement-at-home-bristol",
                  title: "Tyre Replacement at Home",
                  body: "Arrange planned or emergency tyre replacement at your home address, on your driveway or in a safe residential area.",
                  icon: (
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  ),
                },
                {
                  href: "/mobile-car-tyre-fitting-bristol",
                  title: "Mobile Car Tyre Fitting",
                  body: "Tyre fitting for cars of many makes and models. Providing the tyre size when booking helps ensure the right replacement is checked.",
                  icon: (
                    <>
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-5h3l3 4h-1a1 1 0 000 2h1.5a1 1 0 00.8-.4l1.5-2a1 1 0 000-1.2L18 9.4V9a1 1 0 00-1-1h-4V5a1 1 0 00-1-1H3z" />
                    </>
                  ),
                },
                {
                  href: "/mobile-van-tyre-fitting-bristol",
                  title: "Mobile Van Tyre Fitting",
                  body: "Replacement van tyre fitting at your location. Van tyres can require specific load ratings — give us the tyre specification when calling.",
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  ),
                },
                {
                  href: "/jumpstarts",
                  title: "Jump Start Assistance",
                  body: "If a flat battery rather than a tyre is the problem, our mobile jump start service can attend suitable locations in the Bristol area.",
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                      clipRule="evenodd"
                    />
                  ),
                },
                {
                  href: "/fuel-delivery",
                  title: "Emergency Fuel Delivery",
                  body: "Run out of fuel in or near Bishopston? Our emergency fuel delivery service can bring the right fuel to your location.",
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 4.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 11H12a1 1 0 100-2H8.414l1.293-1.293z"
                      clipRule="evenodd"
                    />
                  ),
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                      {card.icon}
                    </svg>
                  </div>
                  <h3 className="mb-2 font-bold text-zinc-900 group-hover:text-orange-500 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-zinc-600">{card.body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />

        <div id="faq">
          <Faq items={faqs} renderAllAnswers />
        </div>

        {/* Final CTA */}
        <section className="relative bg-zinc-900 py-20 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/mobile-tyre-fitting-technician-bristol.webp"
              alt="Mobile tyre fitting technician fitting a tyre at a customer's location"
              fill
              className="object-cover opacity-20"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold sm:text-4xl">
              Need Mobile Tyre Fitting in Bishopston?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-zinc-300">
              A flat, damaged or worn tyre does not necessarily mean arranging recovery or
              attempting to drive to a garage. Rapid Mobile Tyres can bring mobile tyre fitting in
              Bishopston directly to your home, workplace or suitable roadside location. Contact us
              with your vehicle details, tyre size and location, and we can check the appropriate
              tyre and technician availability for your callout.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+447494247246"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-orange-600 transition-colors"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                07494 247246
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/20 hover:bg-white/20 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
