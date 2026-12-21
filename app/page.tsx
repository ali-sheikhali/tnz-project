import HeroHeader from "@/features/homepage/HeroHeader";
import RecommendedProduct from "@/features/homepage/RecommendedProduct";
import AboutCompany from "@/features/homepage/AboutCompany";

export default function Home() {
  return (
    <main>
      <HeroHeader />
      <RecommendedProduct />
      <AboutCompany />
    </main>
  );
}
