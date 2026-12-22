"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import companyImage from "../../public/image/category-imagejpg.jpg";
import useRevealOnScroll from "@/hooks/useRevealOnScroll";

type SuggestCategoryProps = {
  label?: string;
  title: string;
  description: string;
  href: string;
  image?: StaticImageData;
  imageAlt: string;
  /** When true, image is shown on the right side on desktop (lg+). */
  imageOnRight?: boolean;
};

export default function SuggestCategory({
  label = "دسته‌بندی پیشنهادی",
  title,
  description,
  href,
  image = companyImage,
  imageAlt,
  imageOnRight = false,
}: SuggestCategoryProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section className="bg-black py-16 md:py-24">
      <div
        ref={ref}
        className={`mx-auto flex w-11/12 flex-col items-center gap-10 transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none lg:gap-16 ${
          imageOnRight ? "lg:flex-row-reverse" : "lg:flex-row"
        } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
      >
        <div className="w-full lg:w-1/2">
          <p className="text-sm font-semibold text-red-600">{label}</p>
          <h2 className="mt-3 text-2xl font-bold leading-relaxed text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 text-sm leading-8 text-gray-300 md:text-base">
            {description}
          </p>

          <Link
            href={href}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-sm bg-red-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            مشاهده دسته‌بندی
          </Link>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-sm sm:h-96 lg:h-[520px] lg:w-1/2">
          <Image src={image} alt={imageAlt} fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
