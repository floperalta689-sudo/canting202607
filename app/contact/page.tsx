import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import SectionLabel from "../components/SectionLabel";
import { imageAssets, restaurantInfo } from "../data";

export const metadata = {
  title: "Contact | Willow & Ember"
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#efe7d8] text-[#17120d]">
      <SiteHeader />
      <PageHero
        eyebrow="Contact"
        title="Visit Us"
        copy="Find us in Portland for dinner, weekend brunch, cocktails, and private events."
        image={imageAssets.bar}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionLabel>Details</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Address, hours, parking, and directions.
            </h2>
            <div className="mt-8 grid gap-5 text-lg leading-8 text-[#4c4033]">
              <p><strong className="text-[#17120d]">Address:</strong> {restaurantInfo.address}</p>
              <p><strong className="text-[#17120d]">Phone:</strong> {restaurantInfo.phone}</p>
              <p><strong className="text-[#17120d]">Email:</strong> {restaurantInfo.email}</p>
              <p><strong className="text-[#17120d]">Hours:</strong> {restaurantInfo.hours.join(" | ")}</p>
              <p><strong className="text-[#17120d]">Parking:</strong> Valet Friday and Saturday evenings. Street parking and nearby garage access on Maple and 13th.</p>
              <p><strong className="text-[#17120d]">Transit:</strong> Two blocks from the Portland Streetcar and six minutes from downtown hotels.</p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid min-h-80 place-items-center border border-[#cbbca6] bg-[#17120d] text-center text-[#f8efe1]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#d6a66a]">Map Placeholder</p>
                <p className="mt-4 text-xl">1287 Maple Street, Portland</p>
              </div>
            </div>
            <form className="grid gap-4 border border-[#cbbca6] bg-[#f8f1e6] p-6">
              <input placeholder="Name" className="min-h-12 border border-[#cbbca6] bg-[#efe7d8] px-4 outline-none focus:border-[#9c642e]" />
              <input placeholder="Email" type="email" className="min-h-12 border border-[#cbbca6] bg-[#efe7d8] px-4 outline-none focus:border-[#9c642e]" />
              <textarea placeholder="Message" rows={5} className="border border-[#cbbca6] bg-[#efe7d8] px-4 py-3 outline-none focus:border-[#9c642e]" />
              <button type="button" className="rounded-full bg-[#d6a66a] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#17120d] transition hover:bg-[#17120d] hover:text-[#f8efe1]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
