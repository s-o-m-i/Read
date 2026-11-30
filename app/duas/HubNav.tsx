"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };

function List({ items, active }: { items: NavItem[]; active?: string }) {
  return (
    <ol className="space-y-1.5 text-sm">
      {items.map((item, index) => {
        const current = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current ? "location" : undefined}
              className={`block rounded-lg px-2 py-1 leading-snug ${
                current ? "ink bg-[var(--band)] font-medium" : "hover:text-[var(--ink)]"
              }`}
            >
              {index + 1}. {item.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function MobileContents({ items }: { items: NavItem[] }) {
  return (
    <details className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] lg:hidden">
      <summary className="cursor-pointer px-4 py-3 font-medium">On this page</summary>
      <div className="px-3 pb-3">
        <List items={items} />
      </div>
    </details>
  );
}

export function SideContents({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block">
      <p className="eyebrow mb-3">On this page</p>
      <List items={items} active={active} />
    </nav>
  );
}
