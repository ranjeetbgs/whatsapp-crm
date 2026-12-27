"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type HomeSection = "features" | "pricing";
const PENDING_SECTION = "public-navigation-section";

function slideToSection(id: HomeSection) {
  const element = document.getElementById(id);
  if (!element) return;
  if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
  if (!reducedMotion) {
    element.animate(
      [{ opacity: 0.65, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" },
    );
  }
}

export function ExploreFeaturesButton() {
  return <button type="button" className="pub_secondaryCta" onClick={() => slideToSection("features")}>Explore features</button>;
}

export function PublicNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [section, setSection] = useState("");

  useEffect(() => {
    let frame = 0;
    function update() {
      if (pathname !== "/") { setSection(""); return; }
      const marker = 120;
      let current = "";
      for (const id of ["features", "pricing"]) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }
      const pricing = document.getElementById("pricing");
      if (pricing && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 &&
        pricing.getBoundingClientRect().top < window.innerHeight) current = "pricing";
      setSection(current);
    }
    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; update(); });
    }
    if (pathname === "/") {
      const pending = window.sessionStorage.getItem(PENDING_SECTION);
      if (pending === "features" || pending === "pricing") {
        window.sessionStorage.removeItem(PENDING_SECTION);
        frame = window.requestAnimationFrame(() => { frame = 0; slideToSection(pending); });
      }
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function goToSection(id: HomeSection) {
    if (pathname === "/") {
      setSection(id);
      slideToSection(id);
    } else {
      window.sessionStorage.setItem(PENDING_SECTION, id);
      router.push("/", { scroll: false });
    }
  }

  return <nav aria-label="Main navigation" className="pub_nav">
    {(["features", "pricing"] as const).map((id) => <button key={id} type="button"
      onClick={() => goToSection(id)}
      className={pathname === "/" && section === id ? "pub_navActive" : undefined}
      aria-current={pathname === "/" && section === id ? "location" : undefined}>
      {id === "features" ? "Features" : "Pricing"}
    </button>)}
    <Link href="/contact" className={pathname === "/contact" ? "pub_navActive" : undefined}
      aria-current={pathname === "/contact" ? "page" : undefined}>Contact us</Link>
  </nav>;
}
