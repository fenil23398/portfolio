"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ThemeToggle } from "./ThemeToggle";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}

const nav = [
  { id: "work", label: "Experience" },
  { id: "domains", label: "Domains" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const time = useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => null);
  const [active, setActive] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Highlight the section currently under the header.
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(`sec-${n.id}`)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id.replace("sec-", ""), e.isIntersecting);
        const first = nav.find((n) => visible.get(n.id));
        setActive(first ? first.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // The footer is short, so at the very bottom mark Contact directly.
    const onScroll = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  // On narrow screens the nav scrolls sideways; keep the active link in view.
  useEffect(() => {
    const el = navRef.current;
    const link = el?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!el || !link || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <header className="bar">
      <div className="bar-inner">
        <a href="#top" className="bar-mark">
          Fenil Shah
        </a>
        <nav aria-label="Sections" className="bar-nav" ref={navRef}>
          {nav.map((n) => (
            <a key={n.id} href={`#sec-${n.id}`} aria-current={active === n.id ? "location" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <span className="bar-time">
          Ahmedabad <span className="num">{time ?? "--:--"}</span>
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
