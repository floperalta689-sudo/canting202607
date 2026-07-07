import Image from "next/image";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import SectionLabel from "../components/SectionLabel";
import { imageAssets } from "../data";

export const metadata = {
  title: "About | Willow & Ember"
};

const pillars = [
  ["The Story", "Willow & Ember began as a hearth-focused supper room: polished enough for milestones, warm enough for a Tuesday night."],
  ["The Chef", "Executive Chef Mara Ellison builds menus around fire, restraint, and relationships with Oregon growers."],
  ["The Pantry", "Whole animals, coastal seafood, orchard fruit, heritage grains, and vegetables from nearby farms guide the kitchen."],
  ["The Room", "Walnut, brass, leather, linen, and ember light shape a dining room meant for long conversations."]
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#efe7d8] text-[#17120d]">
      <SiteHeader />
      <PageHero
        eyebrow="Our Story"
        title="About"
        copy="A modern American restaurant built around live fire, Oregon seasons, generous hospitality, and quiet detail."
        image={imageAssets.chef}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionLabel>Willow & Ember</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              A hearth, a cellar, and a room that remembers your pace.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#4c4033]">
              We believe high-end dining should feel composed without feeling distant.
              Every plate starts with a direct relationship: fishermen, ranchers,
              orchard growers, and millers whose work deserves clarity on the plate.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={imageAssets.privateDining} alt="Private dining room" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#15120d] px-5 py-20 text-[#f8efe1] sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map(([title, text]) => (
            <article key={title} className="border border-[#f6ead6]/16 bg-[#f6ead6]/6 p-7">
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-4 leading-7 text-[#f7ead4]/72">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          {[imageAssets.chef, imageAssets.wine, imageAssets.bar].map((src, index) => (
            <div key={src} className={`relative overflow-hidden ${index === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
