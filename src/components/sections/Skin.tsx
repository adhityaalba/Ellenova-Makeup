import { images } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { WaButton } from "@/components/ui/WaButton";

export function Skin({ dict }: { dict: Dict }) {
  return (
    <section className="section skin" aria-labelledby="skin-title">
      <div className="container skin__layout">
        <div className="skin__media" data-reveal>
          <PhotoFrame src={images.skin} alt={dict.skin.alt} sizes="(min-width: 56rem) 40vw, 92vw" className="skin__photo" />
        </div>
        <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
          <p className="kicker">{dict.skin.kicker}</p>
          <h2 id="skin-title" className="h2">{dict.skin.title}</h2>
          <ul className="chips">
            {dict.skin.chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div>
            <WaButton message={dict.wa.skin} label={dict.skin.ask} source="skin" />
          </div>
        </div>
      </div>
    </section>
  );
}
