import Link from "next/link";

export default function NavBarWideScreen() {
  return (
    <div className="flex gap-2 text-black">
      <Link href="/">صفحه اصلی</Link>
      <Link href="/">محصولات</Link>
      <Link href="/about">درباره ما</Link>
    </div>
  );
}
