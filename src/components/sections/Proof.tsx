import { business } from "@/content/business";
import type { Dict, Locale } from "@/content/dictionaries";

export function Proof({ dict, locale }: { dict: Dict; locale: Locale }) {
  const p = business.proof;
  const items = [
    { value: locale === "id" ? p.rating : p.ratingEn, label: dict.proof.ratingLabel, star: true },
    { value: `${locale === "id" ? p.posts : p.postsEn}+`, label: dict.proof.postsLabel },
    { value: String(business.areas.length), label: dict.proof.areasLabel },
    { value: "7/7", label: dict.proof.hoursLabel },
  ];
  return (
    <section className="proof" aria-label="Ellenova Makeup">
      <div className="container">
        <ul className="proof__list" data-stagger>
          {items.map((it) => (
            <li className="proof__item" key={it.label} data-stagger-item>
              <span className="proof__value">
                {it.value}
                {it.star && <span className="proof__star" aria-hidden="true">★</span>}
              </span>
              <span className="proof__label">{it.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
