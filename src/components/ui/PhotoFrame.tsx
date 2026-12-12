import Image from "next/image";
import type { PortfolioSlot } from "@/content/business";
import { PaesOrnament } from "./Paes";

type Props = {
  slot: PortfolioSlot;
  alt: string;
  placeholderLabel: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Menampilkan foto portofolio asli bila tersedia; jika belum, placeholder
 * berlabel jujur (bukan gambar AI yang diklaim sebagai hasil riasan).
 */
export function PhotoFrame({ slot, alt, placeholderLabel, sizes, priority, className = "" }: Props) {
  if (slot.src) {
    return (
      <div className={`photo ${className}`}>
        <Image src={slot.src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className={`photo photo--placeholder photo--${slot.tone} ${className}`} role="img" aria-label={`${alt} — ${placeholderLabel}`}>
      <PaesOrnament />
      <span className="photo__label" aria-hidden="true">
        {placeholderLabel}
      </span>
    </div>
  );
}
