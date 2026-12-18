"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { siteHeaderConfig } from "@/config/site";
import Logo from "./Logo";
import LanguageSwitcher, { type LocaleCode } from "./LanguageSwitcher";
import { setLocaleCookie, useLocale } from "@/hooks/use-locale";

const SCROLL_THRESHOLD = 8;

function getBrandDescriptor(pathname: string): string {
  if (pathname.startsWith("/services")) {
    return siteHeaderConfig.brand.descriptors.services;
  }
  if (pathname.startsWith("/education")) {
    return siteHeaderConfig.brand.descriptors.education;
  }
  return siteHeaderConfig.brand.descriptors.home;
}

export default function Header({ adminLink }: { adminLink?: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuTrigger = useRef<HTMLButtonElement | null>(null);

  const locale = useLocale();
  const handleLocaleChange = (next: LocaleCode) => {
    setLocaleCookie(next);
    // Server components read the locale cookie; refresh so translated server
    // output (html lang, dynamic pages) reflects the new language.
    router.refresh();
  };

  // Close the menu when the route changes.
  // React officially endorses adjusting state during render in response to a
  // prop change (https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes).
  // An effect here would trigger react-hooks/set-state-in-effect.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        if (menuTrigger.current?.isConnected) menuTrigger.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const descriptor = getBrandDescriptor(pathname);
  const hasSolidBackground = isScrolled || isMenuOpen;

  // One logo color for both desktop and mobile headers.
  const logoColorClass = hasSolidBackground
    ? "text-header-ink"
    : "text-header-on-photo drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]";

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50",
        "border-b transition-[background-color,backdrop-filter,border-color] duration-300 ease-out",
        hasSolidBackground
          ? "border-header-ink/8 bg-header-solid-bg/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      ].join(" ")}
    >
      {/* Top row — centered logo (desktop + tablet) */}
      <div className="hidden w-full justify-center px-8 pt-6 tablet:flex mb-1">
        <Link
          href={siteHeaderConfig.brand.logo.href}
          aria-label={siteHeaderConfig.brand.logo.alt}
          className="inline-flex items-center"
        >
          <Logo
            className={[
              "h-10 aspect-1300/433",
              "transition-[color,filter] duration-300",
              logoColorClass,
            ].join(" ")}
          />
        </Link>
      </div>

      {/* Bottom row — controls (desktop + tablet) */}
      <div className="hidden w-full items-center px-8 pb-4 tablet:flex">
        {/* Descriptor */}
        <div className="flex flex-1 items-center ">
          <span
            className={[
              " font-sans text-[11px] font-medium uppercase tracking-[0.14em] max-w-46 justify-center text-center",
              "transition-colors duration-200",
              hasSolidBackground
                ? "text-header-ink"
                : "text-header-on-photo-strong",
            ].join(" ")}
          >
            {descriptor}
          </span>
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center desktop:flex"
        >
          <ul className="flex items-center gap-8">
            {siteHeaderConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "font-sans text-[12px] font-medium uppercase",
                      "tracking-[0.12em] transition-colors duration-200",
                      hasSolidBackground
                        ? "text-header-ink"
                        : "text-header-on-photo",
                      "hover:text-header-accent",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA + language + burger */}
        <div className="flex flex-1 items-center justify-end gap-4">
          {adminLink}
          <LanguageSwitcher
            current={locale}
            onChange={handleLocaleChange}
            hasSolidBackground={hasSolidBackground}
          />
          <Link
            href={siteHeaderConfig.primaryCta.href}
            className={[
              "inline-flex items-center justify-center rounded-md",
              "bg-header-cta-bg text-header-cta-text",
              "px-5 py-3",
              "font-sans text-[12px] font-semibold uppercase tracking-widest",
              "transition-colors duration-200",
              "hover:bg-header-cta-bg-hover",
            ].join(" ")}
          >
            {siteHeaderConfig.primaryCta.label}
          </Link>

          <button
            type="button"
            onClick={(event) => {
              menuTrigger.current = event.currentTarget;
              setIsMenuOpen((v) => !v);
            }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            className={[
              "desktop:hidden",
              "inline-flex h-10 w-10 items-center justify-center",
              "-mr-2",
              hasSolidBackground ? "text-header-ink" : "text-header-on-photo",
            ].join(" ")}
          >
            <span className="relative block h-4 w-6">
              <span
                className={[
                  "absolute left-0 block h-px w-6 bg-current",
                  "transition-all duration-300 ease-out",
                  isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-1/2 block h-px w-6 -translate-y-1/2 bg-current",
                  "transition-opacity duration-200 ease-out",
                  isMenuOpen ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 block h-px w-6 bg-current",
                  "transition-all duration-300 ease-out",
                  isMenuOpen
                    ? "top-1/2 -translate-y-1/2 -rotate-45"
                    : "bottom-0",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile header — logo + [globe, burger] */}
      <div className="flex w-full items-center justify-between px-6 py-4 tablet:hidden">
        <Link
          href={siteHeaderConfig.brand.logo.href}
          aria-label={siteHeaderConfig.brand.logo.alt}
          className="inline-flex items-center"
        >
          <Logo
            className={[
              "h-16 aspect-1300/433",
              "transition-[color,filter] duration-300",
              logoColorClass,
            ].join(" ")}
          />
        </Link>

        <div className="flex items-center gap-1">
          <LanguageSwitcher
            current={locale}
            onChange={handleLocaleChange}
            hasSolidBackground={hasSolidBackground}
          />

          <button
            type="button"
            onClick={(event) => {
              menuTrigger.current = event.currentTarget;
              setIsMenuOpen((v) => !v);
            }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            className={[
              "-mr-2 inline-flex h-10 w-10 items-center justify-center",
              hasSolidBackground ? "text-header-ink" : "text-header-on-photo",
            ].join(" ")}
          >
            <span className="relative block h-4 w-6">
              <span
                className={[
                  "absolute left-0 block h-px w-6 bg-current",
                  "transition-all duration-300 ease-out",
                  isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-1/2 block h-px w-6 -translate-y-1/2 bg-current",
                  "transition-opacity duration-200 ease-out",
                  isMenuOpen ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 block h-px w-6 bg-current",
                  "transition-all duration-300 ease-out",
                  isMenuOpen
                    ? "top-1/2 -translate-y-1/2 -rotate-45"
                    : "bottom-0",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      <div
        id="mobile-nav"
        inert={!isMenuOpen}
        className={[
          "desktop:hidden overflow-hidden",
          "transition-[max-height,opacity] duration-300 ease-out",
          isMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav
          aria-label="Mobile navigation"
          className="border-t border-header-ink/8 bg-header-solid-bg/95 px-8 pb-8 pt-4 backdrop-blur-md"
        >
          <ul className="flex flex-col">
            {siteHeaderConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href} className="border-b border-header-ink/8">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "block py-4",
                      "font-sans text-[13px] font-medium uppercase tracking-[0.14em]",
                      "transition-colors duration-200",
                      isActive ? "text-header-accent" : "text-header-ink",
                      "hover:text-header-accent",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {adminLink ? (
            <div className="mt-4 tablet:hidden">{adminLink}</div>
          ) : null}

          <Link
            href={siteHeaderConfig.primaryCta.href}
            className={[
              "mt-6 inline-flex w-full items-center justify-center rounded-md",
              "bg-header-cta-bg text-header-cta-text",
              "px-5 py-3",
              "font-sans text-[12px] font-semibold uppercase tracking-widest",
              "transition-colors duration-200 hover:bg-header-cta-bg-hover",
            ].join(" ")}
          >
            {siteHeaderConfig.primaryCta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
