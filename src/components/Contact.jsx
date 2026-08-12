import React from "react";
import MailIcon from "../icons/MailIcon";
import PhoneIcon from "../icons/PhoneIcon";
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import { T } from "../tokens";
import { CONTACT } from "../data";

export default function Contact({ fade }) {
  return (
    <section
      id="contact"
      style={{
        background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%)`,
        color: T.paper,
        padding: "110px 32px",
      }}
    >
      <div {...fade("contact")} style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
        <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.goldLight, fontWeight: 500 }}>
          06 — CONTACT
        </div>
        <h2 className="pf-serif" style={{ fontSize: 38, fontWeight: 600, margin: "14px 0 16px" }}>
          Let's work together
        </h2>
        <p style={{ color: "#A9C2B8", fontSize: 16, lineHeight: 1.75, marginBottom: 36 }}>
          Available now for data, web, and automation work. I reply quickly and I'm easy to reach.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={`mailto:${CONTACT.email}`}
            className="pf-mono"
            style={{
              background: `linear-gradient(135deg, ${T.gold} 0%, ${T.goldDeep} 100%)`,
              color: T.ink,
              padding: "15px 26px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <MailIcon size={15} /> {CONTACT.email}
          </a>
          {/* <a
            href={`tel:${CONTACT.phoneHref}`}
            className="pf-mono"
            style={{
              border: `1.5px solid rgba(255,255,255,0.25)`,
              color: T.paper,
              padding: "15px 26px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <PhoneIcon size={15} /> {CONTACT.phone}
          </a> */}
        </div>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 36 }}>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="pf-mono" style={{ color: "#A9C2B8", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
            <GithubIcon size={14} /> GitHub
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="pf-mono" style={{ color: "#A9C2B8", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
            <LinkedinIcon size={14} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
