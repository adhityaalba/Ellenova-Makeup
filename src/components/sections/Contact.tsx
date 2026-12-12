import { business } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { PaesDivider } from "@/components/ui/Paes";
import { WaButton } from "@/components/ui/WaButton";

export function Contact({ dict }: { dict: Dict }) {
  const a = business.address;
  return (
    <footer id="contact" className="velvet on-dark" aria-labelledby="contact-title">
      <div className="section">
        <div className="container contact__grid">
          <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
            <PaesDivider />
            <p className="kicker">{dict.contact.kicker}</p>
            <h2 id="contact-title" className="h2">{dict.contact.title}</h2>
            <p className="lead">{dict.contact.body}</p>
            <div>
              <WaButton message={dict.wa.general} label={dict.cta.primary} variant="light" source="contact" />
            </div>
          </div>
          <dl className="contact__info" data-reveal>
            <div>
              <dt>{dict.contact.address}</dt>
              <dd>
                {a.street}, {a.locality}, {a.region} {a.postalCode}
              </dd>
              <dd>
                <a className="text-link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {dict.contact.directions} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>{dict.contact.hours}</dt>
              <dd>{dict.contact.hoursValue}</dd>
            </div>
            <div>
              <dt>{dict.contact.phone}</dt>
              <dd>{business.phoneDisplay}</dd>
            </div>
            <div>
              <dt>{dict.contact.links}</dt>
              <dd className="contact__links">
                <a className="text-link" href={business.instagram.url} target="_blank" rel="noopener noreferrer">{business.instagram.handle}</a>
                <a className="text-link" href={business.attire.url} target="_blank" rel="noopener noreferrer">{business.attire.handle}</a>
                <a className="text-link" href={business.linktree} target="_blank" rel="noopener noreferrer">linktr.ee/ellenova.makeup</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="footer">
        <div className="container">
          <span>© 2026 {business.name} · {dict.footer.rights}</span>
          <span>{business.artist} — {dict.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
