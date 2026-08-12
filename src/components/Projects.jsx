import React from "react";
import GithubIcon from "../icons/GithubIcon";
import ArrowUpRightIcon from "../icons/ArrowUpRightIcon";
import { T } from "../tokens";
import { PROJECTS, CONTACT } from "../data";

export default function Projects({ fade }) {
  return (
    <section id="projects" style={{ background: T.paper, padding: "96px 0" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>
        <div {...fade("projects-head")} style={{ marginBottom: 48, textAlign: "center" }}>
          <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.gold, fontWeight: 500 }}>
            04 — PROJECTS
          </div>
          <h2 className="pf-serif" style={{ fontSize: 36, fontWeight: 600, marginTop: 12 }}>
            Code on GitHub
          </h2>
          <p style={{ color: T.slate, fontSize: 15, marginTop: 10, maxWidth: 520, marginLeft: "auto", marginRight: "auto" }}>
            A sample of scraping, backend, and data-analysis projects — the groundwork for a move into data engineering.
          </p>
        </div>

        <div className="pf-services-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {PROJECTS.map((p, i) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              {...fade("proj-" + i, i * 60)}
              className="pf-card"
              style={{
                display: "block",
                textDecoration: "none",
                color: T.ink,
                background: T.paperCard,
                border: `1px solid ${T.line}`,
                borderRadius: 14,
                padding: "26px 28px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <GithubIcon size={16} color={T.goldDeep} />
                  <span className="pf-mono" style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</span>
                </div>
                <ArrowUpRightIcon size={15} color={T.slate} />
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: T.slate, margin: "0 0 14px" }}>
                {p.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="pf-mono"
                    style={{
                      fontSize: 11,
                      padding: "4px 10px",
                      background: T.paper,
                      border: `1px solid ${T.line}`,
                      borderRadius: 20,
                      color: T.ink2,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}

          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            {...fade("proj-more", PROJECTS.length * 60)}
            className="pf-card"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              textDecoration: "none",
              color: T.ink,
              background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%)`,
              border: `1px solid ${T.lineDark}`,
              borderRadius: 14,
              padding: "26px 28px",
              minHeight: 148,
            }}
          >
            <GithubIcon size={22} color={T.goldLight} style={{ marginBottom: 10 }} />
            <span className="pf-mono" style={{ fontSize: 13, color: T.paper, fontWeight: 600 }}>
              View full profile
            </span>
            <span className="pf-mono" style={{ fontSize: 12, color: "#A9C2B8", marginTop: 4 }}>
              github.com/pavithrajeevanandham
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
