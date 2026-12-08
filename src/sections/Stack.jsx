import { stack } from "../data.js";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <header className="section-head">
          <h2>Tools I reach for</h2>
          <p>Java and JavaScript for most things, Python when there's a model involved.</p>
        </header>
        <dl className="stack">
          {stack.map((g) => (
            <div key={g.group} className="stack-row">
              <dt>{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
