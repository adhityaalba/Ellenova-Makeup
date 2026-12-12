import type { Dict } from "@/content/dictionaries";
import { LookSelector } from "./LookSelector";

export function Looks({ dict }: { dict: Dict }) {
  return (
    <section id="looks" className="section velvet on-dark" aria-labelledby="looks-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="kicker">{dict.looks.kicker}</p>
          <h2 id="looks-title" className="h2">{dict.looks.title}</h2>
          <p className="lead">{dict.looks.lead}</p>
        </div>
        <LookSelector dict={dict} />
      </div>
    </section>
  );
}
