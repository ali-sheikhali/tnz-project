import Image from "next/image";
import Link from "next/link";
import companyImage from "../../public/image/company-pic.jpg";

export const metadata = {
  title: "درباره ما",
};

export default function AboutUsPage() {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto flex w-11/12 flex-col items-center gap-10 lg:flex-row lg:gap-16">
        <div className="w-full lg:w-1/2">
          <p className="text-sm font-semibold text-red-600">درباره ما</p>
          <h1 className="mt-3 text-3xl font-bold leading-relaxed text-white md:text-5xl">
            با بیش از ۶۵ سال تجربه در کنار صنعت و خودرو
          </h1>
          <p className="mt-6 text-sm leading-8 text-gray-300 md:text-base">
            ما تأمین‌کننده روغن‌ها و روان‌کننده‌های باکیفیت برای کارخانه‌ها،
            صنایع و خودروها هستیم. هدف ما ارائه محصولاتی است که عملکرد مطمئن،
            دوام بالا و محافظت مناسب را برای تجهیزات شما فراهم کنند.
          </p>
          <p className="mt-4 text-sm leading-8 text-gray-300 md:text-base">
            با همکاری برندهای معتبر جهانی و تیمی متخصص، تلاش می‌کنیم بهترین
            راهکارها را برای نیازهای مختلف مشتریان ارائه دهیم.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="border-r-4 border-red-600 pr-4">
              <p className="text-2xl font-bold text-white md:text-3xl">+۶۵</p>
              <p className="mt-1 text-sm text-gray-300">سال تجربه</p>
            </div>
            <div className="border-r-4 border-red-600 pr-4">
              <p className="text-2xl font-bold text-white md:text-3xl">+۱۰۰</p>
              <p className="mt-1 text-sm text-gray-300">محصول متنوع</p>
            </div>
          </div>

          <Link
            href="/contact"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-sm bg-red-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            تماس با ما
          </Link>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-sm sm:h-96 lg:h-[520px] lg:w-1/2">
          <Image
            src={companyImage}
            alt="درباره شرکت"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
