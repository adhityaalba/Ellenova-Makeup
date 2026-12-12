import type { Dict } from "@/content/dictionaries";

export function Process({ dict }: { dict: Dict }) {
  return (
    <section id="booking" className="section" aria-labelledby="process-title">
      <div className="container process__layout">
        <div className="section-head" data-reveal>
          <p className="kicker">{dict.process.kicker}</p>
          <h2 id="process-title" className="h2">{dict.process.title}</h2>
        </div>
        <ol className="process__list" data-process>
          <svg className="process__line" viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M5,0 V100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" data-process-line />
          </svg>
          {dict.process.steps.map((s) => (
            <li className="process__step" key={s.name} data-process-step>
              <h3 className="h3">{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
