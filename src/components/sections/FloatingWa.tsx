"use client";

import { useEffect, useState } from "react";
import { WaButton } from "@/components/ui/WaButton";

/** Tombol WA melayang di mobile; disembunyikan saat hero atau kontak terlihat agar tidak menumpuk CTA. */
export function FloatingWa({ message, label }: { message: string; label: string }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const targets = [document.querySelector("[data-hero]"), document.getElementById("contact")].filter(Boolean) as Element[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setHidden(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <div className="wa-float" data-hidden={hidden}>
      <WaButton message={message} label={label} source="floating" />
    </div>
  );
}
