import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import SectionLabel from "../components/SectionLabel";
import BorderGlow from "../components/BorderGlow";
import { imageAssets, menuGroups } from "../data";

export const metadata = {
  title: "Menu | Willow & Ember"
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#efe7d8] text-[#17120d]">
      <SiteHeader />
      <PageHero
        eyebrow="Seasonal Menu"
        title="Menu"
        copy="A complete look at brunch, dinner, dessert, cocktails, and cellar selections from the Willow & Ember kitchen."
        image={imageAssets.oysters}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <SectionLabel>Complete Menu</SectionLabel>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Designed like a dinner conversation: warm, seasonal, precise.
              </h2>
            </div>
            <p className="text-lg leading-8 text-[#4c4033]">
              Menus shift with market availability. The selections below represent the
              house style and current seasonal direction.
            </p>
          </div>

          <div className="mt-12 grid gap-7">
            {menuGroups.map((group) => (
              <BorderGlow
                key={group.title}
                className="rounded-[1.25rem]"
                backgroundColor="#f8f1e6"
                borderRadius={20}
                glowColor="38 78 72"
                glowRadius={34}
                colors={["#D6A66A", "#F8EFE1", "#9C642E"]}
                fillOpacity={0.16}
              >
                <section className="rounded-[1.25rem] bg-[#f8f1e6] p-6 sm:p-8">
                  <div className="grid gap-5 border-b border-[#cbbca6] pb-6 lg:grid-cols-[0.5fr_1fr]">
                    <div>
                      <h3 className="text-3xl font-semibold">{group.title}</h3>
                      <p className="mt-3 text-[#594a3c]">{group.intro}</p>
                    </div>
                    <div className="grid gap-5">
                      {group.items.map(([name, description, price]) => (
                        <div key={name} className="grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-5">
                          <div>
                            <h4 className="text-xl font-semibold">{name}</h4>
                            <p className="mt-1 leading-7 text-[#594a3c]">{description}</p>
                          </div>
                          <span className="font-semibold text-[#9c642e]">{price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
