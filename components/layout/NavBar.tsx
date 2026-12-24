import NavBarCheckScreen from "@/features/navbar/NavBarCheckScreen";
import CompanyLogo from "./CompanyLogo";

export default function NavBar() {
  return (
    <nav className="w-full h-12 md:h-16 flex items-center bg-[#252525] text-white border-b-2 border-gold">
      <div className="w-11/12 mx-auto flex items-center justify-between gap-4">
        <NavBarCheckScreen />
        <CompanyLogo className="h-9 w-auto object-contain md:h-12" />
      </div>
    </nav>
  );
}
