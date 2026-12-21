"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import companyImage from "../../public/image/company-pic.jpg";

export default function AboutCompany() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-gray-50 py-16 md:py-24">
      <div
        className={`mx-auto flex w-11/12 flex-col items-center gap-10 transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none lg:flex-row lg:gap-16 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <div className="w-full lg:w-1/2">
          <p className="text-sm font-semibold text-red-600">درباره شرکت</p>
          <h2 className="mt-3 text-2xl font-bold leading-relaxed text-gray-900 md:text-4xl">
            پیشرو در تأمین روغن‌ها و روان‌کننده‌های صنعتی و خودرویی
          </h2>
          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            شرکت ما با تکیه بر سال‌ها تجربه و همکاری با برندهای معتبر جهانی،
            مجموعه‌ای کامل از روان‌کننده‌ها و روغن‌های تخصصی را برای صنایع،
            کارخانجات و خودروها فراهم می‌کند. هدف ما ارائه محصولاتی با کیفیت
            بالا، عملکرد مطمئن و مطابق با نیازهای واقعی مشتریان است.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="border-r-4 border-red-600 pr-4">
              <p className="text-2xl font-bold text-gray-900 md:text-3xl">+۶۵</p>
              <p className="mt-1 text-sm text-gray-600">سال تجربه و اعتماد</p>
            </div>
            <div className="border-r-4 border-red-600 pr-4">
              <p className="text-2xl font-bold text-gray-900 md:text-3xl">+۱۰۰</p>
              <p className="mt-1 text-sm text-gray-600">محصول متنوع</p>
            </div>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-sm bg-red-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            بیشتر درباره ما
          </Link>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-sm sm:h-96 lg:h-[520px] lg:w-1/2">
          <Image
            src={companyImage}
            alt="تصویر شرکت"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
