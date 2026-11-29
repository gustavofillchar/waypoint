"use client";

import { useEffect } from "react";
import { localDayId } from "./use-now";

/** Opens the collapsed <details> at and around an element (a day, a section, a checklist tab). */
function reveal(target: HTMLElement, scroll: boolean) {
  let changed = false;
  const own = target instanceof HTMLDetailsElement ? target : target.querySelector(":scope > details");
  if (own instanceof HTMLDetailsElement && !own.open) {
    own.open = true;
    changed = true;
  }
  for (let el = target.parentElement; el; el = el.parentElement) {
    if (el instanceof HTMLDetailsElement && !el.open) {
      el.open = true;
      changed = true;
    }
  }
  if (scroll && changed) {
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
}

/**
 * Keeps the collapsed sections usable: links like #2026-12-20 or #checklist-paris
 * open what they point to, and during the trip today's day starts open.
 */
export function DisclosureSync() {
  useEffect(() => {
    const today = document.getElementById(localDayId(Math.floor(Date.now() / 1000)));
    if (today) reveal(today, false);

    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) reveal(target, true);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);

    // Clicking the same link twice doesn't fire hashchange, so handle in-page clicks too.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) reveal(target, false);
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}

/** "Abrir todos / Fechar todos" for the day cards of one city. */
export function ToggleAllDays({ scopeId }: { scopeId: string }) {
  const toggle = (open: boolean) => {
    document.querySelectorAll<HTMLDetailsElement>(`#${scopeId} article > details`).forEach((d) => (d.open = open));
  };
  const btn =
    "min-h-11 rounded-full px-3 text-sm font-medium text-(--accent) transition-colors duration-150 hover:bg-(--accent-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)";
  return (
    <div className="flex items-center gap-1">
      <button type="button" className={btn} onClick={() => toggle(true)}>
        Abrir todos
      </button>
      <span aria-hidden className="text-line">
        |
      </span>
      <button type="button" className={btn} onClick={() => toggle(false)}>
        Fechar todos
      </button>
    </div>
  );
}
