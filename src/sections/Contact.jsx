import { useState } from "react";
import { profile } from "../data.js";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2 className="contact-title">
          Have a backend that needs building, or a role to fill?
        </h2>
        <p className="contact-sub">
          I reply to every email, usually within a day.
        </p>

        <div className="contact-mail">
          <a href={`mailto:${profile.email}`} className="mail-link">
            {profile.email}
          </a>
          <button type="button" className="btn btn-on-cobalt" onClick={copy}>
            {copied ? "Copied" : "Copy email"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </div>

        <ul className="contact-links" aria-label="Profiles">
          <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a></li>
          <li><a href={profile.links.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a></li>
          <li><a href={profile.links.leetcode} target="_blank" rel="noreferrer"><LeetCodeIcon /> LeetCode</a></li>
        </ul>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Rajat Agrawal, {profile.location}</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
