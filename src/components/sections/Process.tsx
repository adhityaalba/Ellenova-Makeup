import type { Dict } from "@/content/dictionaries";

export function Process({ dict }: { dict: Dict }) {
  return (
    <section id="booking" className="section process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="kicker">{dict.process.kicker}</p>
          <h2 id="process-title" className="h2">{dict.process.title}</h2>
        </div>
        <ol className="steps" data-process>
          <svg className="steps__line" viewBox="0 0 100 2" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0,1 H100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" data-process-line />
          </svg>
          {dict.process.steps.map((s, i) => (
            <li className="step" key={s} data-process-step>
              <span className="step__num">{["i", "ii", "iii", "iv", "v"][i]}</span>
              <span className="step__name">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
