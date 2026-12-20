"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getLenis } from "@/lib/motion";
import { nav, site } from "@/lib/site";
import { Swap } from "./ui";

const ITEMS = [{ href: "/", label: "Home" }, ...nav];

/** Fixed, and inverts over whatever it sits on. On narrow screens the links move into a full-screen sheet. */
export function Masthead() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // A new page closes the menu.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) {
      lenis?.start();
      return;
    }
    lenis?.stop();
    close.current?.focus();
    gsap.fromTo(
      sheet.current!.querySelectorAll(".sheet-nav a"),
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, stagger: 0.05, delay: 0.1, duration: 0.6, ease: "power3.out" },
    );
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), burger.current?.focus());
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // The mark and Home always go to the top. On the home page itself, scroll up to it.
  const toTop = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname !== "/") return;
    e.preventDefault();
    const lenis = getLenis();
    if (!lenis) return window.scrollTo({ top: 0 });
    lenis.start();
    lenis.scrollTo(0, { duration: 1.6 });
  };

  return (
    <>
      <header className="masthead">
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={toTop}>
          <span className="brand-mark" />
          <span className="brand-word">{site.name}</span>
        </Link>
        <nav aria-label="Primary" className="nav">
          <ul>
            {ITEMS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={pathname === href ? "is-active" : undefined}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={href === "/" ? toTop : undefined}
                >
                  <Swap text={label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mast-end">
          <a className="mast-call" href={`tel:${site.mobile.tel}`} data-cursor="Call">
            <Swap text={site.mobile.display} />
          </a>
          <Link className="visit" href="/contact#tour" data-cursor="Tour">
            <span aria-hidden="true">[ </span>
            <Swap text="Schedule a tour" />
            <span aria-hidden="true"> → ]</span>
          </Link>
          <a className="mast-call-short" href={`tel:${site.mobile.tel}`}>
            Call
          </a>
          <button
            ref={burger}
            className="burger"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="sheet"
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        ref={sheet}
        className="sheet"
        id="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <button ref={close} className="sheet-close" aria-label="Close menu" onClick={() => (setOpen(false), burger.current?.focus())}>
          <span />
          <span />
        </button>
        <nav className="sheet-nav" aria-label="Menu">
          {ITEMS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={href === "/" ? toTop : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="sheet-visit" href="/contact#tour" onClick={() => setOpen(false)}>
          Schedule a tour
        </Link>
        <a className="sheet-visit" href={`tel:${site.mobile.tel}`}>
          Call {site.mobile.display}
        </a>
        <p className="sheet-foot">In God we trust · {site.hours}</p>
      </div>
    </>
  );
}
