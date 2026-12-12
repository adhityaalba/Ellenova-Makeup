import type { Dict } from "@/content/dictionaries";

export function Faq({ dict }: { dict: Dict }) {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="section-head" data-reveal>
          <p className="kicker">{dict.faq.kicker}</p>
          <h2 id="faq-title" className="h2">{dict.faq.title}</h2>
        </div>
        <div className="faq__list" data-reveal>
          {dict.faq.items.map((f, i) => (
            <details className="faq__item" key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
