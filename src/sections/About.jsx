import { numbers, roles } from "../data.js";

export default function About() {
  return (
    <section id="about" className="section section-about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2>About</h2>
          <p className="about-lead">
            I'm a final-year computer science student at Medicaps University who
            started a company before finishing a degree.
          </p>
          <p>
            Most of my work sits on the server: designing schemas, writing APIs,
            wiring in AI models and making sure things stay quick under real
            traffic. Through Codeshor Technologies I build sites and products for businesses, so I
            also care about the front end and the people who use it.
          </p>
          <p>
            Outside client work I lead the IEEE Student Branch on campus and keep my
            fundamentals sharp with daily problem solving.
          </p>

          <dl className="numbers">
            {numbers.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="roles">
          <h3>Where my time goes</h3>
          <ul>
            {roles.map((r) => (
              <li key={r.org}>
                <p className="role-title">{r.role}</p>
                <p className="role-org">
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noreferrer">{r.org}</a>
                  ) : (
                    r.org
                  )}
                </p>
                <p className="role-note">{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
