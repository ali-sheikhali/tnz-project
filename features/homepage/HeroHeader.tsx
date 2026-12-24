"use client";

import Image from "next/image";
import { useState } from "react";
import heroImage1 from "../../public/image/heroHeader/hero-header.jpg";
import heroImage2 from "../../public/image/heroHeader/hero-header2.jpg";
import mainImage2 from "../../public/image/heroHeader/main-hero.jpg";
import Link from "next/link";

const slides = [mainImage2, heroImage2, heroImage1, heroImage2];

export default function HeroHeader() {
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  const handleSlideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-hero-content]")) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) {
      goTo(active - 1);
    } else {
      goTo(active + 1);
    }
  };

  return (
    <div
      className="relative h-148 cursor-pointer select-none overflow-hidden md:h-178.5"
      onClick={handleSlideClick}
      role="region"
      aria-label="Hero slider"
    >
      {slides.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== active}
        >
          <Image
            src={src}
            alt="Hero Image"
            fill
            priority={index === 0}
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-[#141414]" />

      <div className="pointer-events-none absolute inset-0 z-10 -mr-36 flex items-center sm:-mr-60 md:-mr-[450px] xl:-mr-[650px] 2xl:-mr-[750px] 3xl:-mr-[1150px]">
        <div
          data-hero-content
          className="pointer-events-auto mx-auto -mt-20 flex w-5/12 flex-col gap-10 md:w-4/12"
        >
          <h1 className="max-w-3xl text-2xl font-bold leading-relaxed text-white md:text-5xl">
            تنوعی از روانکارها برای هر نیاز صنعتی و حرکتی
          </h1>
          <p className="text-sm font-semibold leading-relaxed text-white md:text-base 2xl:text-xl">
            روان‌کننده‌های ایده‌میتسو (Idemitsu) انتخابِ نخستِ کارخانه‌های
            سازنده برای پر کردن اولیه سیستم‌های میلیون‌ها خودروی ژاپنی هستند که
            در سراسر جهان تولید می‌شوند.
          </p>
          <Link href="/category">
            <div className="h-12 w-40 flex justify-center items-center rounded-sm bg-gold font-bold text-black hover:bg-yellow-300">
              مشاهده محصولات
            </div>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            aria-label={`اسلاید ${index + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              goTo(index);
            }}
            className={`h-2.5 rounded-full transition-all ${
              index === active
                ? "w-8 bg-gold"
                : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
