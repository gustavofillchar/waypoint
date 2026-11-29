import type { ReactNode } from "react";
import { ChevronIcon } from "./icons";

/** A white card that starts collapsed: tap the title to open it. */
export function DisclosureCard({
  title,
  meta,
  icon,
  id,
  children,
}: {
  title: string;
  meta?: ReactNode;
  icon?: ReactNode;
  id?: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className="group/card day-anchor rounded-2xl bg-white">
      <summary className="flex min-h-14 items-center gap-3 rounded-2xl px-4 py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent) sm:px-5">
        {icon && <span className="shrink-0 text-(--accent)">{icon}</span>}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink sm:text-lg">{title}</span>
          {meta && <span className="block text-sm text-mist">{meta}</span>}
        </span>
        <ChevronIcon className="size-5 shrink-0 text-mist transition-transform duration-200 group-open/card:rotate-180" />
      </summary>
      <div className="px-4 pb-5 sm:px-5">{children}</div>
    </details>
  );
}
