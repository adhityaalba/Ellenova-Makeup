/**
 * Motif garis paes Solo Putri: penitis, pengapit, gajahan di tengah, lalu simetris.
 * Dipakai sebagai pemisah section dan ornamen placeholder foto.
 */
export const PAES_PATH =
  "M0,10 H62 Q64,14 68,19 Q72,14 74,10 Q77,18 82,25 Q87,18 90,10 C91,31 109,31 110,10 Q113,18 118,25 Q123,18 126,10 Q128,14 132,19 Q136,14 138,10 H200";

export function PaesDivider({ className = "paes-divider" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 32" fill="none" aria-hidden="true" data-draw>
      <path d={PAES_PATH} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path d="M100,2 l2.5,2.5 -2.5,2.5 -2.5,-2.5z" fill="currentColor" />
    </svg>
  );
}

export function PaesOrnament({ className = "photo__ornament" }: { className?: string }) {
  return (
    <svg className={className} viewBox="56 0 88 34" fill="none" aria-hidden="true">
      <path
        d="M56,10 H62 Q64,14 68,19 Q72,14 74,10 Q77,18 82,25 Q87,18 90,10 C91,31 109,31 110,10 Q113,18 118,25 Q123,18 126,10 Q128,14 132,19 Q136,14 138,10 H144"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path d="M100,1 l3,3 -3,3 -3,-3z" fill="currentColor" />
    </svg>
  );
}

/** Lengkung ogee (pucuk gunungan) untuk bingkai foto hero. */
export const OGEE_BBOX =
  "M0,1 L0,0.3 C0,0.16 0.22,0.12 0.36,0.08 C0.44,0.055 0.48,0.03 0.5,0 C0.52,0.03 0.56,0.055 0.64,0.08 C0.78,0.12 1,0.16 1,0.3 L1,1 Z";

export function OgeeClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <clipPath id="ogee-clip" clipPathUnits="objectBoundingBox">
          <path d={OGEE_BBOX} />
        </clipPath>
      </defs>
    </svg>
  );
}

export function OgeeOutline() {
  return (
    <svg className="hero__frame-line" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true" data-draw>
      <path
        d="M0,100 L0,30 C0,16 22,12 36,8 C44,5.5 48,3 50,0 C52,3 56,5.5 64,8 C78,12 100,16 100,30 L100,100"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
