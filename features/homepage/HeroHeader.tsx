import Image from "next/image";
import heroImage from "../../public/image/heroHeader/hero-header.jpg";

export default function HeroHeader() {
  return (
    <div className="relative h-148 md:h-178.5">
      <Image
        src={heroImage}
        alt="Hero Image"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 z-10 flex items-center -mr-36 
      sm:-mr-60 md:-mr-[450px] xl:-mr-[650px] 2xl:-mr-[750px] 3xl:-mr-[1150px]">
        <div className=" flex flex-col gap-10 mx-auto w-5/12 md:w-4/12 -mt-20">
          <h1 className="max-w-3xl text-2xl md:text-3xl font-bold leading-relaxed text-white md:text-5xl">
            مورد اعتماد تولیدکنندگان تجهیزات اصلی (OEM) برای بیش از ۶۵ سال.
          </h1>
          <p className="font-semibold text-sm 2xl:text-xl md:text-base leading-relaxed text-white">
            روان‌کننده‌های ایده‌میتسو (Idemitsu) انتخابِ نخستِ کارخانه‌های
            سازنده برای پر کردن اولیه سیستم‌های میلیون‌ها خودروی ژاپنی هستند که
            در سراسر جهان تولید می‌شوند.
          </p>
          <button className="w-40 h-16 rounded-sm bg-red-600 text-white text-bold hover:bg-red-700">
            مشاهده محصولات
          </button>
        </div>
      </div>
    </div>
  );
}
