
'use client'

import Image from "next/image";
import Link from "next/link";
import hamburgerIcon from "../../public/image/hamburger-svgrepo-com.png";
import { useState } from "react";

export default function MobileMenu() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Image
                onClick={() => setOpen(true)}
                src={hamburgerIcon}
                width={30}
                height={30}
                alt="Open menu"
                className="cursor-pointer"
            />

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

                    <Link href="/about" onClick={() => setOpen(false)}>
                        درباره ما
                    </Link>
                </nav>
            </div>
        </>
    );
}
