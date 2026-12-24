import Image from "next/image";
import mainImage2 from "../../public/image/heroHeader/MainBanner_horse.jpg";
import mainImage1 from "../../public/image/heroHeader/MainBanner_horse_mob.jpg";

export default function HeroHeader() {
  return (
    <div className="relative h-148 select-none overflow-hidden md:h-178.5 2xl:h-[810px]">
      <div className="hidden sm:block">
        <Image
          src={mainImage2}
          alt="Hero Image"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="sm:hidden">
        <Image
          src={mainImage1}
          alt="Hero Image"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 " />
      {/* <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-[#141414]" /> */}

      {/* <div className="pointer-events-none absolute inset-0 z-10 -mr-36 flex items-center sm:-mr-60 md:-mr-[450px] xl:-mr-[650px] 2xl:-mr-[750px] 3xl:-mr-[1150px]">
        <div
          data-hero-content
          className="pointer-events-auto mx-auto -mt-20 flex w-4/12 flex-col gap-5 text-black lg:gap-10 md:w-4/12 lg:w-3/12"
        >
          <h1 className="max-w-2xl text-2xl font-bold leading-relaxed lg:text-5xl">
            تنوعی از روانکارها برای هر نیاز صنعتی و حرکتی
          </h1>
          <p className="text-sm font-semibold leading-relaxed md:text-base 2xl:text-xl">
            مجموعه‌ای متنوع از روانکارهای خودرویی، دریایی، صنعتی و موتورسیکلت، برای پاسخ‌گویی به نیازهای گوناگون شما.
          </p>
          <Link href="/category">
            <div className="flex h-12 w-40 items-center justify-center rounded-sm bg-gold font-bold text-black hover:bg-yellow-300">
              مشاهده محصولات
            </div>
          </Link>
        </div>
      </div> */}
    </div>
  );
}
