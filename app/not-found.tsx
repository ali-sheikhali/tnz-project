import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-black px-4 py-16">
      <div className="mx-auto flex w-11/12 max-w-lg flex-col items-center text-center">
        <p className="text-7xl font-bold text-red-600 md:text-9xl">۴۰۴</p>
        <h1 className="mt-4 text-2xl font-bold text-white md:text-4xl">
          این صفحه وجود ندارد
        </h1>
        <p className="mt-4 text-sm leading-7 text-gray-300 md:text-base">
          آدرسی که وارد کرده‌اید پیدا نشد یا ممکن است حذف شده باشد. می‌توانید
          به صفحه اصلی بازگردید.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-sm bg-red-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-red-700"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </section>
  );
}
