import { dayById, maps, type City } from "@/lib/trip";
import { ChecklistLink } from "./checklist-link";
import { CopyButton } from "./copy-button";
import { DayCard } from "./day-card";
import { DisclosureCard } from "./disclosure-card";
import { ToggleAllDays } from "./disclosure-sync";
import { AlertIcon, PinIcon, TrainIcon } from "./icons";

const bandClass: Record<City["id"], string> = {
  paris: "band-paris",
  london: "band-london",
  lisbon: "band-lisbon",
};

const taglineColor: Record<City["id"], string> = {
  paris: "text-gold",
  london: "text-white",
  lisbon: "text-tram",
};

export function Chapter({ city }: { city: City }) {
  const days = city.dayIds.map((id) => dayById[id]);
  const checklistIds = city.checklist.flatMap((g) => g.items.map((item) => `${city.id}:${item}`));

  return (
    <section id={city.id} data-city={city.id} aria-labelledby={`${city.id}-title`} className="day-anchor">
      <div className={`${bandClass[city.id]} text-white`}>
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-6 sm:px-6 sm:pt-14 sm:pb-10">
          <div className="flex items-end justify-between gap-4">
            <h2
              id={`${city.id}-title`}
              className="font-display text-[3rem] leading-[0.9] tracking-[-0.015em] sm:text-7xl lg:text-8xl"
            >
              {city.name}
            </h2>
            <p className="pb-1 text-sm font-medium text-white/80 tabular-nums sm:text-base">{city.period}</p>
          </div>
          <p className={`mt-2 font-display text-lg sm:text-2xl ${taglineColor[city.id]}`}>{city.tagline}</p>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-white/80 sm:text-base">{city.intro}</p>

          <ul className="mt-6 grid gap-2 lg:grid-cols-2">
            {city.stays.map((stay) => (
              <li key={stay.address} className="flex items-start gap-3 rounded-xl bg-white/10 p-3 sm:p-4">
                <PinIcon className="mt-0.5 size-5 shrink-0 text-white/70" />
                <div className="min-w-0 flex-1 leading-snug">
                  <p className="truncate text-xs text-white/70">{stay.name}</p>
                  <p className="mt-0.5 font-medium">{stay.address}</p>
                  <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-white/70 tabular-nums">
                    <span>Entrada {stay.checkIn}</span>
                    <span>Saída {stay.checkOut}</span>
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <a
                    href={maps(stay.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Abrir no Maps"
                    className="grid size-11 place-items-center rounded-full bg-white text-(--accent) transition-colors duration-150 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <PinIcon className="size-4" />
                    <span className="sr-only">Abrir no Maps (abre em nova aba)</span>
                  </a>
                  <CopyButton
                    iconOnly
                    text={stay.address}
                    className="grid size-11 place-items-center rounded-full border border-white/40 text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 py-3">
          <ChecklistLink cityId={city.id} cityName={city.name} ids={checklistIds} />
          <ToggleAllDays scopeId={city.id} />
        </div>

        {days.map((day) => (
          <DayCard key={day.id} day={day} chapterCity={city.id} />
        ))}

        <div className="space-y-3 border-t border-line py-10">
          <DisclosureCard title="Transporte: até que horas funciona" icon={<TrainIcon className="size-5" />}>
            <dl className="divide-y divide-line">
              {city.transit.map((t) => (
                <div key={t.mode} className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-ink">{t.mode}</dt>
                  <dd>
                    <span className="font-medium text-(--accent) tabular-nums">{t.hours}</span>
                    {t.note && <span className="mt-0.5 block text-sm leading-snug text-mist">{t.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 space-y-3 rounded-xl bg-(--accent-soft) p-4">
              {city.transitTips.map((tip) => (
                <li key={tip} className="flex gap-3 leading-relaxed text-ink/85">
                  <span aria-hidden className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-(--accent)" />
                  {tip}
                </li>
              ))}
            </ul>
          </DisclosureCard>

          <DisclosureCard title={city.highlightsTitle} icon={<PinIcon className="size-5" />}>
            <ul className="-mx-2 divide-y divide-line">
              {city.highlights.map((h) => (
                <li key={h.name}>
                  <a
                    href={h.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-14 items-start justify-between gap-4 rounded-lg px-2 py-3 transition-colors duration-150 hover:bg-(--accent-soft) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent)"
                  >
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-(--accent)">{h.name}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-mist">{h.detail}</span>
                    </span>
                    <span className="shrink-0 pt-0.5 text-right text-sm font-medium text-(--accent)">{h.when}</span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </DisclosureCard>

          <DisclosureCard title="Bom saber" icon={<AlertIcon className="size-5" />}>
            <ul className="space-y-3">
              {city.closingNotes.map((note) => (
                <li key={note} className="flex gap-3 leading-relaxed text-ink/85">
                  <span aria-hidden className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-(--accent)" />
                  {note}
                </li>
              ))}
            </ul>
          </DisclosureCard>
        </div>
      </div>
    </section>
  );
}
