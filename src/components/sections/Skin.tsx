import type { Dict } from "@/content/dictionaries";
import { WaButton } from "@/components/ui/WaButton";
import { Compare } from "./Compare";

export function Skin({ dict }: { dict: Dict }) {
  return (
    <section className="section skin" aria-labelledby="skin-title">
      <div className="container skin__layout">
        <Compare dict={dict} />
        <div className="section-head" style={{ marginBottom: 0 }} data-reveal>
          <p className="kicker">{dict.skin.kicker}</p>
          <h2 id="skin-title" className="h2">{dict.skin.title}</h2>
          <p className="lead">{dict.skin.body}</p>
          <ol className="skin__steps">
            {dict.skin.steps.map((s) => (
              <li key={s.name}>
                <strong>{s.name}</strong>
                <span>{s.body}</span>
              </li>
            ))}
          </ol>
          <p className="skin__note">{dict.skin.note}</p>
          <div>
            <WaButton message={dict.wa.skin} label={dict.skin.ask} source="skin" />
          </div>
        </div>
      </div>
    </section>
  );
}
