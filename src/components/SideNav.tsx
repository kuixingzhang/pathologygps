"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ------------------------------------------------------------------------------------------
 * EDIT THIS LIST to change the sidebar. Each section has a heading and any number of links.
 * `match` decides when a link is highlighted (defaults to "pathname starts with href").
 * ---------------------------------------------------------------------------------------- */

// Organ-system pages from the homepage grid; used so "Browse by Organ System" stays highlighted
// while a reader is inside one of them. Keep in sync with `specialties` in app/page.tsx.
const ORGAN_PATHS = [
  "/breast",
  "/cns",
  "/digestive-system",
  "/endocrine",
  "/eye-orbit",
  "/female-genital",
  "/genitourinary",
  "/head-and-neck",
  "/hematopathology",
  "/pediatric-pathology",
  "/skin",
  "/soft-tissue-and-bone",
  "/thoracic",
  "/genetic-tumor-syndromes",
];

type NavLink = {
  label: string;
  href: string;
  match?: (pathname: string) => boolean;
};

type NavSection = {
  heading: string;
  links: NavLink[];
};

const NAV_SECTIONS: NavSection[] = [
  {
    heading: "Browse",
    links: [
      {
        label: "Browse by Organ System",
        href: "/#browse-by-organ",
        match: (p) => p === "/" || ORGAN_PATHS.some((o) => p === o || p.startsWith(o + "/")),
      },
    ],
  },
  {
    heading: "Quantitative Tools",
    links: [{ label: "Ki-67 Index", href: "/ki67" }],
  },
  // Add more sections or links here, for example:
  // { heading: "AI", links: [{ label: "Diagnosis Assistant", href: "/ai-assistant" }] },
];

function isActive(link: NavLink, pathname: string) {
  if (link.match) return link.match(pathname);
  const base = link.href.split("#")[0] || "/";
  return pathname === base || pathname.startsWith(base + "/");
}

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Site sections" className="space-y-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.heading}>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#647A95]">
            {section.heading}
          </p>
          <ul className="mt-2 space-y-1">
            {section.links.map((link) => {
              const active = isActive(link, pathname);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={
                      "block rounded-lg border-l-4 px-3 py-2 text-sm transition " +
                      (active
                        ? "border-[#172B4D] bg-[#E9EEF5] font-semibold text-[#172B4D]"
                        : "border-transparent font-medium text-[#344B68] hover:bg-[#F0F4F9] hover:text-[#172B4D]")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function SideNav() {
  const pathname = usePathname();
  // The drawer counts as open only on the page where it was opened, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  // close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Desktop: fixed-width column that stays in view while the page scrolls */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 overflow-y-auto border-r border-[#D5DEE9] bg-white px-3 py-6 md:block">
        <Link href="/" className="mb-6 block px-3 text-lg font-bold tracking-tight text-[#172B4D]">
          Pathology GPS
        </Link>
        <NavList pathname={pathname} />
      </aside>

      {/* Mobile: slim top bar with a menu button that opens a drawer */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#D5DEE9] bg-white px-4 py-3 md:hidden">
        <Link href="/" className="text-base font-bold tracking-tight text-[#172B4D]">
          Pathology GPS
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-lg border border-[#B9C9DB] px-3 py-1.5 text-sm font-semibold text-[#172B4D]"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-30 md:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setOpen(false)}
          />
          <div id="mobile-nav" className="absolute inset-y-0 left-0 w-72 max-w-[85%] overflow-y-auto bg-white px-3 pb-6 pt-16 shadow-xl">
            <NavList pathname={pathname} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
