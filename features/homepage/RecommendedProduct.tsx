import Image from "next/image";
import Link from "next/link";
import mockProduct from "../../public/image/mock-product.jpg";

const products = [
  {
    id: 1,
    name: "روغن موتور تمام‌سنتتیک",
    description: "حفاظت بالا در برابر سایش و عملکرد پایدار در دماهای مختلف.",
    image: mockProduct,
  },
  {
    id: 2,
    name: "روغن گیربکس اتوماتیک",
    description:
      "تعویض دنده نرم و روان با فرمولاسیون ویژه برای گیربکس‌های مدرن.",
    image: mockProduct,
  },
  {
    id: 3,
    name: "روغن هیدرولیک صنعتی",
    description:
      "مناسب برای تجهیزات صنعتی با مقاومت بالا در برابر فشار و حرارت.",
    image: mockProduct,
  },
  // {
  //   id: 4,
  //   name: "گریس چندمنظوره",
  //   description: "کاهش اصطکاک و افزایش عمر قطعات در شرایط کاری سخت.",
  //   image: mockProduct,
  // },
];

export default function RecommendedProduct() {
  return (
    <section className="relative z-10 mx-auto -mt-10 w-11/12 lg:w-8/12 rounded-md border border-black/50 shadow-xl bg-white py-6 md:py-10">
      <div className="mx-auto w-11/12">
        {/* Section Header */}
        {/* <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:w-5/12">
            <p className="w-full text-sm font-semibold text-gold">
              انتخاب کارشناسان
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white md:text-4xl">
              روغن سفارشی
            </h2>
          </div>

          <p className="w-full text-xs leading-7 text-gray-300 md:w-7/12 md:text-sm xl:text-base">
            ایدمیتسو IFG که توسط علاقه‌مندان سخت‌گیر به ویژه در مورد روغن موتور
            طراحی شده است، به لطف فناوری دقیق و سفارشی‌سازی‌شده، به شما امکان
            می‌دهد از حداکثر عملکرد موتور و لذت رانندگی فراتر از انتظار لذت
            ببرید.
          </p>
        </div> */}

        {/* Products Grid */}
        <div className="grid gap-10 md:gap-20 lg:gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-md border border-black bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-lg"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#adadad]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-1 flex-col p-4 md:p-5">
                <h3 className="text-base font-bold text-black md:text-lg">
                  {product.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-7 text-gray-800">
                  {product.description}
                </p>

                <Link
                  href="/"
                  className="mt-5 inline-flex w-fit items-center text-sm font-semibold text-black transition-colors duration-300 "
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
      </div>
    </section>
  );
}
