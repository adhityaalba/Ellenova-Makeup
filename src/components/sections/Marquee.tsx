import type { Dict } from "@/content/dictionaries";

/** Pita nama gaya riasan yang bergerak pelan (CSS, berhenti saat reduced-motion). */
export function Marquee({ dict }: { dict: Dict }) {
  const row = dict.marquee;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <ul key={n}>
            {row.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
