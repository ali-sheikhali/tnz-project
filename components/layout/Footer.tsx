import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

const navLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/category", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];


export default function Footer() {
  return (
    <footer className="border-t border-gold bg-black text-white">
      <div className="mx-auto flex w-11/12 flex-col items-center gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <Image
            src="/image/logo.png"
            alt="لوگوی شرکت"
            width={140}
            height={56}
            className="h-14 w-auto object-contain"
          />
          <p className="text-sm text-gray-400">تأمین روغن‌ها و روان‌کننده‌های تخصصی</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-gray-300 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
            <SocialLinks />
        </div>
      </div>

      <div className="border-t border-gold py-4">
        <p className="mx-auto w-11/12 text-center text-xs text-gray-500">
          © 2027 تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
