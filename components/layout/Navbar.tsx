"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { GitHubButton } from "@/components/ui/GitHubButton";
import { MobileMenu } from "./MobileMenu";

/**
 * Top navigation. Over a dark ground marked data-dark-nav (the hero and the
 * footer) it is transparent with light text; over the ivory paper in between
 * it is solid with dark text.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");

  useEffect(() => {
    const update = () => {
      // Dark grounds (the hero and the footer) carry data-dark-nav. The bar
      // turns transparent whenever one sits under it.
      const zones = document.querySelectorAll<HTMLElement>("[data-dark-nav]");
      // Rubber band overscroll past either end shows the dark grounds there.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let over = zones.length > 0 && (window.scrollY <= 0 || window.scrollY >= max - 1);
      zones.forEach((zone) => {
        const r = zone.getBoundingClientRect();
        if (r.top <= 34 && r.bottom >= 34) over = true;
      });
      setOverHero(over);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const dark = overHero && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-150 motion-reduce:transition-none",
          dark
            ? "bg-transparent text-on-night"
            : "border-b border-line bg-paper text-ink",
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-6 lg:px-16">
          <Link
            href="/"
            className="font-serif text-[22px] leading-none tracking-[-0.02em]"
          >
            {site.name}
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <nav className="flex items-center gap-8">
              {site.nav.map((item) => {
                const active =
                  !item.href.includes("#") && pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-[16px] transition-opacity hover:opacity-70",
                      active && "underline underline-offset-[6px]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-3">
            <GitHubButton
              iconOnly
              variant={dark ? "secondary" : "ghost"}
              data-theme={dark ? "dark" : undefined}
            />
            <Button
              href="/#set-it-up"
              variant={dark ? "secondary" : "primary"}
              data-theme={dark ? "dark" : undefined}
            >
              Set it up
            </Button>
            </div>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={cn(
                "block h-px w-6 bg-current transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-current transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        activePath={pathname}
      />
    </>
  );
}
