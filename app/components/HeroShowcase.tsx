"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const cylinderCards = [
  {
    eyebrow: "Steak",
    title: "Ember-Grilled Ribeye",
    href: "/menu/category/mains",
    image: "/images/menu/signatures/ember-grilled-ribeye.jpg"
  },
  {
    eyebrow: "Burger",
    title: "Maple Bacon Hearth Burger",
    href: "/menu/category/mains",
    image: "/images/menu/signatures/maple-bacon-hearth-burger.jpg"
  },
  {
    eyebrow: "Seafood",
    title: "Cedar Plank Salmon",
    href: "/menu/category/mains",
    image: "/images/menu/signatures/cedar-plank-salmon.jpg"
  },
  {
    eyebrow: "Pasta",
    title: "Wild Mushroom Campanelle",
    href: "/menu/category/mains",
    image: "/images/menu/signatures/wild-mushroom-campanelle.jpg"
  },
  {
    eyebrow: "Salad",
    title: "Charred Beet & Goat Cheese Salad",
    href: "/menu/category/starters",
    image: "/images/menu/signatures/charred-beet-goat-cheese-salad.jpg"
  },
  {
    eyebrow: "Soup",
    title: "Smoked Corn Chowder",
    href: "/menu/category/starters",
    image: "/images/menu/signatures/smoked-corn-chowder.jpg"
  },
  {
    eyebrow: "Dessert",
    title: "Bourbon Pecan Sundae",
    href: "/menu/category/desserts",
    image: "/images/menu/signatures/bourbon-pecan-sundae.jpg"
  },
  {
    eyebrow: "Cocktail",
    title: "The Ember Old Fashioned",
    href: "/menu/category/cocktails",
    image: "/images/menu/signatures/ember-old-fashioned.jpg"
  }
];

export default function HeroShowcase() {
  const cylinderRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const angle = 360 / cylinderCards.length;

  const scrollCards = (direction: -1 | 1) => {
    setRotation((value) => value + direction * angle);
  };

  return (
    <div className="min-w-0 lg:self-end">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#f6ead6]/80">
          Featured Plates
        </p>
        <div className="hidden items-center gap-3 sm:flex">
          <button
            type="button"
            aria-label="Previous featured plate"
            onClick={() => scrollCards(-1)}
            className="grid size-11 place-items-center rounded-full border border-[#f6ead6]/28 text-[#f6ead6] transition hover:border-[#d6a66a] hover:bg-[#d6a66a] hover:text-[#17120d]"
          >
            &lt;
          </button>
          <button
            type="button"
            aria-label="Next featured plate"
            onClick={() => scrollCards(1)}
            className="grid size-11 place-items-center rounded-full border border-[#f6ead6]/28 text-[#f6ead6] transition hover:border-[#d6a66a] hover:bg-[#d6a66a] hover:text-[#17120d]"
          >
            &gt;
          </button>
        </div>
      </div>

      <div
        ref={cylinderRef}
        className="relative h-[25rem] overflow-hidden rounded-[1.75rem] border border-[#f6ead6]/16 bg-[#f6ead6]/6 shadow-[0_28px_90px_rgba(0,0,0,0.28)] backdrop-blur-[2px] [perspective:1100px]"
        onWheel={(event) => {
          event.preventDefault();
          setRotation((value) => value - event.deltaY * 0.16);
        }}
      >
        <div className="pointer-events-none absolute inset-x-10 top-8 h-16 rounded-[50%] border border-[#f6ead6]/22 bg-[#f8efe1]/4" />
        <div className="pointer-events-none absolute inset-x-10 bottom-8 h-16 rounded-[50%] border border-[#f6ead6]/14 bg-[#17120d]/10" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d6a66a]/18 bg-[#f8efe1]/5 shadow-[inset_0_0_55px_rgba(248,239,225,0.08)]" />
        <div
          className="absolute left-1/2 top-1/2 h-72 w-44 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out [transform-style:preserve-3d] sm:w-52"
          style={{ transform: `translate(-50%, -50%) rotateX(-7deg) rotateY(${rotation}deg)` }}
        >
          {cylinderCards.map((card, index) => (
            <a
              key={card.title}
              href={card.href}
              className="group absolute left-1/2 top-1/2 block h-64 w-40 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.2rem] border border-[#f6ead6]/22 bg-[#17120d]/72 shadow-[0_22px_70px_rgba(0,0,0,0.42)] transition hover:border-[#d6a66a] sm:w-48"
              style={{
                transform: `translate(-50%, -50%) rotateY(${index * angle}deg) translateZ(260px)`
              }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="208px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#130f0b]/92 via-[#130f0b]/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d6a66a]">
                  {card.eyebrow}
                </p>
                <h2 className="mt-2 text-lg font-black uppercase leading-none text-[#fff7ea]">
                  {card.title}
                </h2>
              </div>
            </a>
          ))}
        </div>
        <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold uppercase tracking-[0.24em] text-[#f6ead6]/58">
          Scroll over the cylinder
        </p>
      </div>
      <div className="mt-1 flex items-center gap-4">
        <span className="h-px flex-1 bg-[#f6ead6]/22" />
        <a
          href="#signature-dishes"
          className="text-xs font-bold uppercase tracking-[0.24em] text-[#d6a66a] hover:text-[#f8efe1]"
          >
          View signature dishes
        </a>
      </div>
    </div>
  );
}
