import type { Dict } from "@/content/dictionaries";
import { heroPhoto } from "@/content/business";
import { OgeeClipDefs, OgeeOutline } from "@/components/ui/Paes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { WaButton } from "@/components/ui/WaButton";

export function Hero({ dict }: { dict: Dict }) {
  return (
    <section className="hero velvet on-dark" aria-labelledby="hero-title" data-hero>
      <OgeeClipDefs />
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="kicker" data-hero-fade>
            {dict.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="h-hero hero__title">
            <span className="line">
              <span data-hero-line>{dict.hero.titleA}</span>
            </span>
            <span className="line">
              <span data-hero-line>
                <em>{dict.hero.titleB}</em>
              </span>
            </span>
          </h1>
          <p className="lead" data-hero-fade>
            {dict.hero.lead}
          </p>
          <div className="hero__actions" data-hero-fade>
            <WaButton message={dict.wa.general} label={dict.cta.primary} variant="light" source="hero" />
            <a className="text-link" href="#looks">
              {dict.hero.secondary} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero__frame" data-hero-frame>
          <OgeeOutline />
          <PhotoFrame slot={heroPhoto} alt={dict.hero.photoAlt} placeholderLabel={dict.placeholder} sizes="(min-width: 56rem) 26rem, 90vw" priority />
          <div className="curtain" aria-hidden="true" data-curtain>
            <span />
            <span />
          </div>
        </div>
      </div>
      <p className="hero__monument" aria-hidden="true" data-monument>
        Ellenova
      </p>
      <p className="hero__scroll" aria-hidden="true">
        Scroll
      </p>
    </section>
  );
}
