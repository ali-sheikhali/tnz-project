import Image from "next/image";
import logo from "../../public/image/Logoweb-13 .png";
import Link from "next/link";

export default function CompanyLogo({
  className = "h-10 w-auto object-cover",
}: {
  className?: string;
}) {
  return (
    <>
      <Link href="/">
        <Image
          src={logo}
          alt="logo COMPANY"
          width={160}
          height={60}
          className={className}
          priority
        />
      </Link>
    </>
  );
}
