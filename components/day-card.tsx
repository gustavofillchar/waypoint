import type { CityId, Day, WayBack } from "@/lib/trip";
import { AlertIcon, ChevronIcon, PlaneIcon, TrainIcon } from "./icons";
import { LinkChip } from "./link-chip";

const placeName: Record<CityId, string> = {
  paris: "Paris",
  london: "Londres",
  lisbon: "Lisboa",
  brazil: "Brasil",
};

function RouteBox({ label, route, className }: { label: string; route: WayBack; className?: string }) {
  return (
    <details
      className={`group/route rounded-xl border border-line bg-white sm:ml-[calc(5.5rem+1rem)] ${className ?? ""}`}
    >
      <summary className="flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)">
        <TrainIcon className="size-4 shrink-0 text-(--accent)" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-(--accent)">{label}</span>
          <span className="mt-0.5 block truncate text-sm text-ink/70 group-open/route:hidden">{route.route}</span>
        </span>
        <ChevronIcon className="size-5 shrink-0 text-mist transition-transform duration-200 group-open/route:rotate-180" />
      </summary>
      <div className="px-4 pb-3.5">
        <p className="max-w-2xl leading-relaxed text-ink">{route.route}</p>
        {route.tips && (
          <ul className="mt-2 max-w-2xl space-y-1 text-sm text-ink/75">
            {route.tips.map((t) => (
              <li key={t} className="flex gap-2.5 leading-relaxed">
                <span aria-hidden className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-(--accent)/60" />
                {t}
              </li>
            ))}
          </ul>
        )}
        {route.link && (
          <div className="mt-3">
            <LinkChip link={route.link} />
          </div>
        )}
      </div>
    </details>
  );
}

export function DayCard({ day, chapterCity }: { day: Day; chapterCity: CityId }) {
  const accentCity = day.cities.includes("brazil") ? "brazil" : chapterCity;
  const isTravel = day.cities.length > 1;

  const first = day.stops[0];
  const lastStop = day.stops.at(-1);
  const summaryLine = [
    `${day.stops.length} ${day.stops.length === 1 ? "parada" : "paradas"}`,
    first && lastStop && first !== lastStop ? `${first.time} – ${lastStop.time}` : first?.time,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      id={day.id}
      data-city={accentCity}
      aria-labelledby={`${day.id}-title`}
      className="day-anchor border-t border-line"
    >
      <details className="group/day">
        <summary className="flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent) sm:gap-6 sm:py-7">
          <span className="w-12 shrink-0 font-display text-[2.75rem] leading-[0.85] text-(--accent) tabular-nums sm:w-20 sm:text-6xl">
            {day.dayNumber}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 text-sm leading-snug text-mist">
              <span className="text-ink">{day.weekday}</span>
              <span>{day.date}</span>
              {isTravel && (
                <span className="flex items-center gap-1">
                  <PlaneIcon className="size-3.5 text-(--accent)" />
                  {day.cities.map((c) => placeName[c]).join(" → ")}
                </span>
              )}
            </span>
            <h3
              id={`${day.id}-title`}
              className="mt-0.5 font-display text-[1.375rem] leading-tight text-balance text-ink sm:text-3xl"
            >
              {day.title}
            </h3>
            <span className="mt-1 block font-mono text-xs text-mist tabular-nums">{summaryLine}</span>
          </span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-(--accent) transition-colors duration-150 group-open/day:bg-(--accent) group-open/day:text-white">
            <ChevronIcon className="size-5 transition-transform duration-200 group-open/day:rotate-180" />
          </span>
        </summary>

        <div className="min-w-0 pb-10 sm:pl-[calc(5rem+1.5rem)]">
          {day.goal && <p className="max-w-2xl leading-relaxed text-mist sm:text-lg">{day.goal}</p>}

          {day.wayThere && <RouteBox label="Saindo da hospedagem" route={day.wayThere} className="mt-5" />}

          <ol className="mt-7">
            {day.stops.map((stop, i) => {
              const last = i === day.stops.length - 1;
              return (
                <li
                  key={`${stop.time}-${stop.title}`}
                  className="grid grid-cols-[1fr] sm:grid-cols-[5.5rem_1fr] sm:gap-x-4"
                >
                  <p className="hidden pt-0.5 text-right font-mono text-sm font-medium text-(--accent) tabular-nums sm:block">
                    {stop.time}
                  </p>
                  <div
                    className={`relative border-l-2 pb-6 pl-5 sm:pl-6 ${last ? "border-transparent" : "border-(--accent)/20"}`}
                  >
                    <span
                      aria-hidden
                      className={`absolute top-1.5 -left-[7px] size-3 rounded-full ring-4 ring-frost ${
                        stop.optional ? "border-2 border-(--accent) bg-frost" : "bg-(--accent)"
                      }`}
                    />
                    <p className="font-mono text-sm font-medium text-(--accent) tabular-nums sm:hidden">{stop.time}</p>
                    <h4 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[1.0625rem] leading-snug font-semibold text-ink">
                      {stop.title}
                      {stop.optional && (
                        <span className="rounded-full bg-(--accent-soft) px-2 py-0.5 text-xs font-medium text-(--accent)">
                          opcional
                        </span>
                      )}
                    </h4>
                    {stop.text && (
                      <p className="mt-1 max-w-2xl text-[0.9375rem] leading-relaxed text-ink/75">{stop.text}</p>
                    )}
                    {stop.bullets && (
                      <ul className="mt-2 max-w-2xl space-y-1 text-sm text-ink/70">
                        {stop.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5 leading-relaxed">
                            <span aria-hidden className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-(--accent)/60" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {stop.note && (
                      <p className="mt-2 flex max-w-2xl gap-2 text-sm leading-relaxed text-ink/80">
                        <AlertIcon className="mt-0.5 size-4 shrink-0 text-(--accent)" />
                        <span>{stop.note}</span>
                      </p>
                    )}
                    {stop.links && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {stop.links.map((link) => (
                          <LinkChip key={link.href + link.kind} link={link} />
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {day.wayBack && <RouteBox label="Volta para a hospedagem" route={day.wayBack} className="mb-4" />}

          {day.tip && (
            <p className="rounded-xl bg-(--accent-soft) px-4 py-3 leading-relaxed text-ink sm:ml-[calc(5.5rem+1rem)]">
              <span className="font-semibold text-(--accent)">Dica: </span>
              {day.tip}
            </p>
          )}
        </div>
      </details>
    </article>
  );
}
