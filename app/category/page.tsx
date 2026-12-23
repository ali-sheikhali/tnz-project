import Image from "next/image";
import Link from "next/link";
import categoryImage from "../../public/image/category-image1.jpg";

export const metadata = {
  title: "دسته‌بندی محصولات",
}

const categories = [
  { name: "روغن موتور", href: "/category/engine-oil" },
  { name: "روغن گیربکس", href: "/category/gear-oil" },
  { name: "روغن صنعتی", href: "/category/industrial-oil" },
  { name: "روغن دریایی", href: "/category/sea-oil" },
];

export default function CategoryPage() {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto w-11/12">
        <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
          دسته‌بندی محصولات
        </h1>

        <div className="mt-10 flex flex-col gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative block h-56 w-full overflow-hidden rounded-sm sm:h-72 md:h-80"
            >
              <Image
                src={categoryImage}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-white md:text-4xl">
                  {category.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
