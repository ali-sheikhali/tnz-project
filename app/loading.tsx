import CompanyLogo from "@/components/layout/CompanyLogo";

export default function Loading() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center overflow-hidden bg-black px-4 py-20">
      <div className="flex w-11/12 max-w-md flex-col items-center text-center">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold border-r-gold/40 [animation-duration:2.4s]" />
          <div className="absolute inset-3 rounded-full border border-gold/20" />
          <div className="absolute inset-0 rounded-full bg-gold/10 blur-2xl" />
          <CompanyLogo className="relative h-12 w-auto object-contain" />
        </div>

        <p className="mt-8 text-lg font-bold text-white md:text-xl">
          در حال بارگذاری...
        </p>
        <p className="mt-2 text-sm text-gray-400">لحظه‌ای صبر کنید</p>

        <div className="relative mt-6 h-1 w-56 overflow-hidden rounded-full bg-gold/15">
          <div className="loading-shimmer absolute inset-y-0 w-1/2 rounded-full bg-linear-to-l from-transparent via-gold to-transparent" />
        </div>
      </div>
    </section>
  );
}
