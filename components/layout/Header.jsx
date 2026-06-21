"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import {
  useEscapeKey,
  useFocusTrap,
  useMounted,
  useScrollLock,
} from "@/lib/hooks/use-overlay-effects";

/**
 * Sticky site header. Transparent over the hero on the homepage at the
 * very top of the page, then solidifies on scroll (and is always solid
 * on every other page, since they don't have a full-bleed hero directly
 * under the header). Includes a portal-rendered slide-in mobile menu
 * that reuses the same scroll-lock / focus-trap / escape-key hooks as
 * the Modal and Lightbox components.
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useMounted();
  const mobileMenuRef = useRef(null);

  useScrollLock(mobileOpen);
  useEscapeKey(mobileOpen, () => setMobileOpen(false));
  useFocusTrap(mobileMenuRef, mobileOpen);

  // Close the mobile menu automatically on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Transparent only on the homepage, at the very top, with the menu closed
  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isTransparent
            ? "bg-transparent"
            : "border-b border-border bg-background/90 backdrop-blur-md"
        )}
      >
        <div className="container-custom flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              "font-display text-2xl font-semibold italic transition-colors",
              isTransparent ? "text-white" : "text-foreground"
            )}
          >
            {siteConfig.shortName}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {siteConfig.nav.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                    isActive
                      ? "text-primary"
                      : isTransparent
                        ? "text-white/85 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-link"
                      className="absolute inset-x-4 -bottom-0.5 h-px bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right-side actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle variant={isTransparent ? "ghost" : "default"} />
            </div>

            <div className="hidden lg:block">
              <Button href={siteConfig.ctas.reservation.href} variant="primary" size="sm">
                {siteConfig.ctas.reservation.label}
              </Button>
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                isTransparent
                  ? "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50"
                  : "border-border bg-card text-foreground hover:border-primary/50 hover:text-primary"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Reserves space for the fixed header on every page except the
          homepage, where the Hero is deliberately full-bleed under it. */}
      {!isHome && <div className="h-20" aria-hidden="true" />}

      {/* Mobile menu — portal-rendered overlay */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div className="fixed inset-0 z-[80] lg:hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                  onClick={() => setMobileOpen(false)}
                  aria-hidden="true"
                />

                <motion.div
                  ref={mobileMenuRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation"
                  tabIndex={-1}
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 320, damping: 34 }}
                  className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-background outline-none"
                >
                  <div className="flex h-20 items-center justify-between border-b border-border px-6">
                    <span className="font-display text-xl font-semibold italic text-foreground">
                      {siteConfig.shortName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="flex flex-1 flex-col gap-1 px-6 py-8" aria-label="Mobile primary">
                    {siteConfig.nav.map((item, index) => {
                      const isActive =
                        item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * index + 0.1 }}
                        >
                          <Link
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "block border-b border-border py-4 font-display text-2xl font-medium transition-colors",
                              isActive ? "text-primary" : "text-foreground hover:text-primary"
                            )}
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>

                  <div className="flex flex-col gap-4 border-t border-border px-6 py-6">
                    <Button href={siteConfig.ctas.reservation.href} variant="primary" size="md">
                      {siteConfig.ctas.reservation.label}
                    </Button>
                    <div className="flex items-center justify-between">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <ThemeToggle variant="default" />
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
