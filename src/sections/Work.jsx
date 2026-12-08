import { featured, shipped } from "../data.js";
import { ExternalIcon } from "./Icons.jsx";

function Links({ links }) {
  return (
    <div className="proj-links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-link">
          {l.label} <ExternalIcon />
        </a>
      ))}
    </div>
  );
}

function Stack({ items }) {
  return (
    <ul className="tags" aria-label="Built with">
      {items.map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
}

function ChatMock() {
  return (
    <div className="chat" aria-hidden="true">
      <div className="chat-head">
        <span className="chat-avatar">C</span>
        <div>
          <strong>Support</strong>
          <small>Answers from your site's data</small>
        </div>
      </div>
      <div className="chat-msgs">
        <p className="msg msg-user">Do you build e-commerce sites? What does it cost?</p>
        <p className="msg msg-bot">
          Yes. Storefronts start from our Growth plan. I can share a quote if you leave
          your email.
        </p>
        <p className="msg msg-user">sure, rahul@shop.in</p>
        <p className="msg msg-lead">Lead captured and sent to your dashboard</p>
      </div>
    </div>
  );
}

export default function Work() {
  const { codeshorAi: ai, neosource: neo } = featured;

  return (
    <section id="work" className="section">
      <div className="wrap">
        <header className="section-head">
          <h2>Selected work</h2>
          <p>Two products I designed and built end to end, and the other things I've shipped.</p>
        </header>

        <article className="feature feature-ai">
          <div className="feature-copy">
            <p className="proj-kind">{ai.kind}</p>
            <h3>{ai.title}</h3>
            <p className="proj-summary">{ai.summary}</p>
            <ul className="proj-points">
              {ai.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <Stack items={ai.stack} />
            <Links links={ai.links} />
          </div>
          <div className="feature-visual">
            <ChatMock />
          </div>
        </article>

        <article className="feature feature-neo">
          <div className="feature-copy">
            <p className="proj-kind">{neo.kind}</p>
            <h3>{neo.title}</h3>
            <p className="proj-summary">{neo.summary}</p>
            <Stack items={neo.stack} />
            <Links links={neo.links} />
          </div>
          <dl className="metrics">
            {neo.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="log">
          <h3 className="log-title">More things I've shipped</h3>
          <ul className="log-list">
            {shipped.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="log-row">
                  <span className="log-name">{s.name}</span>
                  <span className="log-what">{s.what}</span>
                  <span className={`log-kind ${s.live ? "is-live" : ""}`}>
                    {s.live ? "Live site" : "Code"} <ExternalIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
