import { images } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { fillTemplate, waLink } from "@/lib/whatsapp";
import { PaesDivider } from "@/components/ui/Paes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Services({ dict }: { dict: Dict }) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <PaesDivider />
          <p className="kicker">{dict.services.kicker}</p>
          <h2 id="services-title" className="h2">{dict.services.title}</h2>
        </div>
        <ul className="svc-grid" data-stagger>
          {dict.services.items.map((s) => {
            const href = waLink(fillTemplate(dict.wa.service, { service: s.name })) ?? "#contact";
            return (
              <li key={s.key} data-stagger-item>
                <a className="svc-card" href={href} target="_blank" rel="noopener noreferrer" data-cta={`service-${s.key}`}>
                  <PhotoFrame src={images.services[s.key]} alt={s.alt} sizes="(min-width: 56rem) 22vw, 46vw" />
                  <span className="svc-card__body">
                    <span className="svc-card__name">{s.name}</span>
                    <span className="svc-card__note">{s.body}</span>
                  </span>
                  <span className="svc-card__ask" aria-hidden="true">
                    {dict.services.ask} →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
