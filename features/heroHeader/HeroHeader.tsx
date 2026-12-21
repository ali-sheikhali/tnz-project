import Image from "next/image";
import heroImage from "../../public/image/heroHeader/hero-header.jpg";

export default function HeroHeader() {
    return (
        <div className="h-148 md:h-178.5 relative">
            <Image
                src={heroImage}
                alt="Hero Image"
                className="w-full h-full object-cover"
            />
            <h1>
                مورد اعتماد تولیدکنندگان تجهیزات اصلی (OEM) برای بیش از ۶۵ سال.
            </h1>
            <div className="absolute inset-0 bg-black/40" />
        </div>
    );
}