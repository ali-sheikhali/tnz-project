import NotFound from "@/app/not-found";
import { getCategoryBySlug } from "../services/categoryServices";
import { getProductsByCategoryId } from "@/features/products/services/productServices";
import Image from "next/image";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryContent({ params }: Props) {
  /* ------------------------- get category with slug ------------------------- */
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return NotFound();
  }

  /* ---------------------- get product with category id ---------------------- */
  const categoryProducts = getProductsByCategoryId(category.id);

  return (
    <section className="bg-black pb-10 lg:pb-20">
      <div className="mx-auto w-11/12">
        {/* category title */}
        <h2 className="mt-12 text-xl font-bold text-gold md:text-2xl">
          محصولات {category?.title}
        </h2>
        {/*  show products with category */}
        {categoryProducts.length === 0 ? (
          <p className="mt-6 text-sm text-gray-300">
            محصولی برای این دسته‌بندی ثبت نشده است.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-gray-800 bg-neutral-950 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#141414]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-white">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-xs leading-7 text-gray-400">
                    {product.description}
                  </p>
                  <Link
                    href={`/products/${product.id}`}
                    className="mt-auto inline-flex w-fit items-center pt-5 text-sm font-semibold text-gold transition-colors duration-300 hover:text-gold/70"
                  >
                    مشاهده محصول
                    <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-1">
                      ←
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
