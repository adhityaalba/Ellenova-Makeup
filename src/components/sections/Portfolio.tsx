import { business, images } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Portfolio({ dict }: { dict: Dict }) {
  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title">
      <div className="container portfolio__head" data-reveal>
        <div>
          <p className="kicker">{dict.portfolio.kicker}</p>
          <h2 id="portfolio-title" className="h2">{dict.portfolio.title}</h2>
        </div>
        <a className="text-link" href={business.instagram.url} target="_blank" rel="noopener noreferrer">
          {dict.portfolio.more} {business.instagram.handle} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="container">
        <ul className="mosaic" data-stagger>
          {images.portfolio.map((src, i) => (
            <li className={`mosaic__item mosaic__item--${i + 1}`} key={src} data-stagger-item>
              <PhotoFrame src={src} alt={dict.portfolio.alts[i]} sizes="(min-width: 56rem) 33vw, 50vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
