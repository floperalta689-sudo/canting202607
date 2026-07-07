import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
};

export default function PageHero({ eyebrow, title, copy, image }: PageHeroProps) {
  return (
    <section className="relative min-h-[62vh] overflow-hidden bg-[#15120d] px-5 pb-14 pt-32 text-[#f8efe1] sm:px-8 lg:px-10">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,10,7,0.92),rgba(14,10,7,0.58),rgba(14,10,7,0.32))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,7,0.25),#15120d_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[calc(62vh-11.5rem)] max-w-7xl items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.42em] text-[#d6a66a]">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-5xl font-black uppercase leading-[0.88] text-[#fff7ea] sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f7ead4]/82">{copy}</p>
        </div>
      </div>
    </section>
  );
}
