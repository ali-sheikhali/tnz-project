import type { Metadata } from "next";
import {
  getAllCategories,
  getCategoryBySlug,
} from "@/features/categories/services/categoryServices";
import { Suspense } from "react";
import CategoryContent from "@/features/categories/components/CategoryContent";
import Loading from "@/app/loading";

type Props = {
  params: Promise<{ slug: string }>;
};

/* ------------------------ meta data section for SEO ----------------------- */
export function generateStaticParams() {
  return getAllCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  return { title: category ? category.title : "دسته‌بندی پیدا نشد" };
}


/* -------------------------------------------------------------------------- */
/*                         show product with category                         */
/* -------------------------------------------------------------------------- */
export default async function CategoryProductsPage({ params }: Props) {

  return (
    <section>
       <Suspense fallback={<p><Loading /></p>}>
      <CategoryContent params={params} />
    </Suspense>
    </section>
  );
}
