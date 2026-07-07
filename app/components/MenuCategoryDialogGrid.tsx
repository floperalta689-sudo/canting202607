"use client";

import Image from "next/image";
import Link from "next/link";

type MenuCategory = {
  href: string;
  name: string;
  detail: string;
  image: string;
};

export default function MenuCategoryDialogGrid({ categories }: { categories: MenuCategory[] }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category.name}
          href={`/menu/category/${category.href.replace("#", "")}`}
          className="group overflow-hidden border border-[#cbbca6] bg-[#f8f1e6] text-left transition hover:-translate-y-1 hover:border-[#9c642e] hover:shadow-[0_18px_50px_rgba(43,31,20,0.12)]"
        >
          <div className="relative h-44 overflow-hidden">
            <Image
              src={category.image}
              alt={`${category.name} menu category`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-5">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#9c642e]">
              Browse
            </span>
            <h3 className="mt-3 text-2xl font-semibold">{category.name}</h3>
            <p className="mt-3 text-sm leading-6 text-[#594a3c]">{category.detail}</p>
            <span className="mt-5 inline-flex text-sm font-bold text-[#9c642e] group-hover:text-[#17120d]">
              Open page
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
