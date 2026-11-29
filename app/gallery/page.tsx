import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Photos & Gallery | Blue Bird Mobile Dessert Bar",
  description:
    "Browse photos from Blue Bird Mobile Dessert Bar events — weddings, corporate gatherings, and private parties across eastern Massachusetts and New England.",
  alternates: { canonical: "https://bbdbar.com/gallery" },
  openGraph: {
    title: "Event Photos & Gallery | Blue Bird Mobile Dessert Bar",
    description:
      "Browse photos from Blue Bird Mobile Dessert Bar events — weddings, corporate gatherings, and private parties across eastern Massachusetts and New England.",
    url: "https://bbdbar.com/gallery",
    siteName: "Blue Bird Mobile Dessert Bar",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Photos & Gallery | Blue Bird Mobile Dessert Bar",
    description:
      "Browse photos from Blue Bird Mobile Dessert Bar events — weddings, corporate gatherings, and private parties across eastern Massachusetts and New England.",
  },
};

const categories = [
  {
    label: "The Camper",
    photos: [
      "/photos/camper/k5a8603-hero.jpeg",
      "/photos/camper/bluebird-20-of-126-hero.jpg",
      "/photos/camper/bluebird-1-of-126.jpg",
      "/photos/camper/bluebird-4-of-126.jpg",
      "/photos/camper/bluebird-52-of-126.jpeg",
      "/photos/camper/bluebird-71-of-126.jpeg",
      "/photos/camper/bluebird-76-of-126.jpeg",
      "/photos/camper/bluebird-87-of-126.jpeg",
      "/photos/camper/the-cafe-1.jpeg",
    ],
  },
  {
    label: "Weddings",
    photos: [
      "/photos/weddings/07-20-24-molly-and-declans-wedding-teasers-89-hero.jpeg",
      "/photos/camper/k5a8603-hero.jpeg",
      "/photos/weddings/17877162270309294.jpg",
      "/photos/weddings/18029329718510070.jpg",
      "/photos/weddings/18059060387653731.jpg",
      "/photos/weddings/18109734022657209.jpg",
    ],
  },
  {
    label: "Desserts",
    photos: [
      "/photos/desserts/bluebird-18-of-126-hero.jpg",
      "/photos/desserts/bluebird-9-of-126-hero.jpeg",
      "/photos/desserts/img-6489-hero.jpeg",
      "/photos/desserts/bluebird-116-of-126-hero.jpg",
    ],
  },
  {
    label: "Espresso & Drinks",
    photos: [
      "/photos/coffee-and-tea/k5a8582-hero.jpeg",
      "/photos/coffee-and-tea/17853270423551403.jpg",
      "/photos/coffee-and-tea/17909879004113720.jpg",
      "/photos/coffee-and-tea/bluebird-37-of-126.jpeg",
    ],
  },
  {
    label: "Corporate Events",
    photos: [
      "/photos/corporate/dsf7621-1.jpeg",
      "/photos/corporate/17856797772527016.jpg",
      "/photos/corporate/17904364425266599.jpg",
      "/photos/corporate/18044645396382806.jpg",
      "/photos/corporate/18045967577380846.jpg",
      "/photos/corporate/18053792699311526.jpg",
    ],
  },
  {
    label: "The Cart",
    photos: [
      "/photos/cart/k5a8885-hero.jpg",
      "/photos/cart/18068183330090976.jpg",
      "/photos/cart/18075338332796980.jpg",
      "/photos/cart/bluebird-21-of-126.jpg",
      "/photos/cart/bluebird-88-of-126.jpeg",
    ],
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#f7f9fd] py-16 px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#4178ac] mb-2">Gallery</p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#494a52] mb-4">
          See Blue Bird in action
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Real photos from real events — weddings, corporate parties, and private celebrations across New England.
        </p>
      </section>

      {/* Gallery sections */}
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-14">
        {categories.map((cat) => (
          <section key={cat.label}>
            <h2 className="text-xl font-bold text-[#494a52] mb-4">{cat.label}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {cat.photos.map((src, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={src}
                    alt={`${cat.label} photo`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="bg-[#4178ac] py-16 px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Like what you see?</h2>
        <p className="text-[#c8dcf6] mb-8 max-w-md mx-auto">
          Let&apos;s create something just as beautiful for your event.
        </p>
        <Link
          href="/inquire"
          className="inline-block px-8 py-3 rounded-full bg-white text-[#4178ac] font-bold hover:bg-[#c8dcf6] transition-colors"
        >
          Get a Quote
        </Link>
      </section>
    </>
  );
}
