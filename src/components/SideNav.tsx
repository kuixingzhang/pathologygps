"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ------------------------------------------------------------------------------------------
 * EDIT NAV_LINKS (below) to change the sidebar: one line per link.
 * `external: true` opens another website in a new tab. `match` decides when a link is highlighted (defaults to "pathname starts with href").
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
  /** true = opens another website in a new tab */
  external?: boolean;
  match?: (pathname: string) => boolean;
};

const NAV_LINKS: NavLink[] = [
  {
    label: "Browse by Organ System",
    href: "/#browse-by-organ",
    match: (p) => p === "/" || ORGAN_PATHS.some((o) => p === o || p.startsWith(o + "/")),
  },
  { label: "Ki-67 Index", href: "https://www.ihcexpert.com", external: true },
  // Add new links here, one line each. Example:
  // { label: "New Page", href: "/new-page" },
];

function isActive(link: NavLink, pathname: string) {
  if (link.external) return false;
  if (link.match) return link.match(pathname);
  const base = link.href.split("#")[0] || "/";
  return pathname === base || pathname.startsWith(base + "/");
}

const LINK_BASE = "block rounded-lg border-l-4 px-3 py-2 text-sm transition ";
const LINK_IDLE =
  "border-transparent font-medium text-[#344B68] hover:bg-[#F0F4F9] hover:text-[#172B4D]";
const LINK_ACTIVE = "border-[#172B4D] bg-[#E9EEF5] font-semibold text-[#172B4D]";

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Site sections">
      <ul className="space-y-1">
        {NAV_LINKS.map((link) => {
          const active = isActive(link, pathname);
          return (
            <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  className={LINK_BASE + LINK_IDLE + " flex items-center justify-between"}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="ml-2 text-xs text-[#647A95]">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={LINK_BASE + (active ? LINK_ACTIVE : LINK_IDLE)}
                >
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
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
