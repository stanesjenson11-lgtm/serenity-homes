// A simple maple leaf, after the falling leaves in the logo's tree.
const LEAF =
  "M12 1.5l1.6 3.6 2.4-1-0.6 4.4 3.3-2.3-0.4 2.6 3.2 0.2-2.4 3 1.4 1.2-4.3 1.6 0.8 2.1-4-0.9v5.5h-2v-5.5l-4 0.9 0.8-2.1-4.3-1.6 1.4-1.2-2.4-3 3.2-0.2-0.4-2.6 3.3 2.3-0.6-4.4 2.4 1z";

const spots = [
  { left: "8%", top: "6%", s: "2.25rem" },
  { left: "22%", top: "0%", s: "1.5rem" },
  { left: "64%", top: "4%", s: "1.75rem" },
  { left: "78%", top: "12%", s: "2.5rem" },
  { left: "90%", top: "2%", s: "1.25rem" },
  { left: "44%", top: "0%", s: "1.4rem" },
];

/** Drift is added by the Motion component (data-fx="leaves"); still leaves otherwise. */
export function Leaves() {
  return (
    <div className="leaves" data-fx="leaves" aria-hidden="true">
      {spots.map((p, i) => (
        <svg
          key={i}
          className="leaf"
          viewBox="0 0 24 24"
          style={{ left: p.left, top: p.top, "--s": p.s } as React.CSSProperties}
        >
          <path fill="currentColor" d={LEAF} />
        </svg>
      ))}
    </div>
  );
}
