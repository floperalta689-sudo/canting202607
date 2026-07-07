import Image from "next/image";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import { galleryItems, imageAssets } from "../data";

export const metadata = {
  title: "Gallery | Willow & Ember"
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#15120d] text-[#f8efe1]">
      <SiteHeader />
      <PageHero
        eyebrow="Gallery"
        title="Spaces & Plates"
        copy="A look inside the dining room, bar, cellar, private room, and seasonal menu."
        image={imageAssets.bar}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl auto-rows-[18rem] gap-5 md:grid-cols-3">
          {galleryItems.map(([label, src, caption], index) => (
            <figure
              key={`${label}-${index}`}
              className={`group relative overflow-hidden border border-[#f6ead6]/14 bg-[#f6ead6]/6 ${
                index === 0 || index === 3 ? "md:row-span-2" : ""
              }`}
            >
              <Image
                src={src}
                alt={caption}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15120d]/86 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a66a]">
                  {label}
                </p>
                <p className="mt-2 text-lg font-semibold">{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
