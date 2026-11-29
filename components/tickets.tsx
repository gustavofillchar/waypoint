import Image from "next/image";
import type { Leg } from "@/lib/trip";
import { PlaneIcon, TrainIcon } from "./icons";

// Official logos from Wikimedia Commons, served from /public/logos.
const logos: Record<Leg["operator"], { src: string; width: number; height: number; className: string }> = {
  airfrance: { src: "/logos/airfrance.svg", width: 189, height: 18, className: "h-3.5" },
  eurostar: { src: "/logos/eurostar.svg", width: 1520, height: 347, className: "h-6" },
  ryanair: { src: "/logos/ryanair.svg", width: 244, height: 30, className: "h-4" },
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.625rem] font-semibold tracking-[0.12em] text-mist uppercase">{label}</dt>
      <dd className="mt-0.5 truncate font-mono text-sm font-medium text-ink tabular-nums">{value}</dd>
    </div>
  );
}

function Ticket({ leg }: { leg: Leg }) {
  const isTrain = leg.mode === "train";
  const Icon = isTrain ? TrainIcon : PlaneIcon;
  const logo = logos[leg.operator];

  return (
    <li
      data-city={leg.cities[1]}
      className="relative flex overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgb(14_24_48/0.08)]"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 px-5 pt-4">
          <Image
            src={logo.src}
            alt={leg.carrier}
            width={logo.width}
            height={logo.height}
            unoptimized
            className={`${logo.className} w-auto`}
          />
          <span className="flex items-center gap-1.5 rounded-full bg-(--accent-soft) px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-(--accent) uppercase">
            <Icon className="size-3.5" />
            {isTrain ? "Trem" : "Voo"}
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pt-4 pb-5">
          <div className="min-w-0">
            <p className="font-mono text-[2rem] leading-none font-semibold tracking-tight text-ink">{leg.from.code}</p>
            <p className="mt-1.5 text-sm leading-snug text-balance text-mist">{leg.from.place}</p>
          </div>
          <div aria-hidden className="flex w-14 items-center gap-1 text-(--accent) sm:w-20">
            <span className="h-0 flex-1 border-t-2 border-dotted border-current opacity-40" />
            <Icon className={`size-5 shrink-0 ${isTrain ? "" : "rotate-45"}`} />
            <span className="h-0 flex-1 border-t-2 border-dotted border-current opacity-40" />
          </div>
          <div className="min-w-0 text-right">
            <p className="font-mono text-[2rem] leading-none font-semibold tracking-tight text-ink">{leg.to.code}</p>
            <p className="mt-1.5 text-sm leading-snug text-balance text-mist">{leg.to.place}</p>
          </div>
        </div>

        {/* Perforation between the main ticket and the stub. */}
        <div aria-hidden className="relative h-0 border-t-2 border-dashed border-line">
          <span className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-frost" />
          <span className="absolute -top-2.5 -right-2.5 size-5 rounded-full bg-frost" />
        </div>

        <div className="px-5 pt-4 pb-5">
          <dl className="grid grid-cols-4 gap-3">
            <Field label="Data" value={leg.date.replace(/^[^,]+, /, "")} />
            <Field label={isTrain ? "Trem" : "Voo"} value={leg.number ?? "—"} />
            <Field label="Sai" value={leg.from.time} />
            <Field label="Chega" value={leg.to.time} />
          </dl>
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink/75">
            {leg.details.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-(--accent)/60" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function Tickets({ legs }: { legs: Leg[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {legs.map((leg) => (
        <Ticket key={leg.id} leg={leg} />
      ))}
    </ol>
  );
}
