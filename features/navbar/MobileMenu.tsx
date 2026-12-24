"use client";

import Link from "next/link";
import { useState } from "react";
import logoImage from "@/public/image/Logoweb-13 .png";
import CompanyLogo from "@/components/layout/CompanyLogo";

const navItems = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/category", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex flex-col justify-center items-center gap-1.5 cursor-pointer"
      >
        <span className="w-7 h-0.5 bg-white rounded-full"></span>
        <span className="w-7 h-0.5 bg-white rounded-full"></span>
        <span className="w-7 h-0.5 bg-white rounded-full"></span>
      </button>

      {/* Sidebar */}
      <div
        className={`
                    fixed inset-0 z-50 bg-black
                    transition-transform duration-300 ease-in-out
                    ${open ? "translate-x-0" : "translate-x-full"}
                `}
      >
        <div className="flex justify-between items-center p-5">
          <Link href="/">
            <CompanyLogo />
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="text-3xl text-white cursor-pointer"
          >
            &times;
          </button>
        </div>

        <nav className="flex flex-col items-center text-white gap-6 p-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="relative pb-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:border-b-2 after:border-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
