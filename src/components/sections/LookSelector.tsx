"use client";

import { useRef, useState } from "react";
import { images, looks, type LookId } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { fillTemplate } from "@/lib/whatsapp";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { WaButton } from "@/components/ui/WaButton";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function LookSelector({ dict }: { dict: Dict }) {
  const [active, setActive] = useState<LookId>("solo");
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const item = dict.looks.items[active];

  const select = async (next: LookId) => {
    if (next === active) return;
    const stage = stageRef.current;
    if (!stage || reduceMotion()) {
      setActive(next);
      return;
    }
    const { gsap } = await import("gsap");
    const photo = stage.querySelector("[data-look-photo]");
    const panel = stage.querySelector("[data-look-panel]");
    gsap
      .timeline()
      .to(photo, { clipPath: "inset(0 50% 0 50%)", duration: 0.45, ease: "power3.in" })
      .to(panel, { autoAlpha: 0, y: 12, duration: 0.3, ease: "power2.in" }, 0)
      .add(() => setActive(next))
      .fromTo(photo, { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: 0.8, ease: "expo.out" }, "+=0.05")
      .fromTo(panel, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, "<0.1");
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const nextIndex = (index + dir + looks.length) % looks.length;
    tabsRef.current[nextIndex]?.focus();
    void select(looks[nextIndex]);
  };

  return (
    <div className="looks__layout">
      <div className="looks__tabs" role="tablist" aria-label={dict.looks.kicker}>
        {looks.map((id, i) => (
          <button
            key={id}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            id={`look-tab-${id}`}
            className="look-tab"
            type="button"
            role="tab"
            aria-selected={active === id}
            aria-controls="look-panel"
            tabIndex={active === id ? 0 : -1}
            onClick={() => void select(id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="look-tab__tag">{dict.looks.items[id].tag}</span>
            <span className="look-tab__name">{dict.looks.items[id].name}</span>
          </button>
        ))}
      </div>

      <div className="looks__stage" ref={stageRef} id="look-panel" role="tabpanel" aria-labelledby={`look-tab-${active}`}>
        <div className="looks__photo" data-look-photo>
          {looks.map((id) => (
            <PhotoFrame
              key={id}
              src={images.looks[id]}
              alt={id === active ? item.alt : ""}
              sizes="(min-width: 56rem) 34vw, 92vw"
              className={id === active ? "is-active" : ""}
            />
          ))}
        </div>
        <div className="looks__panel" data-look-panel>
          <p className="look-tab__tag">{item.tag}</p>
          <h3 className="h3 looks__name">{item.name}</h3>
          <ul className="looks__points">
            {item.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <div>
            <WaButton
              message={fillTemplate(dict.wa.look, { service: item.name })}
              label={fillTemplate(dict.looks.ask, { look: item.name })}
              variant="light"
              source={`look-${active}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
