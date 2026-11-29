import { cities, days, trip } from "@/lib/trip";
import { Countdown } from "./countdown";

const nameColor = {
  paris: "text-gold",
  london: "text-[#ff9aa8]",
  lisbon: "text-[#9fc0f5]",
};

const placeLabel = {
  paris: "Paris",
  london: "Londres",
  lisbon: "Lisboa",
  brazil: "voo para casa",
};

export function Hero() {
  const dayMeta = days.map((d) => ({
    id: d.id,
    title: d.title,
    place: placeLabel[d.cities.at(-1) ?? "paris"],
  }));

  return (
    <header className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="snow" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 sm:px-6 sm:py-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8 lg:justify-start">
          <div>
            <h1 className="font-display text-[2.125rem] leading-none tracking-[-0.01em] text-balance md:text-5xl">
              {trip.title}
            </h1>
            <p className="mt-2 text-sm text-white/70 sm:text-base">{trip.period}</p>
          </div>
          <Countdown departureISO={trip.departureISO} days={dayMeta} />
        </div>

        <nav aria-label="Cidades" className="lg:w-[26rem] lg:shrink-0">
          <ol className="grid grid-cols-3 gap-1.5">
            {cities.map((city) => (
              <li key={city.id}>
                <a
                  href={`#${city.id}`}
                  className="flex min-h-14 flex-col justify-center rounded-xl bg-white/[0.07] px-3 py-2 transition-colors duration-150 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className={`font-display text-xl leading-none sm:text-2xl ${nameColor[city.id]}`}>
                    {city.name}
                  </span>
                  <span className="mt-1 text-xs text-white/65 tabular-nums">{city.period}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  );
}
