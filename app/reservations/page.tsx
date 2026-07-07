import SiteHeader from "../SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PageHero from "../components/PageHero";
import SectionLabel from "../components/SectionLabel";
import { imageAssets } from "../data";
import ReservationForm from "./ReservationForm";

export const metadata = {
  title: "Reservations | Willow & Ember"
};

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-[#efe7d8] text-[#17120d]">
      <SiteHeader />
      <PageHero
        eyebrow="Reservations"
        title="Book a Table"
        copy="Join us for brunch, dinner, cocktails, or a private celebration."
        image={imageAssets.hero}
      />
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel>Reserve</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Tell us when you would like to dine.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#4c4033]">
              This form simulates a request. A production site can later connect it to
              your booking provider or backend.
            </p>
          </div>
          <ReservationForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
