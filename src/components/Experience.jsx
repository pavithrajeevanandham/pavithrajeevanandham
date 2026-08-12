import React from "react";
import { T } from "../tokens";
import { EXPERIENCE } from "../data";

export default function Experience({ fade }) {
  return (
    <section id="experience" style={{ maxWidth: 1140, margin: "0 auto", padding: "96px 32px" }}>
      <div {...fade("exp-head")} style={{ marginBottom: 48, textAlign: "center" }}>
        <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.gold, fontWeight: 500 }}>
          03 — EXPERIENCE
        </div>
        <h2 className="pf-serif" style={{ fontSize: 36, fontWeight: 600, marginTop: 12 }}>
          A record of delivery
        </h2>
      </div>

      <div
        style={{
          background: T.paperCard,
          border: `1px solid ${T.line}`,
          borderRadius: 16,
          boxShadow: "0 20px 50px -30px rgba(14,27,51,0.25)",
          overflow: "hidden",
        }}
      >
        {EXPERIENCE.map((e, i) => (
          <div
            key={e.role}
            {...fade("exp-" + i, i * 60)}
            className="pf-exp-row"
            style={{
              display: "grid",
              gridTemplateColumns: "230px 1fr",
              gap: 28,
              padding: "34px 36px",
              borderBottom: i < EXPERIENCE.length - 1 ? `1px solid ${T.line}` : "none",
            }}
          >
            <div>
              <div className="pf-mono" style={{ fontSize: 12, color: T.slate, fontWeight: 500 }}>
                {e.period}
              </div>
              <div
                className="pf-mono"
                style={{
                  fontSize: 11.5,
                  color: T.goldDeep,
                  marginTop: 8,
                  display: "inline-block",
                  background: "rgba(199,154,75,0.1)",
                  padding: "4px 10px",
                  borderRadius: 6,
                }}
              >
                {e.org}
              </div>
            </div>
            <div>
              <h3 className="pf-serif" style={{ fontSize: 20, fontWeight: 600, margin: "0 0 12px" }}>
                {e.role}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 20, color: T.slate }}>
                {e.points.map((p, j) => (
                  <li key={j} style={{ fontSize: 14.5, lineHeight: 1.75, marginBottom: 6 }}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <div {...fade("edu")} className="pf-exp-row" style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 28, padding: "30px 36px", background: T.paper }}>
          <div className="pf-mono" style={{ fontSize: 12, color: T.slate, fontWeight: 500 }}>
            Jun 2015 — May 2020
          </div>
          <div>
            <div className="pf-mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: T.gold, marginBottom: 6, fontWeight: 500 }}>
              EDUCATION
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 600 }}>
              M.Sc. Software Engineering — Annamalai University, Chidambaram
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
