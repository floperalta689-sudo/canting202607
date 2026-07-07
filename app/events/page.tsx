import Link from "next/link";
import Image from "next/image";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import SectionLabel from "../components/SectionLabel";
import BorderGlow from "../components/BorderGlow";
import { imageAssets } from "../data";

export const metadata = {
  title: "Events | Willow & Ember"
};

const packages = [
  ["Birthday Dinner", "A celebratory family-style menu, welcome bubbles, and custom dessert.", "12-24 guests"],
  ["Business Supper", "Private room, paced service, wine pairing, and quiet presentation support.", "10-28 guests"],
  ["Intimate Wedding", "A candlelit dinner with seasonal florals and a dedicated event captain.", "18-40 guests"],
  ["Full Buyout", "Exclusive use of the dining room, bar, and cellar with a custom chef menu.", "Up to 96 guests"]
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#15120d] text-[#f8efe1]">
      <SiteHeader />
      <PageHero
        eyebrow="Private Events"
        title="Events"
        copy="Birthdays, board dinners, small weddings, and full restaurant buyouts shaped around the table."
        image={imageAssets.privateDining}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <SectionLabel>Plan Your Event</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#fff7ea] sm:text-5xl">
              Private dining with the ease of an excellent dinner party.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#f7ead4]/72">
              Our events team handles menu design, wine, pacing, florals, and service
              flow so the evening feels personal from the first toast.
            </p>
            <Link href="/contact" className="mt-8 inline-flex rounded-full bg-[#d6a66a] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#17120d] transition hover:bg-[#f8efe1]">
              Plan Your Event
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={imageAssets.privateDining} alt="Private dining setup" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2">
          {packages.map(([title, copy, capacity]) => (
            <BorderGlow key={title} className="rounded-[1.25rem]" backgroundColor="#17120d" borderRadius={20} glowColor="38 78 72" colors={["#D6A66A", "#F8EFE1", "#9C642E"]}>
              <article className="rounded-[1.25rem] bg-[#17120d] p-7">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a66a]">{capacity}</p>
                <h3 className="mt-4 text-3xl font-semibold text-[#fff7ea]">{title}</h3>
                <p className="mt-5 leading-7 text-[#f7ead4]/72">{copy}</p>
              </article>
            </BorderGlow>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
