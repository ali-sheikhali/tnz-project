import SocialLinks from "@/components/layout/SocialLinks";

export const metadata = {
  title: "تماس با ما",
};

// TODO: replace with the real company address and coordinates
const companyLocation = {
  address: "تهران، خیابان_example، پلاک ۱۲",
  lat: 35.695,
  lng: 51.4,
};

const contactInfo = [
  { label: "تلفن", value: "۰۲۱-۱۲۳۴۵۶۷۸", href: "tel:02112345678" },
  { label: "ایمیل", value: "info@example.com", href: "mailto:info@example.com" },
  { label: "آدرس", value: companyLocation.address },
];

export default function ContactPage() {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto w-11/12">
        <p className="text-sm font-semibold text-red-600">تماس با ما</p>
        <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
          در ارتباط باشید
        </h1>
        <p className="mt-4 text-sm leading-8 text-gray-300 md:text-base">
          برای مشاوره، سفارش یا کسب اطلاعات بیشتر می‌توانید از یکی از روش‌های
          زیر با ما تماس بگیرید.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="rounded-sm border border-gray-800 bg-neutral-950 p-6"
            >
              <p className="text-sm font-semibold text-red-600">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-3 block text-sm text-white transition-colors hover:text-red-500"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-3 text-sm text-white">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-white md:text-2xl">موقعیت ما</h2>
          <p className="mt-2 text-sm text-gray-300">{companyLocation.address}</p>
          <div className="mt-5 overflow-hidden rounded-sm border border-gray-800 bg-neutral-950">
            <iframe
              title="نقشه موقعیت شرکت"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${companyLocation.lng - 0.015}%2C${companyLocation.lat - 0.01}%2C${companyLocation.lng + 0.015}%2C${companyLocation.lat + 0.01}&layer=mapnik&marker=${companyLocation.lat}%2C${companyLocation.lng}`}
              className="h-72 w-full border-0 md:h-96"
              loading="lazy"
            />
          </div>
          <a
            href={`https://www.openstreetmap.org/?mlat=${companyLocation.lat}&mlon=${companyLocation.lng}#map=15/${companyLocation.lat}/${companyLocation.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-red-600 transition-colors hover:text-red-500"
          >
            مشاهده در نقشه
          </a>
        </div>

        <div className="mt-10 rounded-sm border border-gray-800 bg-neutral-950 p-6 md:p-8">
          <h2 className="text-xl font-bold text-white md:text-2xl">
            ما را در شبکه‌های اجتماعی دنبال کنید
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            برای آشنایی با محصولات و اخبار جدید، با ما در ارتباط باشید.
          </p>
          <SocialLinks className="mt-6 flex flex-wrap items-center gap-4" />
        </div>
      </div>
    </section>
  );
}
