import HeroHeader from "@/features/homepage/HeroHeader";
import RecommendedProduct from "@/features/homepage/RecommendedProduct";
import AboutCompany from "@/features/homepage/AboutCompany";
import SuggestCategory from "@/features/homepage/SuggestCategory";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

export default function Home() {
  return (
    <main>
      <div className="bg-[#e6e7e8] pb-16 md:pb-24">
        <HeroHeader />
        <RecommendedProduct />
      </div>
      <ScrollToTopButton />
      <AboutCompany />
      <SuggestCategory
        title="روغن دریایی"
        description="روغن‌های دریایی مخصوص موتورهای قایق و تجهیزات دریایی، با فرمولاسیون مقاوم در برابر رطوبت و خوردگی. این محصولات محافظت مطمئنی برای موتور در شرایط سخت کاری فراهم می‌کنند و به افزایش عمر و عملکرد بهینه تجهیزات کمک می‌کنند."
        href="/category/sea-oil"
        imageAlt="روغن دریایی"
        imageOnRight
      />
      <SuggestCategory
        title="روغن صنعتی"
        description="روغن‌های صنعتی باکیفیت برای انواع ماشین‌آلات و خطوط تولید. این محصولات با کاهش اصطکاک و سایش، به عملکرد روان‌تر تجهیزات و کاهش هزینه‌های نگهداری کمک می‌کنند."
        href="/category/industrial-oil"
        imageAlt="روغن صنعتی"
        imageOnRight={false}
      />
    </main>
  );
}
