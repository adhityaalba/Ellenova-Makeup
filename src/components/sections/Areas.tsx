import { business } from "@/content/business";
import type { Dict } from "@/content/dictionaries";

export function Areas({ dict }: { dict: Dict }) {
  return (
    <section className="section areas" aria-labelledby="areas-title">
      <div className="container areas__inner">
        <div data-reveal>
          <p className="kicker">{dict.areas.kicker}</p>
          <h2 id="areas-title" className="h2">{dict.areas.title}</h2>
        </div>
        <ul className="areas__list" data-stagger>
          {business.areas.map((a) => (
            <li key={a} data-stagger-item>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
