import NavBarCheckScreen from "@/features/navbar/NavBarCheckScreen";


export default function NavBar() {
  return (
    <nav className="w-full h-12 md:h-16 flex items-center bg-[#252525] text-white border-b-2 border-gold">
      <div className="w-11/12 mx-auto flex items-center">
          <NavBarCheckScreen />        
      </div>
    </nav>
  );
}
