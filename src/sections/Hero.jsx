import { useEffect, useState } from "react";
import portrait from "../assets/images/rajat.webp";
import { apiResponse, profile } from "../data.js";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons.jsx";

const REQUEST = "GET /api/rajat";

// Turn the response object into renderable JSON lines with token types.
function toLines(obj) {
  const entries = Object.entries(obj);
  const lines = [{ parts: [["p", "{"]] }];
  entries.forEach(([k, v], i) => {
    const comma = i < entries.length - 1 ? "," : "";
    const value = Array.isArray(v)
      ? [["p", "["], ...v.flatMap((s, j) => [["s", `"${s}"`], ["p", j < v.length - 1 ? ", " : ""]]), ["p", "]"]]
      : [["s", `"${v}"`]];
    lines.push({ indent: true, parts: [["k", `"${k}"`], ["p", ": "], ...value, ["p", comma]] });
  });
  lines.push({ parts: [["p", "}"]] });
  return lines;
}

const LINES = toLines(apiResponse);

function useConsole() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(reduced ? REQUEST.length : 0);
  const [shown, setShown] = useState(reduced ? LINES.length : 0);

  useEffect(() => {
    if (reduced) return;
    let t;
    let i = 0;
    const type = () => {
      i += 1;
      setTyped(i);
      if (i < REQUEST.length) t = setTimeout(type, 55);
      else t = setTimeout(reveal, 420);
    };
    let n = 0;
    const reveal = () => {
      n += 1;
      setShown(n);
      if (n < LINES.length) t = setTimeout(reveal, 90);
    };
    t = setTimeout(type, 700);
    return () => clearTimeout(t);
  }, [reduced]);

  return { typed, shown, done: shown === LINES.length };
}

function Console() {
  const { typed, shown, done } = useConsole();
  const responding = typed === REQUEST.length;

  return (
    <figure className="console" aria-label="An API request that returns a short profile of Rajat">
      <div className="console-bar">
        <span className="console-method">{REQUEST.slice(0, Math.min(typed, 3))}</span>
        <span className="console-path">{REQUEST.slice(4, Math.max(typed, 4))}</span>
        {!responding && <span className="caret" aria-hidden="true" />}
        <span className={`console-status ${shown > 0 ? "is-on" : ""}`}>
          <span className="status-dot" aria-hidden="true" />
          200 OK
        </span>
      </div>
      <pre className="console-body">
        <code>
          {LINES.slice(0, shown).map((line, i) => (
            <span key={i} className={`json-line ${line.indent ? "indent" : ""}`}>
              {line.parts.map(([type, text], j) => (
                <span key={j} className={`t-${type}`}>{text}</span>
              ))}
              {"\n"}
            </span>
          ))}
          {responding && !done && <span className="caret" aria-hidden="true" />}
        </code>
      </pre>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="live-dot" aria-hidden="true" />
            Open to backend and full-stack roles
          </p>
          <h1 className="hero-name">
            <span>Rajat</span>
            <span>Agrawal</span>
          </h1>
          <p className="hero-lede">
            I build the parts of a product you don't see: APIs, data models and the
            services that keep them fast. I also run{" "}
            <a href={profile.links.codeshor} target="_blank" rel="noreferrer">
              Codeshor Technologies
            </a>
            , a web and AI studio in Indore.
          </p>
          <div className="hero-actions">
            <a className="btn btn-cobalt" href="#work">See my work</a>
            <a className="btn btn-line" href={`mailto:${profile.email}`}>Email me</a>
          </div>
          <ul className="socials" aria-label="Profiles">
            <li><a href={profile.links.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a></li>
            <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a></li>
            <li><a href={profile.links.leetcode} target="_blank" rel="noreferrer"><LeetCodeIcon /> LeetCode</a></li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="portrait-panel">
            <img
              src={portrait}
              alt="Rajat Agrawal in a navy suit, arms crossed"
              width="776"
              height="1052"
              fetchPriority="high"
            />
          </div>
          <Console />
        </div>
      </div>
    </section>
  );
}
