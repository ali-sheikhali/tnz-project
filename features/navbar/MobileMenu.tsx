"use client";

import Image from "next/image";
import Link from "next/link";
import hamburgerIcon from "../../public/image/hamburger-svgrepo-com.png";
import { useState } from "react";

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
          <h2 className="text-xl font-bold text-white">Logo</h2>

          <button
            onClick={() => setOpen(false)}
            className="text-3xl text-white cursor-pointer"
          >
            &times;
          </button>
        </div>

        <nav className="flex flex-col items-center text-white gap-6 p-5">
          <Link href="/" onClick={() => setOpen(false)}>
            صفحه اصلی
          </Link>

          <Link href="/category" onClick={() => setOpen(false)}>
            محصولات
          </Link>

          <Link href="/about" onClick={() => setOpen(false)}>
            درباره ما
          </Link>

          <Link href="/contact" onClick={() => setOpen(false)}>
            تماس با ما
          </Link>
        </nav>
      </div>
    </>
  );
}
