/**
 * Kenyan pattern library for the Karibu kit. Every motif is drawn only in the
 * existing Karibu tokens, so each one follows the light and dark themes. They
 * are decoration: hidden from screen readers unless noted, and the heading or
 * copy beside them carries the meaning.
 *
 * - KikoiRule: woven coastal stripes as a thin rule (the `.kikoi` class)
 * - BeadRing: concentric Maasai beadwork rings
 * - BeadBand: a band of beaded triangles and diamonds, like a collar's edge
 * - Contours: Mount Kenya style contour lines for quiet depth
 * - KenyaMap: the country outline with the host cities pinned (labelled)
 */
import { useId, type ReactNode } from "react";
import { clsx } from "clsx";
import { CITIES, KENYA_LAMU, KENYA_MAINLAND, MOUNT_KENYA } from "./kenya-paths";

export function KikoiRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={clsx("kikoi h-1.5 w-full", className)} />;
}

const BEAD_COLOURS = ["var(--clay)", "var(--ink)", "var(--paper-card)", "var(--clay-light)", "var(--sand-2)", "var(--clay-dark)"];

export function BeadRing({ size = 320, rings = 7, className }: { size?: number; rings?: number; className?: string }) {
  const c = 100;
  const items: ReactNode[] = [];
  for (let r = 0; r < rings; r++) {
    const radius = 16 + r * (80 / rings);
    const n = Math.round((2 * Math.PI * radius) / 7.2);
    const fill = BEAD_COLOURS[r % BEAD_COLOURS.length];
    const beadR = 2.3 + (r % 2) * 0.4;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r * 0.3;
      items.push(
        <circle key={`${r}-${i}`} cx={(c + Math.cos(a) * radius).toFixed(2)} cy={(c + Math.sin(a) * radius).toFixed(2)} r={beadR} fill={fill} />,
      );
    }
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" width={size} height={size} className={className}>
      <circle cx={c} cy={c} r={9} fill="var(--clay)" />
      <circle cx={c} cy={c} r={4} fill="var(--paper-card)" />
      {items}
    </svg>
  );
}

/** A horizontal band of beaded triangles, like the edge of a Maasai collar. */
export function BeadBand({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const bg = tone === "dark" ? "var(--panel-dark)" : "var(--paper-alt)";
  const a = "var(--clay)";
  const b = tone === "dark" ? "var(--on-panel-dark)" : "var(--ink)";
  const d = "var(--clay-light)";
  const id = useId();
  return (
    <svg aria-hidden="true" className={clsx("block h-6 w-full", className)} preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="48" height="24" patternUnits="userSpaceOnUse">
          <rect width="48" height="24" fill={bg} />
          <path d="M0 24 12 4 24 24Z" fill={a} />
          <path d="M24 24 36 4 48 24Z" fill={b} />
          <circle cx="24" cy="7" r="2.6" fill={d} />
          <circle cx="0" cy="7" r="2.6" fill={d} />
          <circle cx="48" cy="7" r="2.6" fill={d} />
          <path d="M12 13 15 17 12 21 9 17Z" fill="var(--paper-card)" />
          <path d="M36 13 39 17 36 21 33 17Z" fill={tone === "dark" ? "var(--panel-dark)" : "var(--paper-card)"} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Topographic contour lines around a summit, for quiet depth behind a section. */
export function Contours({ className, stroke = "var(--sand-2)" }: { className?: string; stroke?: string }) {
  const rings = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg aria-hidden="true" viewBox="0 0 800 800" className={className} fill="none">
      {rings.map((i) => {
        const r = 30 + i * 28;
        const w = 1 + (i % 4 === 0 ? 0.6 : 0);
        // A gently irregular loop so it reads as terrain, not a target.
        const k = (n: number) => r + Math.sin(i * 1.7 + n) * (6 + i * 1.4);
        const d = `M ${400 - k(0)} 400 C ${400 - k(1)} ${400 - k(2) * 0.9}, ${400 + k(3) * 0.6} ${400 - k(4)}, ${400 + k(5)} ${400 - k(6) * 0.2} S ${400 + k(7) * 0.4} ${400 + k(8)}, ${400 - k(0)} 400 Z`;
        return <path key={i} d={d} stroke={stroke} strokeWidth={w} />;
      })}
    </svg>
  );
}

/**
 * The outline of Kenya with Mount Kenya and the three host cities. Natural
 * Earth 1:50m (public domain). Labelled, so it is exposed as an image unless
 * `label` is off, in which case it is decoration.
 */
export function KenyaMap({
  className,
  showCities = true,
  stroke = "var(--ink)",
  fill = "transparent",
  label = true,
}: { className?: string; showCities?: boolean; stroke?: string; fill?: string; label?: boolean }) {
  const beads = useId();
  return (
    <svg
      viewBox="-20 -10 540 650"
      className={className}
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : "true"}
      aria-label={label ? "Map of Kenya with Nairobi, Mombasa and Kisumu marked" : undefined}
    >
      <defs>
        <pattern id={beads} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1.6" fill="var(--clay)" opacity="0.35" />
        </pattern>
      </defs>
      <path d={KENYA_MAINLAND} fill={fill} />
      <path d={KENYA_MAINLAND} fill={`url(#${beads})`} />
      <path d={KENYA_MAINLAND} fill="none" stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
      <path d={KENYA_LAMU} fill="none" stroke={stroke} strokeWidth={2} strokeLinejoin="round" />
      <g transform={`translate(${MOUNT_KENYA.x} ${MOUNT_KENYA.y})`}>
        <path d="M-22 10 -6 -10 0 -18 6 -10 22 10Z" fill={stroke} />
        <path d="M-6 -10 0 -18 6 -10 3 -8 0 -11 -3 -8Z" fill="var(--paper-card)" />
        {label && (
          <text x="28" y="5" fontSize="19" fill="var(--ink-soft)" fontFamily="var(--font-inter-stack)">
            Mount Kenya
          </text>
        )}
      </g>
      {showCities &&
        CITIES.map((c) => (
          <g key={c.name} transform={`translate(${c.x} ${c.y})`}>
            <circle r="16" fill="var(--clay)" opacity="0.18" />
            <circle r="7" fill="var(--clay)" stroke="var(--paper-card)" strokeWidth="3" />
            {label && (
              <text
                x={c.name === "Mombasa" ? -16 : 16}
                y={c.name === "Mombasa" ? -18 : 5}
                textAnchor={c.name === "Mombasa" ? "end" : "start"}
                fontSize="23"
                fontWeight="600"
                fill="var(--ink)"
                fontFamily="var(--font-inter-stack)"
              >
                {c.name}
              </text>
            )}
          </g>
        ))}
    </svg>
  );
}
