"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RoleEntry = { id: string; company: string; start: string; end: string; content: ReactNode };

// Every role is on the page in full. The side rail (a chip row on small
// screens) follows your scroll and jumps to any role.
export function Experience({ roles }: { roles: RoleEntry[] }) {
  const [active, setActive] = useState(roles[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = roles.map((r) => document.getElementById(`role-${r.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace("role-", ""));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [roles]);

  // When the rail is a horizontal row, keep the active chip in view.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active]);

  return (
    <div className="exp">
      <nav className="exp-rail" aria-label="Jump to a role">
        <ol ref={listRef}>
          {roles.map((r) => (
            <li key={r.id}>
              <a href={`#role-${r.id}`} aria-current={active === r.id ? "true" : undefined}>
                <span className="exp-rail-co">{r.company}</span>
                <span className="exp-rail-dates num">
                  {r.start} – {r.end}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="exp-roles">
        {roles.map((r) => (
          <article key={r.id} id={`role-${r.id}`} className="role">
            {r.content}
          </article>
        ))}
      </div>
    </div>
  );
}
