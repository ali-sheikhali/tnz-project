import Link from "next/link";

export default function NavBarWideScreen() {
  return (
    <div className="flex gap-10">
      <Link href="/">صفحه اصلی</Link>
      <Link href="/category">دسته بندی محصولات</Link>
      <Link href="/about">درباره ما</Link>
      <Link href="/contact">تماس با ما</Link>
    </div>
  );
}
