"use client";
import useIsMobile from "@/hooks/useIsMobile";
import MobileMenu from "./MobileMenu";
import NavBarWideScreen from "./NavBarWideScreen";

export default function NavBarCheckScreen() {

  const isMobile = useIsMobile();

  return <div>{isMobile ? <MobileMenu /> : <NavBarWideScreen />}</div>;
}
