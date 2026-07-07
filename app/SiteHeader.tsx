"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  ["Home", "/"],
  ["Menu", "/menu"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Events", "/events"],
  ["Contact", "/contact"]
];

export default function SiteHeader() {
  const [isFloating, setIsFloating] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateHeader = () => {
      setIsFloating(window.scrollY > window.innerHeight * 0.72);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isFloating
          ? "border-b border-[#f6ead6]/18 bg-[#17120d]/72 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          : "border-b border-[#f6ead6]/10 bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#fff7ea] transition hover:text-[#d6a66a]"
        >
          <span className="grid size-7 place-items-center rounded-full border border-[#f6ead6]/45 text-[10px] tracking-normal transition group-hover:border-[#d6a66a] group-hover:bg-[#d6a66a] group-hover:text-[#17120d]">
            W
          </span>
          Willow Ember
        </Link>
        <div className="hidden items-center gap-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f6ead6]/74 lg:flex">
          {navItems.map(([label, href]) => (
            <NavLink key={href} href={href} active={pathname === href}>
              {label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            className="hidden text-[11px] font-bold uppercase tracking-[0.22em] text-[#f6ead6]/74 transition hover:text-[#d6a66a] sm:inline-flex"
            href="mailto:reservations@willowember.example"
          >
            Contact
          </a>
          <Link
            className="rounded-full border border-[#f6ead6]/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f6ead6] transition hover:border-[#d6a66a] hover:bg-[#d6a66a] hover:text-[#16120d]"
            href="/reservations"
          >
            Reserve
          </Link>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, children, active }: { href: string; children: ReactNode; active: boolean }) {
  return (
    <Link
      className={`border-b pb-2 transition hover:border-[#d6a66a] hover:text-[#d6a66a] ${
        active ? "border-[#d6a66a] text-[#f6ead6]" : "border-transparent"
      }`}
      href={href}
    >
      {children}
    </Link>
  );
}
