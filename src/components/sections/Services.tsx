import type { Dict } from "@/content/dictionaries";
import { fillTemplate, waLink } from "@/lib/whatsapp";
import { PaesDivider } from "@/components/ui/Paes";

export function Services({ dict }: { dict: Dict }) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <PaesDivider />
          <p className="kicker">{dict.services.kicker}</p>
          <h2 id="services-title" className="h2">{dict.services.title}</h2>
          <p className="lead">{dict.services.lead}</p>
        </div>
        <ul className="services__list" data-stagger>
          {dict.services.items.map((s) => {
            const href = waLink(fillTemplate(dict.wa.service, { service: s.name }));
            return (
              <li className="service-row" key={s.key} data-stagger-item>
                <h3 className="h3">{s.name}</h3>
                <p>{s.body}</p>
                {href && (
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer" data-cta={`service-${s.key}`}>
                    {dict.services.ask} <span aria-hidden="true">→</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
