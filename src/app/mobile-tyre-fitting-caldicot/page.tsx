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

const PAGE_URL = "https://rapid-tyres.com/mobile-tyre-fitting-caldicot";
const TITLE = "Mobile Tyre Fitting Caldicot NP26 | Rapid Mobile Tyres";
const DESCRIPTION =
  "24/7 mobile tyre fitting in Caldicot, NP26: tyres replaced at home, at work, in car parks or at the roadside near the M48. Call 07494 247246.";
const SOCIAL_IMAGE = "/rapid-mobile-tyres-open-graph.webp";

const CALDICOT_SOURCE = {
  href: "https://en.wikipedia.org/wiki/Caldicot,_Monmouthshire",
  label: "Caldicot – Wikipedia",
};
const M48_SOURCE = {
  href: "https://en.wikipedia.org/wiki/M48_motorway",
  label: "M48 motorway – Wikipedia",
};
const POSTCODE_SOURCE = {
  href: "https://en.wikipedia.org/wiki/NP_postcode_area",
  label: "NP postcode area – Wikipedia",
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

function faqWithSource(question: string, before: string, source: Source, after: string) {
  return {
    question,
    answer: before + source.label + after,
    answerContent: <>{before}<SourceLink {...source} />{after}</>,
  };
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
      "Our mobile car tyre fitting in Caldicot is available for many common hatchbacks, saloons, estates and family cars. Whether the tyre has failed unexpectedly or is simply due for replacement, fitting can be arranged at your location subject to the required size being available.",
    image: "/mobile-car-tyre-fitting-bmw-i3-bristol.webp",
  },
  {
    title: "Mobile Van Tyre Fitting",
    href: "/mobile-van-tyre-fitting-bristol",
    description:
      "For drivers who use vans for business or daily work, a tyre problem can quickly cause lost time. Our mobile van tyre fitting in Caldicot brings the replacement service to the vehicle, helping avoid an unnecessary journey to a tyre depot. Van tyres may have specific load requirements, so providing the full tyre specification when calling is useful.",
    image: "/van-tyre-fitting-road-service-bristol.webp",
  },
  {
    title: "SUV & 4x4 Tyre Fitting",
    href: "/suv-tyre-fitting-bristol",
    description:
      "SUVs and 4x4s can use larger or more specialised tyre sizes than standard passenger cars. We provide SUV tyre fitting in Caldicot for suitable vehicles and specifications, subject to tyre availability.",
    image: "/suv-tyre-fitting-volkswagen-tiguan-bristol.webp",
  },
];

const steps = [
  {
    title: "Describe the Tyre Problem",
    description:
      "Tell us whether the tyre is punctured, flat, blown out, visibly damaged or simply worn and due for replacement.",
  },
  {
    title: "Give Us the Tyre Size",
    description:
      "The tyre size can normally be found on the sidewall. If you are unsure, providing the vehicle make, model or registration can also help.",
  },
  {
    title: "Share Your Exact Location",
    description:
      "Because Caldicot includes both town streets and rural approach roads, an accurate postcode, road name or shared map location helps us reach you efficiently. Caldicot addresses are in the NP26 postcode district.",
  },
  {
    title: "We Bring the Tyre Fitting Equipment to You",
    description:
      "Once the details are confirmed, a technician can attend your location and replace the tyre where there is a safe and suitable working area.",
  },
];

const faqs = [
  {
    question: "Do you provide 24 hour mobile tyre fitting in Caldicot?",
    answer:
      "Yes. Our 24 hour mobile tyre fitting in Caldicot is available day and night, subject to technician availability and the required tyre being in stock.",
  },
  {
    question: "How quickly can a mobile tyre fitter reach Caldicot?",
    answer:
      "Our usual arrival time is around 45–60 minutes. Actual arrival times depend on traffic, your exact location and technician availability.",
  },
  {
    question: "Can you replace a tyre at my home in Caldicot?",
    answer:
      "Yes. Tyre replacement in Caldicot can be carried out at suitable residential locations where there is enough safe space for the technician to work.",
  },
  {
    question: "Do you provide emergency tyre fitting late at night?",
    answer:
      "Yes. Emergency tyre fitting in Caldicot is available 24/7, including evenings, nights and weekends, subject to availability.",
  },
  {
    question: "Can you help with a flat tyre near the B4245 or M48?",
    answer:
      "We provide roadside tyre assistance in Caldicot and along nearby roads where the vehicle is in a safe and accessible position. If you are stopped somewhere hazardous, follow appropriate roadside safety guidance first before requesting assistance.",
  },
  {
    question: "Do you provide mobile car tyre fitting in Caldicot?",
    answer:
      "Yes. Mobile car tyre fitting is available for many common vehicle and tyre sizes. Providing the tyre dimensions when calling helps us check the correct replacement.",
  },
  {
    question: "Can you replace van tyres in Caldicot?",
    answer:
      "Yes. Our mobile van tyre fitting in Caldicot covers suitable light commercial vehicles. Providing the current tyre size and load rating helps us identify an appropriate option.",
  },
  {
    question: "Do you fit tyres to SUVs and 4x4s in Caldicot?",
    answer:
      "Yes. We provide SUV and 4x4 tyre fitting for suitable sizes and vehicle specifications, subject to tyre availability.",
  },
  {
    question: "Can I arrange mobile tyre replacement without an emergency?",
    answer:
      "Yes. Mobile tyre replacement in Caldicot can be arranged for planned tyre changes as well as punctures and emergency callouts.",
  },
  {
    question: "Do you cover Caerwent and Portskewett from Caldicot?",
    answer:
      "Our wider service area includes nearby locations such as Caerwent and Portskewett. These locations also have dedicated service-area coverage on the Rapid Mobile Tyres website.",
  },
  {
    question: "What information should I give you if I am on a rural road near Caldicot?",
    answer:
      "Your exact location is particularly important. Provide the road name, postcode, a nearby landmark or a shared map location pin along with your tyre size and vehicle details.",
  },
  faqWithSource(
    "Which postcode should I give you in Caldicot?",
    "Caldicot is in the NP26 postcode district (",
    POSTCODE_SOURCE,
    "). Give us your full postcode, or the street and a nearby landmark, when you call 07494 247246.",
  ),
  faqWithSource(
    "My tyre went on the M48 near Caldicot. What should I do?",
    "Get yourself safe first. Take the next exit if you can. Otherwise, aim for an emergency area or the hard shoulder and pull over as far left as you safely can. Switch on your hazard lights. If you can leave the vehicle safely, get out away from traffic and wait clear of the car, behind a barrier if there is one. If you can't get out safely, keep your seat belt fastened and your hazards on, and call 999 for the police (",
    HIGHWAY_CODE_SOURCE,
    "). Once you are safe, call us with your direction of travel and the nearest junction or marker post. We only fit tyres where access is safe and permitted.",
  ),
  {
    question: "Can you fit a tyre in a Caldicot car park or at the station?",
    answer:
      "Often, yes, if the car park allows it and there is safe space around the wheel. Tell us the name of the car park, the level or row and your registration, and check any car park rules first. If the space is too tight, we'll tell you when you call.",
  },
  {
    question: "I'm on a space-saver spare. Can you replace the main tyre?",
    answer:
      "Yes. Space-saver spares are only meant for short distances at reduced speed, so check the limits printed on the wheel or in your handbook and don't treat it as a permanent fix. Call us with the size of the main tyre and we can arrange a replacement where the car is parked.",
  },
  {
    question: "How much does mobile tyre fitting cost in Caldicot?",
    answer:
      "It depends on the tyre size, its load and speed rating, the brand and how many tyres you need. Call 07494 247246 with the size from the sidewall and we'll confirm what we have and the price before anyone sets off.",
  },
];

const areasServed = [
  { name: "Caerwent", href: "/mobile-tyre-fitting-caerwent" },
  { name: "Magor", href: "/mobile-tyre-fitting-magor" },
  { name: "Chepstow", href: "/mobile-tyre-fitting-chepstow" },
  { name: "Newport", href: "/mobile-tyre-fitting-newport" },
  { name: "Portskewett", href: null },
  { name: "Llanvaches", href: null },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": PAGE_URL + "#service",
  name: "Mobile Tyre Fitting in Caldicot",
  serviceType: "Mobile tyre fitting",
  url: PAGE_URL,
  description:
    "Mobile tyre fitting for cars, vans and SUVs in Caldicot (NP26) and nearby Caerwent, Magor, Chepstow, Newport, Portskewett and Llanvaches. Flat, worn and damaged tyres are replaced at homes, workplaces, car parks and suitable roadside locations where access is safe.",
  provider: { "@id": BUSINESS_ID },
  areaServed: ["Caldicot", ...areasServed.map(({ name }) => name)].map((name) => ({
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
    { "@type": "ListItem", position: 3, name: "Caldicot", item: PAGE_URL },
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
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-30"
              preload
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-1.5 text-sm font-medium text-orange-300 ring-1 ring-orange-500/30">
                {locationPinSvg}
                Caldicot, Monmouthshire
              </div>
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Mobile Tyre Fitting in{" "}
                <span className="text-orange-400">Caldicot</span>
              </h1>
              <p className="mb-8 text-lg text-zinc-300 sm:text-xl">
                A flat or damaged tyre in Caldicot can disrupt your day quickly, especially if the
                nearest tyre centre is a drive away. Rapid Mobile Tyres provides mobile tyre
                fitting in Caldicot, bringing tyre replacement directly to your home, workplace or
                suitable roadside location — 24/7 for cars, vans and SUVs.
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

        {/* Tyre Fitting Without Leaving Your Location */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                  Tyre Fitting Without Leaving Your Location
                </h2>
                <p className="mb-8 text-zinc-600">
                  When a tyre has lost pressure or suffered significant damage, moving the vehicle
                  can risk making the problem worse. Our mobile tyre fitters in Caldicot arrive with
                  the equipment needed to replace tyres at suitable residential, workplace and
                  roadside locations — so the vehicle can stay where it is while the tyre service
                  comes to you.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">Mobile Tyre Fitting at Home</h3>
                      <p className="text-zinc-600">
                        If your car is parked at home with a puncture, damaged sidewall or worn
                        tyre, we can attend a suitable driveway or parking area and carry out the
                        fitting there. Our{" "}
                        <Link
                          href="/tyre-replacement-at-home-bristol"
                          className="text-orange-500 hover:underline"
                        >
                          home tyre replacement service
                        </Link>{" "}
                        is also useful for planned replacement before a tyre becomes an emergency.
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
                      <h3 className="font-semibold text-zinc-900">Tyre Replacement at Your Workplace</h3>
                      <p className="text-zinc-600">
                        A tyre problem during the working day does not always mean you need to
                        stop everything and find a nearby tyre centre. Where there is a safe and
                        suitable working space, our mobile tyre service can attend workplaces
                        around Caldicot and replace the tyre while the vehicle remains parked.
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
                      <h3 className="font-semibold text-zinc-900">Roadside Tyre Assistance in Caldicot</h3>
                      <p className="text-zinc-600">
                        Tyre damage on a road around Caldicot can leave you unable to continue
                        safely, especially if the tyre has completely deflated or suffered a
                        blowout. Our roadside tyre assistance can attend suitable locations where
                        the technician has safe and permitted access. If you are stopped in a
                        hazardous position, prioritise your safety first before calling.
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
                Emergency Mobile Tyre Fitting in Caldicot
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                A puncture or blowout can happen outside normal garage hours, which is why Rapid
                Mobile Tyres provides emergency tyre fitting in Caldicot 24 hours a day. We can
                assist with flat tyres, sudden pressure loss, punctures, blowouts and visible tyre
                damage that makes continued driving unsafe.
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
                  Day or night, our mobile tyre service is available 24 hours a day in Caldicot —
                  no waiting for garage opening times, even in the evenings or at weekends.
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
                  Our usual arrival time is around 45–60 minutes, depending on traffic, technician
                  availability and your exact location in Caldicot. No need to arrange recovery or
                  risk driving on a damaged tyre.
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
                  Our technicians carry a range of tyre stock. Providing your tyre size when
                  calling helps ensure we can check the right replacement is available before
                  setting off to Caldicot.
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
                Mobile Tyres for Cars, Vans and SUVs
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Choosing a replacement tyre involves more than matching the wheel diameter.
                Different vehicles can require different tyre dimensions, load ratings and speed
                ratings. Providing your vehicle and tyre details when booking helps us check a
                suitable option before attending.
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
                      sizes="(min-width: 640px) 33vw, 100vw"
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
                Arranging Your Caldicot Tyre Callout
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Providing the right information when you call helps us understand both the tyre
                requirement and where the vehicle is located.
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
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="mb-6 text-3xl font-extrabold">
                Mobile Tyre Assistance Near the B4245 and M48 Corridor
              </h2>
              <p className="mb-4 text-zinc-300">
                Caldicot sits between Newport to the west and Chepstow to the east
                {" ("}<SourceLink {...CALDICOT_SOURCE} className="text-orange-400 hover:underline" />
                {"), "}with the B4245 running through the town towards{" "}
                <Link href="/mobile-tyre-fitting-magor" className="text-orange-400 hover:underline">
                  Magor
                </Link>{". "}The M48 Severn Bridge corridor also provides a route between this part
                of South Wales and the Bristol area. The M48 passes Caldicot and rejoins the M4 at
                junction 23 near Magor
                {" ("}<SourceLink {...M48_SOURCE} className="text-orange-400 hover:underline" />
                {")."}
              </p>
              <p className="mb-4 text-zinc-300">
                Our mobile service can attend suitable locations in and around Caldicot, including
                roads connecting the town with nearby villages such as Portskewett and Llanvaches.
                If you experience tyre trouble on these routes, contact us with your exact location
                so we can confirm access and availability.
              </p>
              <p className="text-zinc-300">
                Providing your postcode, road name or shared location pin can help us identify
                you more easily, particularly on rural stretches between villages.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              Tyre Trouble on the M48 Near Caldicot
            </h2>
            <p className="mb-4 max-w-2xl text-zinc-600">
              The M48 runs past Caldicot between the Severn Bridge and junction 23 of the M4 near
              Magor{" ("}<SourceLink {...M48_SOURCE} />{"). "}If a tyre fails on it:
            </p>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 text-zinc-600">
              <li>
                <strong>Leave at the next junction if you can.</strong>{" "}
                If you can&apos;t leave the motorway, aim for an emergency area or the hard
                shoulder and pull over as far left as you safely can.
              </li>
              <li>
                <strong>Switch on your hazard lights.</strong>{" "}
                If you can get out safely, leave by the side away from traffic and wait well clear
                of the vehicle, behind a barrier if there is one.
              </li>
              <li>
                <strong>Can&apos;t get out safely?</strong>{" "}
                Stay in the vehicle, keep your seat belt fastened and your hazards on, and call
                <strong>{" "}999</strong> for the police
                {" ("}<SourceLink {...HIGHWAY_CODE_SOURCE} />{")."}
              </li>
              <li>
                <strong>Once you&apos;re somewhere safe, call 07494 247246</strong>{" "}
                with your direction (towards the Severn Bridge or towards the M4) and the nearest
                junction or marker post. We only fit tyres where access is safe and permitted,
                and we&apos;ll tell you if the spot isn&apos;t.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              Flat Tyre in a Caldicot Car Park or at the Station
            </h2>
            <p className="mb-4 max-w-2xl text-zinc-600">
              A tyre that has gone down while the car was parked — at the shops, at work or at
              Caldicot station — can usually be replaced where it stands, as long as there is
              room around the wheel and the car park allows the work. When you call, tell us:
            </p>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 text-zinc-600">
              <li><strong>the car park name, level or row,</strong>{" "}and your registration;</li>
              <li>
                <strong>whether there is space on the side of the flat tyre</strong>{" "}
                (if the car is tight against a wall or kerb, leave it parked and tell us when you call);
              </li>
              <li><strong>any height barrier or opening times</strong>{" "}for the car park.</li>
            </ul>
          </div>
        </section>

        {/* Replacement Tyres */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                  Replacement Tyres for Caldicot Drivers
                </h2>
                <p className="mb-4 text-zinc-600">
                  Vehicles in Caldicot may be used for local journeys, commuting towards Newport or
                  travelling across into the Bristol area via the Severn crossing. The replacement
                  tyre therefore needs to meet the requirements of your vehicle, including the
                  correct dimensions, load index and speed rating.
                </p>
                <p className="mb-6 text-zinc-600">
                  Our mobile tyre replacement in Caldicot can include different tyre options
                  depending on the specification required and current stock availability. If you
                  are unsure which tyre is suitable, provide the full tyre size from the existing
                  sidewall when requesting assistance.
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
                <h3 className="mb-4 font-bold text-zinc-900">Key tyre details to have ready</h3>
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
                      <strong>Load index and speed rating</strong> — especially important for
                      vans
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      3
                    </span>
                    <span>
                      <strong>Vehicle make and model</strong> — helpful if the sidewall is
                      damaged
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                      4
                    </span>
                    <span>
                      <strong>Your exact location</strong> — postcode, road name or shared
                      location pin
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <TyreBrands />

        {/* Why Mobile Tyre Fitting Suits Caldicot */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Why Mobile Tyre Fitting Suits Caldicot
              </h2>
              <p className="max-w-2xl text-zinc-600">
                Being unable to drive in Caldicot can make reaching a tyre centre more difficult,
                particularly if public transport links are limited or a replacement vehicle is not
                readily available. Mobile fitting removes that problem by sending a technician
                directly to the vehicle.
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
                  title: "24/7 Coverage",
                  body: "Rapid Mobile Tyres provides 24 hour mobile tyre fitting in Caldicot for suitable homes, workplaces and roadside locations.",
                },
                {
                  icon: (
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  ),
                  title: "No Unnecessary Driving",
                  body: "Mobile fitting removes the need to drive the vehicle on a flat or damaged tyre to reach a tyre depot — the service comes to you.",
                },
                {
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  ),
                  title: "Planned or Emergency",
                  body: "The service can be used for unexpected tyre failures as well as planned replacement when tyres are worn but the vehicle is safely parked.",
                },
                {
                  icon: (
                    <>
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-5h3l3 4h-1a1 1 0 000 2h1.5a1 1 0 00.8-.4l1.5-2a1 1 0 000-1.2L18 9.4V9a1 1 0 00-1-1h-4V5a1 1 0 00-1-1H3z" />
                    </>
                  ),
                  title: "Cars, Vans & SUVs",
                  body: "The service covers cars, vans and SUVs, with additional help available if the problem turns out to be a flat battery or running out of fuel.",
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

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
              Caldicot, NP26: Give Us the Postcode
            </h2>
            <p className="max-w-2xl text-zinc-600">
              Caldicot addresses are in the <strong>NP26 postcode district</strong>
              {" ("}<SourceLink {...POSTCODE_SOURCE} />{"). "}A full postcode, or a street name
              with a landmark such as the castle or the station, gets the technician to the right
              place first time. If you are on a road between villages, a shared map pin works best.
              For other options, see{" "}
              <Link href="/emergency-mobile-tyre-fitting-bristol" className="text-orange-500 hover:underline">
                emergency tyre fitting
              </Link>{", "}
              <Link href="/tyre-replacement-at-home-bristol" className="text-orange-500 hover:underline">
                tyre replacement at home
              </Link>{" "}and, for working vans,{" "}
              <Link href="/mobile-van-tyre-fitting-bristol" className="text-orange-500 hover:underline">
                mobile van tyre fitting
              </Link>{"."}
            </p>
          </div>
        </section>

        {/* Areas Served */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                Covering Caldicot and Nearby Monmouthshire Areas
              </h2>
              <p className="max-w-2xl text-zinc-600">
                Caldicot sits close to{" "}
                <Link href="/mobile-tyre-fitting-caerwent" className="text-orange-500 hover:underline">
                  Caerwent
                </Link>
                ,{" "}
                <Link href="/mobile-tyre-fitting-magor" className="text-orange-500 hover:underline">
                  Magor
                </Link>{" "}
                and{" "}
                <Link href="/mobile-tyre-fitting-chepstow" className="text-orange-500 hover:underline">
                  Chepstow
                </Link>
                , while our wider service area also includes Newport and Portskewett. If you are
                outside Caldicot itself, provide your postcode or current location when calling so
                coverage and technician availability can be confirmed.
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

        {/* More Services */}
        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-zinc-900">
                More Than Mobile Tyre Fitting
              </h2>
              <p className="mx-auto max-w-2xl text-zinc-600">
                Not every roadside problem is caused by a damaged tyre. Rapid Mobile Tyres also
                provides jump start assistance for vehicles with flat batteries and emergency fuel
                delivery when a driver runs out of fuel — giving customers several mobile roadside
                options without needing to arrange a traditional garage visit.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/emergency-mobile-tyre-fitting-bristol",
                  title: "Emergency Tyre Fitting",
                  body: "24/7 emergency mobile tyre fitting for unexpected punctures, blowouts and sidewall damage in and around Caldicot.",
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
                  body: "Arrange planned or emergency tyre replacement at your home address in Caldicot, on your driveway or at a safe residential location.",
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
                  body: "If a flat battery rather than a tyre is the problem, our mobile jump start service can attend suitable locations in and around Caldicot.",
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
                  body: "Run out of fuel near Caldicot? Our emergency fuel delivery service can bring the right fuel to your location.",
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
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-extrabold sm:text-4xl">
              Need Mobile Tyre Fitting in Caldicot?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-zinc-300">
              A damaged or flat tyre does not have to mean trying to drive to a garage from
              Caldicot. Rapid Mobile Tyres can bring mobile tyre fitting directly to your home,
              workplace or suitable roadside location. Contact us with your location, tyre size and
              vehicle details, and we can check availability and arrange a mobile technician for
              your callout.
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
