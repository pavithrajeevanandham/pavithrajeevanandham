import React from "react";
import { T } from "../tokens";
import { SKILLS } from "../data";

export default function Skills({ fade }) {
  return (
    <section id="skills" style={{ background: T.paperCard, padding: "96px 0", borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}` }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>
        <div {...fade("skills-head")} style={{ marginBottom: 48, textAlign: "center" }}>
          <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.gold, fontWeight: 500 }}>
            05 — SKILLS
          </div>
          <h2 className="pf-serif" style={{ fontSize: 36, fontWeight: 600, marginTop: 12 }}>
            Toolkit
          </h2>
        </div>
        <div className="pf-skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
          {Object.entries(SKILLS).map(([cat, items], i) => (
            <div
              key={cat}
              {...fade("skillcat-" + i, i * 60)}
              style={{ background: T.paper, border: `1px solid ${T.line}`, borderRadius: 12, padding: 22 }}
            >
              <div className="pf-mono" style={{ fontSize: 11.5, color: T.goldDeep, marginBottom: 14, letterSpacing: "0.06em", fontWeight: 600 }}>
                {cat.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((it) => (
                  <span
                    key={it}
                    className="pf-tag pf-mono"
                    style={{
                      fontSize: 12.5,
                      padding: "8px 13px",
                      background: T.paperCard,
                      border: `1px solid ${T.line}`,
                      borderRadius: 20,
                      cursor: "default",
                    }}
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
