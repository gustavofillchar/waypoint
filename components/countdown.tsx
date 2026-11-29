"use client";

import { ArrowIcon } from "./icons";
import { localDayId, useNow } from "./use-now";

type DayMeta = { id: string; title: string; place: string };

type Props = {
  departureISO: string;
  days: DayMeta[];
};

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export function Countdown({ departureISO, days }: Props) {
  const now = useNow();
  const departure = Math.floor(new Date(departureISO).getTime() / 1000);

  // From boarding on, the countdown gives way to a short link to today's day.
  if (now !== null && now >= departure) {
    const todayId = localDayId(now);
    const index = days.findIndex((d) => d.id === todayId);
    const today = days[index];
    if (!today) return null;

    return (
      <a
        href={`#${today.id}`}
        className="group flex min-h-12 items-center gap-3 rounded-xl bg-white/[0.07] px-4 py-2 transition-colors duration-150 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="min-w-0">
          <span className="block text-xs text-white/65">
            Hoje · dia {index + 1} de {days.length} · {today.place}
          </span>
          <span className="block truncate font-semibold text-gold">{today.title}</span>
        </span>
        <ArrowIcon className="size-4 shrink-0 text-gold transition-transform duration-200 group-hover:translate-x-0.5" />
      </a>
    );
  }

  const remaining = now === null ? null : departure - now;
  const daysLeft = remaining === null ? null : Math.floor(remaining / 86400);
  const hoursLeft = remaining === null ? null : Math.floor((remaining % 86400) / 3600);
  const ready = daysLeft !== null && hoursLeft !== null;

  return (
    <div
      role="timer"
      aria-live="off"
      className="flex items-center gap-4 rounded-xl border border-gold/30 bg-gold/[0.08] px-4 py-2.5 sm:shrink-0"
    >
      <p className={`font-display text-4xl leading-none text-gold tabular-nums ${ready ? "" : "opacity-0"}`}>
        {!ready ? "00" : daysLeft > 0 ? daysLeft : hoursLeft}
      </p>
      <div className="text-sm leading-tight">
        <p className="font-semibold text-white">
          {!ready
            ? "dias para o embarque"
            : daysLeft > 0
              ? `${daysLeft === 1 ? "dia" : "dias"} e ${plural(hoursLeft, "hora", "horas")}`
              : `${hoursLeft === 1 ? "hora" : "horas"} para o embarque`}
        </p>
        <p className="mt-0.5 text-white/65">Embarque sex, 18/12 · 20h40 · GRU</p>
      </div>
    </div>
  );
}
