"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import { Wordmark } from "@/components/Logo";
import { CTAButton } from "@/components/ui";
import { Close, Menu } from "@/components/icons";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Markeer de zichtbare sectie in de navigatie.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b backdrop-blur transition-colors ${
        scrolled
          ? "border-line bg-surface/85"
          : "border-transparent bg-bg/70"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <a href="#top" className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <Wordmark />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-50 text-brand-dark"
                    : "text-ink-soft hover:bg-brand-50/60 hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <CTAButton href="#vervolg" className="px-4 py-2.5">
            Plan de deep dive
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink ring-1 ring-inset ring-line transition-colors hover:bg-brand-50 lg:hidden"
        >
          {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-line bg-surface lg:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-6 py-4 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink-soft transition-colors hover:bg-brand-50 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <CTAButton
              href="#vervolg"
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Plan de deep dive
            </CTAButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
