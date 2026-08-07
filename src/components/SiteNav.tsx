"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/itinerary", label: "Itinerary" },
  { href: "/map", label: "Map" },
  { href: "/gallery", label: "Gallery" },
  { href: "/logistics", label: "Logistics" },
];

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid
          ? "border-b border-line bg-bone/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-4 md:px-8">
        <Link
          href="/"
          className={`font-display text-xl tracking-tight md:text-2xl ${
            solid ? "text-ink" : "text-bone"
          }`}
        >
          YoseTahoe
        </Link>

        <button
          type="button"
          className={`label md:hidden ${solid ? "text-ink" : "text-bone"}`}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col gap-1 border-b border-line bg-bone px-6 py-4 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`label transition-colors duration-300 ${
                  open || solid
                    ? active
                      ? "text-ink"
                      : "text-sage hover:text-ink"
                    : active
                      ? "text-bone"
                      : "text-bone/70 hover:text-bone"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/calendar"
            onClick={() => setOpen(false)}
            className={`label transition-colors duration-300 md:hidden ${
              open || solid ? "text-sage hover:text-ink" : "text-bone/70"
            }`}
          >
            Calendar
          </Link>
          <Link
            href="/packing"
            onClick={() => setOpen(false)}
            className={`label transition-colors duration-300 md:hidden ${
              open || solid ? "text-sage hover:text-ink" : "text-bone/70"
            }`}
          >
            Packing
          </Link>
        </nav>
      </div>
    </header>
  );
}
