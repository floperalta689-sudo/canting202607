import Link from "next/link";
import { restaurantInfo } from "../data";

const footerLinks = [
  ["Menu", "/menu"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Reservations", "/reservations"],
  ["Events", "/events"],
  ["Contact", "/contact"]
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#0f0c09] px-5 py-12 text-[#f8efe1] sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#f6ead6]/12 pt-10 lg:grid-cols-[1fr_1.2fr_0.8fr]">
        <div>
          <h2 className="text-3xl font-semibold">{restaurantInfo.name}</h2>
          <p className="mt-3 max-w-md text-[#f7ead4]/72">{restaurantInfo.address}</p>
        </div>

        <nav className="grid grid-cols-2 gap-3 text-sm text-[#f7ead4]/72 sm:grid-cols-3">
          {footerLinks.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-[#d6a66a]">
              {label}
            </Link>
          ))}
        </nav>

        <div className="grid gap-3 text-sm text-[#f7ead4]/72">
          <a href={`mailto:${restaurantInfo.email}`} className="transition hover:text-[#d6a66a]">
            {restaurantInfo.email}
          </a>
          <a href="tel:+15035550182" className="transition hover:text-[#d6a66a]">
            {restaurantInfo.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
