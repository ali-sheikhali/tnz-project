"use client";
import useIsMobile from "@/hooks/useIsMobile";
import MobileMenu from "./MobileMenu";
import NavBarWideScreen from "./NavBarWideScreen";
import { useEffect } from "react";

export default function NavBarCheckScreen() {
  useEffect(() => {
    console.log("Window width:", window.innerWidth);

    console.log(
      "Mobile:",
      window.matchMedia("(max-width: 767px)").matches
    );
  }, []);
  const isMobile = useIsMobile();

  return <div>{isMobile ? <MobileMenu /> : <NavBarWideScreen />}</div>;
}
