"use client";

import { useId, useState } from "react";
import type { InteriorLayout } from "@/lib/interiorMatcher";

const BODY_PATH =
  "M80 100 C80 44 118 26 200 26 C282 26 320 44 320 100 L330 512 " +
  "C333 596 316 676 304 712 C298 730 268 736 200 736 C132 736 102 730 96 712 " +
  "C84 676 67 596 70 512 Z";

export default function InteriorCutaway({
  layout,
  compact = false,
}: {
  layout: InteriorLayout;
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState("cockpit");

  const rowCount = layout.rows.length;
  const cabinBottom = rowCount === 3 ? 545 : 470;
  const bootTop = cabinBottom + 18;
  const bootBottom = layout.body === "hatch" ? 664 : layout.body === "sedan" ? 708 : 690;

  const rowH = rowCount === 3 ? 88 : 104;
  const rowGap = rowCount === 3 ? 20 : 22;
  const rowStart = 224;
  const rowY = (index: number) => rowStart + index * (rowH + rowGap);

  const seatCenters = (count: number) => {
    if (count >= 3) return [104, 200, 296];
    if (count === 2) return [128, 272];
    return [200];
  };

  const callouts = [
    { id: "cockpit", label: "Driver Cockpit", detail: layout.cockpit, x: 68, y: 25.0 },
    ...layout.rows.map((row, index) => ({
      id: row.id,
      label: row.kind === "captain" ? "Captain Seats" : row.label,
      detail: `${row.seats} ${row.kind === "captain" ? "captain chairs" : "bench positions"} · ${row.label.toLowerCase()}`,
      x: 50,
      y: ((rowY(index) + rowH / 2) / 760) * 100,
    })),
    { id: "boot", label: "Boot Space", detail: layout.boot, x: 50, y: ((bootTop + 46) / 760) * 100 },
  ];

  const activeCallout = callouts.find((item) => item.id === active) ?? callouts[0];

  return (
    <div className="w-full">
      <div className={`relative mx-auto ${compact ? "w-full" : "w-[min(360px,66vw)]"}`}>
        <svg viewBox="0 0 400 760" className="h-auto w-full" role="img" aria-label={`${layout.title} top-down cutaway`}>
          <defs>
            <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#282830" />
              <stop offset="45%" stopColor="#141419" />
              <stop offset="100%" stopColor="#0a0a0e" />
            </linearGradient>
            <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b1b22" />
              <stop offset="100%" stopColor="#101015" />
            </linearGradient>
            <linearGradient id={`${uid}-seat`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9a7544" />
              <stop offset="52%" stopColor="#6f4f2b" />
              <stop offset="100%" stopColor="#3b2a17" />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fa6c9" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#7fa6c9" stopOpacity="0.04" />
            </linearGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="200" cy="700" rx="190" ry="70" fill={`url(#${uid}-shadow)`} />

          {/* body shell */}
          <path d={BODY_PATH} fill={`url(#${uid}-body)`} stroke="rgba(255,255,255,0.16)" strokeWidth="2" />

          {/* hood + boot panel lines */}
          <path d="M104 104 H296" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
          <path d="M112 60 H288" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

          {/* windshield + rear glass */}
          <path d="M108 140 Q200 122 292 140 L286 166 Q200 150 114 166 Z" fill={`url(#${uid}-glass)`} stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <path d={`M112 ${cabinBottom - 12} Q200 ${cabinBottom - 26} 288 ${cabinBottom - 12}`} stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" fill="none" />

          {/* cabin cutaway floor */}
          <path
            d={`M100 158 H300 L306 ${cabinBottom} Q200 ${cabinBottom + 26} 94 ${cabinBottom} Z`}
            fill={`url(#${uid}-floor)`}
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1.5"
          />

          {/* dashboard */}
          <path d="M104 166 Q200 150 296 166 L296 186 Q200 172 104 186 Z" fill="#20202a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <rect x="150" y="168" width="100" height="12" rx="5" fill="#0d0d12" stroke="rgba(245,158,11,0.35)" strokeWidth="1" />

          {/* steering wheel (right-hand drive) */}
          <circle cx="268" cy="192" r="24" fill="none" stroke="#2e2e38" strokeWidth="8" />
          <circle cx="268" cy="192" r="24" fill="none" stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" />
          <circle cx="268" cy="192" r="6" fill="#3a3a46" />
          <path d="M268 168 V186 M247 200 L263 195 M289 200 L273 195" stroke="#3a3a46" strokeWidth="4.5" strokeLinecap="round" />

          {/* centre console */}
          <rect x="186" y="226" width="28" height={rowH + 10} rx="10" fill="#17171e" stroke="rgba(255,255,255,0.10)" />
          <circle cx="200" cy="244" r="6" fill="#2c2c36" stroke="rgba(245,158,11,0.5)" strokeWidth="1.2" />

          {/* rows of seats */}
          {layout.rows.map((row, index) => {
            const y = rowY(index);
            const centers = seatCenters(row.seats);
            const width = row.seats >= 3 ? 74 : 86;
            return (
              <g key={row.id}>
                {centers.map((cx, seatIndex) => (
                  <g key={seatIndex}>
                    <rect
                      x={cx - width / 2}
                      y={y}
                      width={width}
                      height={rowH}
                      rx={row.kind === "captain" ? 22 : 16}
                      fill={`url(#${uid}-seat)`}
                      stroke="rgba(0,0,0,0.5)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x={cx - width / 2 + 8}
                      y={y + 8}
                      width={width - 16}
                      height={rowH - 16}
                      rx={row.kind === "captain" ? 16 : 11}
                      fill="rgba(255,255,255,0.05)"
                      stroke="rgba(245,158,11,0.28)"
                      strokeWidth="1"
                    />
                    <path
                      d={`M${cx - width / 2 + 14} ${y + rowH * 0.34} H${cx + width / 2 - 14} M${cx - width / 2 + 14} ${y + rowH * 0.66} H${cx + width / 2 - 14}`}
                      stroke="rgba(245,158,11,0.30)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    {row.kind === "captain" && (
                      <>
                        <rect x={cx - width / 2 - 9} y={y + 18} width="8" height={rowH - 36} rx="4" fill="#241a10" />
                        <rect x={cx + width / 2 + 1} y={y + 18} width="8" height={rowH - 36} rx="4" fill="#241a10" />
                      </>
                    )}
                  </g>
                ))}
              </g>
            );
          })}

          {/* off-road roll cage */}
          {layout.body === "offroad" && (
            <g stroke="rgba(245,158,11,0.35)" strokeWidth="3" fill="none">
              <path d={`M104 168 L104 ${cabinBottom - 6} M296 168 L296 ${cabinBottom - 6}`} />
              <path d={`M104 168 Q200 140 296 168`} />
              <path d={`M104 ${cabinBottom - 6} Q200 ${cabinBottom - 34} 296 ${cabinBottom - 6}`} />
            </g>
          )}

          {/* EV battery pack */}
          {layout.body === "ev" && (
            <g>
              <rect x="118" y={cabinBottom - 6} width="164" height="34" rx="8" fill="#0e1a1a" stroke="rgba(52,211,153,0.35)" strokeWidth="1.2" />
              {[0, 1, 2, 3, 4].map((cell) => (
                <rect key={cell} x={126 + cell * 31} y={cabinBottom} width="24" height="22" rx="4" fill="rgba(52,211,153,0.10)" stroke="rgba(52,211,153,0.25)" />
              ))}
              <circle cx="330" cy="330" r="9" fill="#0e1a1a" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5" />
            </g>
          )}

          {/* boot */}
          <rect
            x="112"
            y={bootTop}
            width="176"
            height={bootBottom - bootTop}
            rx="14"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />
          <text x="200" y={bootTop + (bootBottom - bootTop) / 2 + 4} textAnchor="middle" fill="rgba(255,255,255,0.28)" fontSize="11" letterSpacing="3">
            BOOT
          </text>

          {/* mirrors */}
          <rect x="52" y="150" width="18" height="10" rx="4" fill="#1a1a21" stroke="rgba(255,255,255,0.14)" />
          <rect x="330" y="150" width="18" height="10" rx="4" fill="#1a1a21" stroke="rgba(255,255,255,0.14)" />

          {/* door seams */}
          <path d="M78 180 V470 M322 180 V470" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
        </svg>

        {!compact &&
          callouts.map((callout) => {
            const isActive = callout.id === active;
            return (
              <button
                key={callout.id}
                type="button"
                onClick={() => setActive(callout.id)}
                aria-label={`${callout.label}: ${callout.detail}`}
                aria-pressed={isActive}
                style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
                className="absolute z-10 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition"
              >
                <span
                  className={`absolute inset-0 rounded-full border transition ${
                    isActive ? "border-gold/70 bg-gold/20" : "border-white/25 bg-black/40"
                  }`}
                />
                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-gold" : "bg-white/60"}`} />
                {isActive && <span className="absolute inset-0 animate-pulse-ring rounded-full border border-gold/50" />}
              </button>
            );
          })}
      </div>

      {!compact && (
        <div className="mx-auto mt-5 flex w-[min(460px,88vw)] items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <p className="text-[11px] leading-relaxed text-white/55">
            <span className="font-semibold uppercase tracking-[0.14em] text-white">{activeCallout.label}</span>
            <span className="mx-1.5 text-gold/50">/</span>
            {activeCallout.detail}
          </p>
        </div>
      )}
    </div>
  );
}
