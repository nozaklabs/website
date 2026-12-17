"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initMotion } from "./site-motion";

// Starts the page motion after hydration, and again after each route change.
export default function Motion() {
  const pathname = usePathname();
  useEffect(() => initMotion(), [pathname]);
  return null;
}
