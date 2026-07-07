import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../../SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import BorderGlow from "../../../components/BorderGlow";
import { categoryPages } from "../../../data";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPages.map((category) => ({ id: category.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = categoryPages.find((item) => item.id === id);
  return {
    title: category ? `${category.title} | Willow & Ember` : "Menu | Willow & Ember"
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = categoryPages.find((item) => item.id === id);
  if (!category) notFound();

  return (
    <main className="min-h-screen bg-[#efe7d8] text-[#17120d]">
      <SiteHeader />
      <section className="relative min-h-[68vh] overflow-hidden bg-[#15120d] px-5 pb-14 pt-32 text-[#f8efe1] sm:px-8 lg:px-10">
        <Image src={category.image} alt={`${category.title} dishes`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,10,7,0.92),rgba(14,10,7,0.58),rgba(14,10,7,0.24))]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,7,0.18),#15120d_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(68vh-11.5rem)] max-w-7xl items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.42em] text-[#d6a66a]">
              {category.eyebrow}
            </p>
            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.88] text-[#fff7ea] sm:text-7xl lg:text-8xl">
              {category.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f7ead4]/82">{category.copy}</p>
            <Link
              href="/menu"
              className="mt-8 inline-flex rounded-full border border-[#f6ead6]/35 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#f6ead6] transition hover:border-[#d6a66a] hover:bg-[#d6a66a] hover:text-[#17120d]"
            >
              Back to full menu
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            {category.items.map((item) => (
              <BorderGlow
                key={item.slug}
                className="rounded-[1.25rem]"
                backgroundColor="#f8f1e6"
                borderRadius={20}
                glowColor="38 78 72"
                glowRadius={34}
                colors={["#D6A66A", "#F8EFE1", "#9C642E"]}
                fillOpacity={0.14}
              >
                <article className="grid overflow-hidden rounded-[1.25rem] bg-[#f8f1e6] md:grid-cols-[14rem_1fr]">
                  <div className="relative min-h-56 md:min-h-full">
                    <Image
                      src={category.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 768px) 14rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#9c642e]">
                          {category.title}
                        </p>
                        <h2 className="mt-3 text-3xl font-semibold">{item.name}</h2>
                      </div>
                      <span className="font-semibold text-[#9c642e]">{item.price}</span>
                    </div>
                    <p className="mt-5 text-lg leading-8 text-[#4c4033]">{item.description}</p>
                    <p className="mt-4 leading-7 text-[#594a3c]">{item.details}</p>
                  </div>
                </article>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
