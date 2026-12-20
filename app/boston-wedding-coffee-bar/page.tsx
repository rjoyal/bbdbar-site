import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const title = "Mobile Wedding Coffee & Dessert Bar in Boston and New England | Blue Bird";
const description =
  "Blue Bird is a mobile espresso bar and dessert bar for weddings in Boston, the North Shore, and across New England. Packages from $425, 25-guest minimum, 2× Best of Zola winner.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://bbdbar.com/boston-wedding-coffee-bar" },
  openGraph: {
    title,
    description,
    url: "https://bbdbar.com/boston-wedding-coffee-bar",
    siteName: "Blue Bird Mobile Dessert Bar",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const packages = [
  {
    name: "The Camper",
    price: "$650",
    body: "Our Happier Camper HC1 retro trailer with lounge furniture. A charming, photo-worthy centerpiece for your reception.",
  },
  {
    name: "The Perch",
    price: "$550",
    body: "A compact mobile coffee cart for indoor venues and tighter spaces, with the same handcrafted espresso.",
  },
  {
    name: "Lil Perch",
    price: "$425",
    body: "Our smallest cart, made for a cannoli bar, cold brew bar, or dessert table.",
  },
];

const areas = [
  {
    region: "Boston and nearby",
    towns: "Boston, Cambridge, Somerville, Brookline, Newton",
  },
  {
    region: "North Shore (our home base)",
    towns: "Hamilton, Ipswich, Beverly, Salem, Manchester-by-the-Sea, Gloucester, Newburyport",
  },
  {
    region: "South Shore and Cape",
    towns: "Plymouth, the South Shore, Cape Cod",
  },
  {
    region: "Rest of New England",
    towns: "Western Massachusetts, Maine, New Hampshire, Rhode Island, Connecticut",
  },
];

const faqs = [
  {
    q: "How much does a mobile espresso bar cost for a wedding in Boston?",
    a: "Blue Bird base packages start at $650 for the Camper, $550 for the Perch coffee cart, and $425 for Lil Perch. Each includes transportation, full setup and breakdown, insurance, and service staff. Espresso service and desserts are added on top and built around your wedding, so Shauna sends a custom proposal, usually within 24 hours of your inquiry. A non-refundable $300 deposit holds your date.",
  },
  {
    q: "Is there a minimum or maximum guest count?",
    a: "The minimum is 25 guests, so Blue Bird works for small and micro weddings too. There is no set maximum: we have served weddings and events with more than 200 guests.",
  },
  {
    q: "Do you charge travel fees for weddings outside Boston?",
    a: "We are based in Hamilton, MA, on the North Shore. Weddings more than 20 miles from Hamilton have an added mileage-based charge, and very long trips may need overnight accommodation. We regularly travel throughout New England.",
  },
  {
    q: "What does the espresso bar serve?",
    a: "Hot and iced lattes, cappuccinos, cold brew, matcha, herbal teas, and artisan sodas, plus a custom signature drink for your wedding. Coffee is locally roasted by Atomic Coffee and teas come from MEM Tea. Espresso bar service is two hours of continuous service from two baristas.",
  },
  {
    q: "What dessert options are there for a wedding?",
    a: "A custom handmade dessert table (cookies, brownies, French macarons, madeleines, cupcakes and more), an affogato bar with house-made gelato, a gelato bar, and a cannoli bar. Vegan, dairy-free, and gluten-free options are available.",
  },
  {
    q: "What space and power does the camper need at the venue?",
    a: "The camper needs 15′ × 20′ of horizontal clearance and 11′ of vertical clearance. We prefer a 20-amp circuit, and can bring a generator if the venue has no power nearby. We arrive one hour before service to set up and break down in about 30 minutes.",
  },
  {
    q: "How far ahead should we book?",
    a: "Most couples book 6 to 12 months ahead. Popular dates go quickly, so reach out as soon as you have a date.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function BostonWeddingCoffeeBarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="bg-[#f7f9fd] py-16 px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#4178ac] mb-2">
          Weddings · Boston, North Shore & New England
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#494a52] mb-4 max-w-3xl mx-auto">
          A mobile coffee and dessert bar for your Boston-area wedding
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Blue Bird brings a handcrafted espresso bar and a custom dessert table to your reception, served from our
          vintage-style Happier Camper or a compact coffee cart. We are a 2× Best of Zola winner and have served over
          100 weddings across New England.
        </p>
      </section>

      {/* Quick facts */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#494a52] mb-6 text-center">The short version</h2>
        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-[#494a52]">
          {[
            "Packages start at $425 (Lil Perch), $550 (The Perch cart) and $650 (The Camper)",
            "25-guest minimum; we have served 200+ guest weddings",
            "$300 deposit holds your date",
            "Based in Hamilton, MA; mileage fee beyond 20 miles",
            "Setup, staff, insurance, and breakdown included",
            "2× Best of Zola winner, 5-star Google reviews",
          ].map((fact) => (
            <li key={fact} className="flex gap-2 bg-[#f7f9fd] rounded-xl p-4 border border-[#c8dcf6]">
              <span className="text-[#4178ac] font-bold">✓</span>
              {fact}
            </li>
          ))}
        </ul>
      </section>

      {/* Packages */}
      <section className="bg-[#f7f9fd] py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#494a52] mb-2 text-center">Wedding packages and prices</h2>
          <p className="text-gray-500 text-center mb-8 text-sm">
            Starting prices for the base package. Espresso service and desserts are added to fit your wedding.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className="bg-white rounded-2xl p-6 border border-[#c8dcf6]">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#494a52]">{pkg.name}</h3>
                  <span className="text-[#4178ac] font-semibold text-sm">from {pkg.price}</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{pkg.body}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm mt-6">
            <Link href="/services" className="text-[#4178ac] font-semibold hover:underline">
              See full package details and add-ons →
            </Link>
          </p>
        </div>
      </section>

      {/* Photo */}
      <section className="py-16 px-4 max-w-5xl mx-auto">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
          <Image
            src="/photos/weddings/07-20-24-molly-and-declans-wedding-teasers-89-hero.jpeg"
            alt="Blue Bird espresso camper at a New England wedding reception"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Service area */}
      <section className="bg-[#f7f9fd] py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#494a52] mb-2 text-center">Where we serve weddings</h2>
          <p className="text-gray-500 text-center mb-8 text-sm">
            Home base is Hamilton, MA. Weddings more than 20 miles away have a mileage-based travel charge.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {areas.map((area) => (
              <div key={area.region} className="bg-white rounded-xl p-5 border border-[#c8dcf6]">
                <h3 className="font-semibold text-[#4178ac] mb-1">{area.region}</h3>
                <p className="text-sm text-[#494a52]">{area.towns}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#494a52] mb-8 text-center">
          Questions couples ask
        </h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border border-[#c8dcf6] rounded-2xl p-6">
              <h3 className="font-semibold text-[#494a52] mb-2">{faq.q}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm mt-8">
          More on{" "}
          <Link href="/weddings" className="text-[#4178ac] font-semibold hover:underline">
            Blue Bird at weddings
          </Link>{" "}
          and our{" "}
          <Link href="/faq" className="text-[#4178ac] font-semibold hover:underline">
            full FAQ
          </Link>
          .
        </p>
      </section>

      {/* CTA */}
      <section className="bg-[#4178ac] py-16 px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Check your wedding date</h2>
        <p className="text-[#c8dcf6] mb-8 max-w-md mx-auto">
          Tell us your date, venue, and guest count, and Shauna will send a custom proposal, usually within 24 hours.
        </p>
        <Link
          href="/inquire"
          className="inline-block px-8 py-3 rounded-full bg-white text-[#4178ac] font-bold hover:bg-[#c8dcf6] transition-colors"
        >
          Get a Custom Quote
        </Link>
      </section>
    </>
  );
}
