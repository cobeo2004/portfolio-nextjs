"use client";

import { Moon, Sparkle, Sun } from "@phosphor-icons/react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Plane from "@/components/icons/Plane";
import { useSite } from "@/hooks/useSite";
import { navItems } from "@/lib/data";
import MenuSheet from "./MenuSheet";
import TransitionLink from "./TransitionLink";
import { pageKey } from "./pageKey";

export default function Nav() {
  const { theme, toggleTheme, menuOpen, setMenuOpen } = useSite();
  const pathname = usePathname();
  const current = pageKey(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progRef = useRef<HTMLSpanElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.min(max, Math.max(0, window.scrollY));
      const delta = y - lastY;
      lastY = y;

      // Accumulate slow scrolls, but ignore small reversals from trackpad inertia.
      travel = travel * delta < 0 ? delta : travel + delta;
      if (y >= 40) setScrolled(true);
      else if (y <= 8) setScrolled(false);
      if (y <= 280 || travel <= -14) setHidden(false);
      else if (y > 320 && travel >= 36) setHidden(true);

      if (progRef.current)
        progRef.current.style.transform = `scaleX(${max ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const next = theme === "light" ? "dark" : "light";
  const scenic = current === "home" || current === "work" || current === "about" || current === "contact";

  return (
    <>
      <header
        className={clsx(
          "nav",
          scenic && "scenic-nav",
          scrolled && "glass",
          hidden && !menuOpen && "hide",
          menuOpen && "nav-open",
        )}
      >
        <div className="nav-bar">
          <TransitionLink
            className="brand"
            href="/"
            aria-label="Simon Nguyen, home"
          >
            <Plane /> SN
          </TransitionLink>
          <nav className="nav-links" aria-label="Pages">
            {navItems
              .filter((item) => ["home", "about", "work", "contact"].includes(item.key))
              .map((item) => (
                <TransitionLink
                  key={item.key}
                  href={item.href}
                  aria-current={current === item.key ? "page" : undefined}
                >
                  {item.title}
                </TransitionLink>
              ))}
          </nav>
          <div className="nav-end">
            <button className="pill" type="button" data-cmdk aria-label="Ask my CV">
              <Sparkle className="ico" aria-hidden="true" />
              <span className="lbl">Ask my CV</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              className="sq"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${next} theme`}
            >
              {next === "light" ? (
                <Sun className="ico" aria-hidden="true" />
              ) : (
                <Moon className="ico" aria-hidden="true" />
              )}
            </button>
            <button
              ref={menuBtnRef}
              className="menu-btn"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mnav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="lbl">{menuOpen ? "Close" : "Menu"}</span>
              <span className="bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
          <span className="nav-prog" ref={progRef} aria-hidden="true" />
        </div>
      </header>
      <MenuSheet buttonRef={menuBtnRef} current={current} />
    </>
  );
}
