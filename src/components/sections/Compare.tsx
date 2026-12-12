"use client";

import { useState } from "react";
import { skinPhotos } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Compare({ dict }: { dict: Dict }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="compare" style={{ "--pos": `${pos}%` } as React.CSSProperties} data-reveal>
      <PhotoFrame slot={skinPhotos.before} alt={dict.skin.before} placeholderLabel={dict.placeholder} sizes="(min-width: 56rem) 30rem, 90vw" />
      <PhotoFrame
        slot={skinPhotos.after}
        alt={dict.skin.after}
        placeholderLabel={dict.placeholder}
        sizes="(min-width: 56rem) 30rem, 90vw"
        className="compare__after"
      />
      <span className="compare__tag compare__tag--before">{dict.skin.before}</span>
      <span className="compare__tag compare__tag--after">{dict.skin.after}</span>
      <input
        className="compare__range"
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label={dict.skin.compareLabel}
        onChange={(e) => setPos(Number(e.target.value))}
      />
      <span className="compare__handle" aria-hidden="true" />
    </div>
  );
}
