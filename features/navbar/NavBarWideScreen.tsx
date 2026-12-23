import Link from "next/link";

const navItems = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/category", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function NavBarWideScreen() {
  return (
    <div className="flex gap-10">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="relative pb-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:border-b-2 after:border-gold after:transition-all after:duration-300 hover:after:w-full"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
