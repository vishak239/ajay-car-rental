const ITEMS = [
  "MAHINDRA THAR 4X4",
  "HYUNDAI CRETA SX",
  "MARUTI SWIFT VXI",
  "TOYOTA INNOVA CRYSTA",
  "HONDA CITY ZX",
  "TATA NEXON EV",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="mask-fade-x flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } hover:[animation-play-state:paused]`}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-display text-[clamp(1.6rem,3.4vw,2.8rem)] uppercase tracking-[0.06em]">
                  {item}
                </span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Fleet ticker" className="relative border-y border-white/[0.07] bg-obsidian py-3">
      <div className="bg-gold py-3 text-obsidian">
        <Row />
      </div>
      <div className="py-4 text-white/25">
        <Row reverse />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-obsidian to-transparent" />
    </section>
  );
}
