import { business } from "@/content/business";
import type { Dict, Locale } from "@/content/dictionaries";
import { fillTemplate } from "@/lib/whatsapp";

export function Proof({ dict, locale }: { dict: Dict; locale: Locale }) {
  const p = business.proof;
  const items = [
    { value: locale === "id" ? p.rating : p.ratingEn, label: dict.proof.ratingLabel, note: fillTemplate(dict.proof.ratingNote, { count: String(p.reviewCount) }) },
    { value: locale === "id" ? p.posts : p.postsEn, label: dict.proof.postsLabel, note: dict.proof.postsNote },
    { value: String(business.areas.length), label: dict.proof.areasLabel, note: dict.proof.areasNote },
    { value: "7/7", label: dict.proof.hoursLabel, note: dict.proof.hoursNote },
  ];
  return (
    <section className="proof" aria-label="Ellenova Makeup">
      <div className="container">
        <ul className="proof__list" data-stagger>
          {items.map((it) => (
            <li className="proof__item" key={it.label} data-stagger-item>
              <span className="proof__value">{it.value}</span>
              <span className="proof__label">{it.label}</span>
              <span className="proof__note">{it.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
