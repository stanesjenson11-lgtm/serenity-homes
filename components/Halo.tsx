import { RING_D, RING_TRACE, RING_VIEWBOX } from "./brand";

/** The logo's gold ring. The mask's centre line lets CSS or GSAP "draw" it in. */
export function Halo({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={`halo-ring ${className}`} viewBox={RING_VIEWBOX} aria-hidden="true" focusable="false">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="270" y="110" width="280" height="230">
          <path className="halo-trace" d={RING_TRACE} pathLength={1} fill="none" stroke="#fff" strokeWidth={26} />
        </mask>
      </defs>
      <path d={RING_D} fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}
