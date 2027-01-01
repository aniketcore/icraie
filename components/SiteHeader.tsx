"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { navigation, siteConfig } from "@/lib/conference";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (label: string) => {
    clearCloseTimer();
    setOpenDropdown(label);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full border-b border-white/15 bg-gradient-to-r from-[#0f2942] via-[#163a5c] to-[#1e5f99] text-white shadow-md"
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Poornima logo + ICRAIE 2027 */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white p-1 shadow-xs">
            <img
              src="/images/poornima/pce-logo.png"
              alt="Poornima College of Engineering logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-white">
              {siteConfig.shortName}
            </span>
            <span className="hidden text-[11px] font-medium text-sky-200 sm:block">
              {siteConfig.dates}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            if (item.children) {
              const groupActive = item.children.some((c) => isActive(c.href));
              const isOpen = openDropdown === item.label;
              return (
                <div
                  className="relative"
                  key={item.label}
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    onClick={() => {
                      clearCloseTimer();
                      setOpenDropdown(isOpen ? null : item.label);
                    }}
                    className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                      groupActive || isOpen
                        ? "bg-white/20 text-white"
                        : "text-slate-100 hover:bg-white/10 hover:text-white"
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                  >
                    {item.label}
                    <svg
                      className={`h-3.5 w-3.5 opacity-85 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2">
                      <div
                        role="menu"
                        className="w-60 rounded-lg border border-slate-200 bg-white py-1.5 text-slate-800 shadow-xl shadow-slate-900/15"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={() => {
                              clearCloseTimer();
                              setOpenDropdown(null);
                            }}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              isActive(child.href)
                                ? "bg-brand-50 font-bold text-brand-700"
                                : "font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href!}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "bg-white/20 text-white"
                    : "text-slate-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-navy-900 px-4 py-4 lg:hidden">
          <nav className="mx-auto max-w-[1320px] space-y-4" aria-label="Mobile navigation">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.label} className="space-y-1">
                  <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    {item.label}
                  </p>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`block rounded-md px-2 py-1.5 text-sm ${
                        isActive(child.href)
                          ? "bg-white/15 font-bold text-white"
                          : "text-slate-100 hover:bg-white/10"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`block rounded-md px-2 py-1.5 text-sm font-semibold ${
                    isActive(item.href)
                      ? "bg-white/15 text-white"
                      : "text-slate-100 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
