import { business } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { WaButton } from "@/components/ui/WaButton";

export function Attire({ dict }: { dict: Dict }) {
  return (
    <section className="section velvet on-dark" aria-labelledby="attire-title">
      <div className="container attire__inner">
        <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
          <p className="kicker">{dict.attire.kicker}</p>
          <h2 id="attire-title" className="h2">{dict.attire.title}</h2>
        </div>
        <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
          <p className="lead">{dict.attire.body}</p>
          <div className="attire__actions">
            <WaButton message={dict.wa.attire} label={dict.attire.ask} variant="light" source="attire" />
            <a className="text-link" href={business.attire.url} target="_blank" rel="noopener noreferrer">
              {dict.attire.link} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
