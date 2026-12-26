import NotFound from "@/app/not-found";
import { getCategoryById } from "@/features/categories/services/categoryServices";
import type { ProductType } from "../types/productTypes";
import Image from "next/image";
import Link from "next/link";
import ProductDetailTabs from "./ProductDetailTabs";

type Props = {
  productDetail: ProductType | undefined;
};

export default function ProductDetailContent({ productDetail }: Props) {
  if (!productDetail) {
    return NotFound();
  }

  /* --------------------------- find product category --------------------------- */
  const category = getCategoryById(productDetail.categoryId);

  return (
    <section className="bg-black py-12 md:py-20">
      <div className="mx-auto w-11/12 max-w-6xl">
        {/* ------------------------------ breadcrumb ------------------------------ */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link
            href="/category"
            className="font-semibold text-gray-400 transition-colors hover:text-gold"
          >
            دسته‌بندی‌ها
          </Link>
          {category && (
            <>
              <span className="text-gray-600">/</span>
              <Link
                href={`/category/${category.slug}`}
                className="font-semibold text-gold transition-colors hover:text-yellow-300"
              >
                {category.title}
              </Link>
            </>
          )}
        </div>

        {/* ----------------------------- main product ----------------------------- */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-sm border border-gold/40 bg-[#141414] sm:h-96 md:h-[440px]">
            <div className="absolute inset-0 bg-gold/5 blur-3xl" />
            <Image
              src={productDetail.image}
              alt={productDetail.title}
              fill
              priority
              className="object-contain p-8"
            />
          </div>

          <div>
            {category && (
              <p className="text-sm font-semibold text-gold">
                {category.title}
              </p>
            )}
            <h1 className="mt-3 text-3xl font-bold leading-relaxed text-white md:text-5xl">
              {productDetail.title}
            </h1>
            <p className="mt-6 text-sm leading-8 text-gray-300 md:text-base">
              {productDetail.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={category ? `/category/${category.slug}` : "/category"}
                className="inline-flex h-12 items-center justify-center rounded-sm bg-gold px-7 text-sm font-bold text-black transition-colors hover:bg-yellow-300"
              >
                بازگشت به محصولات
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-gold px-7 text-sm font-bold text-gold transition-colors hover:bg-gold/10"
              >
                تماس با ما
              </Link>
            </div>
          </div>
        </div>

        {/* --------------- click-to-open tabs (desc / specs / files) --------------- */}
        <ProductDetailTabs
          description={productDetail.description}
          expandedDescription={productDetail.expandedDescription}
          specifications={productDetail.specifications}
          approvals={productDetail.approvals}
          downloads={productDetail.downloads}
        />

      </div>
    </section>
  );
}
