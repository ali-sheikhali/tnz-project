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
  {
    id: 4,
    name: "گریس چندمنظوره",
    description: "کاهش اصطکاک و افزایش عمر قطعات در شرایط کاری سخت.",
    image: mockProduct,
  },
];

export default function RecommendedProduct() {
  return (
    <section className="bg-white py-5 md:py-10 border border-gray-400 w-11/12 mx-auto -mt-10 z-10 relative rounded-md">
      <div className="mx-auto w-11/12">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-5/12">
            <p className="text-sm font-semibold text-red-600 w-full">
              انتخاب کارشناسان
            </p>
            <h2 className="mt-2 text-sm font-bold text-gray-900 md:text-4xl">
                 روغنی سفارشی 
            </h2>
          </div>
          <p className="w-7/12 text-[12px] md:text-md xl:text-xl transition-colors">
            ایدمیتسو IFG که توسط علاقه‌مندان سخت‌گیر به ویژه در مورد روغن موتور
            طراحی شده است، به لطف فناوری دقیق و سفارشی‌سازی‌شده، به شما امکان
            می‌دهد از حداکثر عملکرد موتور و لذت رانندگی فراتر از انتظار لذت
            ببرید.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-sm border border-gray-200 bg-gray-100 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-gray-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {product.description}
                </p>
                <Link
                  href="/"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
                >
                  مشاهده محصول
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
