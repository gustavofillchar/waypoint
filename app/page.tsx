import { Chapter } from "@/components/chapter";
import { Checklist } from "@/components/checklist";
import { DayStrip } from "@/components/day-strip";
import { DisclosureSync } from "@/components/disclosure-sync";
import { ChevronIcon } from "@/components/icons";
import { Hero } from "@/components/hero";
import { LinkChip } from "@/components/link-chip";
import { Tickets } from "@/components/tickets";
import { checklistSections, cities, dayById, legs, trip, usefulLinks } from "@/lib/trip";

const weekdayShort = (weekday: string) => weekday.slice(0, 3).toLowerCase();

const sectionSummary =
  "flex items-center gap-4 rounded-xl py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

function SectionChevron() {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors duration-150 group-open/sec:bg-ink group-open/sec:text-white">
      <ChevronIcon className="size-5 transition-transform duration-200 group-open/sec:rotate-180" />
    </span>
  );
}

export default function Home() {
  const stripGroups = cities.map((city) => ({
    city: city.id,
    label: city.name,
    days: city.dayIds.map((id) => {
      const d = dayById[id];
      return { id: d.id, dayNumber: d.dayNumber, weekdayShort: weekdayShort(d.weekday), title: d.title };
    }),
  }));
  const checklistIds = checklistSections.flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => `${s.id}:${i}`)));

  return (
    <>
      <Hero />
      <DayStrip groups={stripGroups} checklistIds={checklistIds} />

      <DisclosureSync />

      <main>
        <section
          id="trajetos"
          aria-labelledby="trajetos-title"
          className="day-anchor mx-auto max-w-6xl px-5 py-6 sm:px-6 sm:py-10"
        >
          <details className="group/sec">
            <summary className={sectionSummary}>
              <span className="min-w-0 flex-1">
                <h2 id="trajetos-title" className="font-display text-3xl text-ink sm:text-5xl">
                  Trajetos
                </h2>
                <span className="mt-1 block text-sm text-mist sm:text-base">
                  {legs.length} trechos de avião e trem. Horários locais; os com ≈ são estimativas.
                </span>
              </span>
              <SectionChevron />
            </summary>
            <div className="pt-4">
              <Tickets legs={legs} />
            </div>
          </details>
        </section>

        <section
          id="checklist"
          aria-labelledby="checklist-title"
          className="day-anchor border-y border-line bg-[#f7f9fb]"
        >
          <details className="group/sec mx-auto max-w-6xl px-5 py-6 sm:px-6 sm:py-10">
            <summary className={sectionSummary}>
              <span className="min-w-0 flex-1">
                <h2 id="checklist-title" className="font-display text-3xl text-ink sm:text-5xl">
                  Checklist
                </h2>
                <span className="mt-1 block text-sm text-mist sm:text-base">
                  O que resolver antes de cada parte. Fica salvo neste aparelho.
                </span>
              </span>
              <SectionChevron />
            </summary>
            <div className="pt-4">
              <Checklist sections={checklistSections} />

              <div data-city="brazil" className="mt-12 border-t border-line pt-6">
                <h3 className="font-semibold text-ink">Links úteis</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {usefulLinks.map((link) => (
                    <LinkChip key={link.href} link={link} />
                  ))}
                </div>
              </div>
            </div>
          </details>
        </section>

        {cities.map((city) => (
          <Chapter key={city.id} city={city} />
        ))}
      </main>

      <footer className="bg-night text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-display text-xl">{trip.title}</p>
          <p className="text-sm text-white/60">Paris · Londres · Lisboa · {trip.period}</p>
        </div>
      </footer>
    </>
  );
}
