"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { NAV_LINKS } from "@/lib/site";
import type { SiteSettingsQuery } from "@/tina/__generated__/types";

type Settings = SiteSettingsQuery["siteSettings"];

export default function SiteHeader({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7dfd1] bg-nbuf-paper/95 backdrop-blur">
      {/* Top bar: address + socials (from Site Settings) */}
      <div className="bg-nbuf-black text-[12px] tracking-[0.08em] text-[#e9e2d4]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 font-heading sm:px-6">
          <span>
            {[settings.address?.line1, settings.address?.line2]
              .filter(Boolean)
              .join(", ")}
          </span>
          <span className="flex items-center gap-4">
            {settings.social?.facebook && (
              <a
                href={settings.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NBUF-KC on Facebook"
                className="hover:text-nbuf-green-accent"
              >
                <FaFacebook size={15} />
              </a>
            )}
            {settings.social?.instagram && (
              <a
                href={settings.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NBUF-KC on Instagram"
                className="hover:text-nbuf-green-accent"
              >
                <FaInstagram size={15} />
              </a>
            )}
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-lg font-extrabold leading-tight text-brand-black"
        >
          {settings.logo ? (
            <Image
              src={settings.logo}
              alt={`${settings.orgName} logo`}
              width={48}
              height={48}
              className="h-12 w-auto"
              priority
            />
          ) : (
            <svg
              aria-hidden="true"
              width="40"
              height="40"
              viewBox="0 0 40 40"
              className="shrink-0"
            >
              {/* [LOGO] placeholder mark — Pan-African colors */}
              <rect x="4" y="6" width="9" height="28" fill="#B3261E" />
              <rect x="15.5" y="6" width="9" height="28" fill="#1D1A16" />
              <rect x="27" y="6" width="9" height="28" fill="#1F6B3A" />
            </svg>
          )}
          <span className="max-w-[12rem] sm:max-w-none">
            {settings.orgName}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={
                    link.href === "/contact"
                      ? "ml-2 bg-nbuf-red px-5 py-3 font-heading text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-nbuf-red-dark"
                      : `px-3 py-2 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-nbuf-red ${
                          isActive(link.href)
                            ? "text-nbuf-red underline decoration-2 underline-offset-8"
                            : "text-nbuf-ink"
                        }`
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-brand-black md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="border-t border-[#e7dfd1] bg-nbuf-paper md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block px-3 py-3 font-heading text-sm font-semibold uppercase tracking-[0.12em] ${
                    isActive(link.href)
                      ? "bg-nbuf-cream text-nbuf-red"
                      : "text-nbuf-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
