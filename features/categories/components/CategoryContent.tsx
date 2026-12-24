import NotFound from "@/app/not-found";
import { getCategoryBySlug } from "../services/categoryServices";
import { getProductsByCategoryId } from "@/features/products/services/productServices";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export  default async  function CategoryContent({ params }: Props) {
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
            <h2 className="mt-12 text-xl font-bold text-white md:text-2xl">
              محصولات {category?.title}
            </h2>
            {/*  show products with category */}
            {categoryProducts.length === 0 ? (
              <p className="mt-6 text-sm text-gray-300">
                محصولی برای این دسته‌بندی ثبت نشده است.
              </p>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryProducts.map((product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-sm border border-gray-800 bg-neutral-950"
                  >
                    <div className="relative h-56 w-full bg-[#141414]">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-4"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-white">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-gray-300">
                        {product.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      );
}