import { business, galleryPhotos } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Portfolio({ dict }: { dict: Dict }) {
  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title" data-rail-section>
      <div className="container portfolio__head">
        <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
          <p className="kicker">{dict.portfolio.kicker}</p>
          <h2 id="portfolio-title" className="h2">{dict.portfolio.title}</h2>
          <p className="lead">{dict.portfolio.lead}</p>
        </div>
        <a className="text-link" href={business.instagram.url} target="_blank" rel="noopener noreferrer">
          {dict.portfolio.more} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="rail" data-rail tabIndex={0} aria-label={dict.portfolio.kicker}>
        {galleryPhotos.map((slot, i) => (
          <div className="rail__item" key={slot.id}>
            <PhotoFrame
              slot={slot}
              alt={`${dict.portfolio.kicker} Ellenova Makeup ${i + 1}`}
              placeholderLabel={dict.placeholder}
              sizes="(min-width: 56rem) 26rem, 72vw"
            />
          </div>
        ))}
      </div>
      <div className="container">
        <p className="rail__hint">{dict.portfolio.hint} →</p>
      </div>
    </section>
  );
}
