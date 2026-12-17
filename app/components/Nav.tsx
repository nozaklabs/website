"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Fold from "./Fold";

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Nozaklabs home">
          <Fold id="nav" className="mk" turn />
          Nozaklabs
        </Link>
        <nav aria-label="Site">
          <Link href="/lurnialp" aria-current={pathname === "/lurnialp" ? "page" : undefined}>
            Products
          </Link>
          <Link href="/#partner">Work with us</Link>
          <Link href="/#company" className="wide">
            Company
          </Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
