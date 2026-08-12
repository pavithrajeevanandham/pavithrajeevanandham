import React from "react";
import { T } from "../tokens";

export default function About({ fade }) {
  return (
    <section id="about" style={{ maxWidth: 1140, margin: "0 auto", padding: "88px 32px" }}>
      <div {...fade("about")} style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 40 }}>
        <div>
          <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.gold, fontWeight: 500 }}>
            01 — ABOUT
          </div>
          <div style={{ width: 40, height: 2, background: `linear-gradient(90deg, ${T.gold}, transparent)`, marginTop: 14, borderRadius: 2 }} />
        </div>
        <div>
          <h2 className="pf-serif" style={{ fontSize: 32, fontWeight: 600, marginTop: 0, marginBottom: 20 }}>
            From operations to data engineering.
          </h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.8, color: T.slate, maxWidth: 700 }}>
            I started as a software engineer building real production features — live billing systems,
            internal tools, task-tracking platforms — and along the way found the part of the job I care
            about most: getting data right. Extracting it cleanly, structuring it properly, and building
            the pipelines and scripts that keep it flowing without someone babysitting the process. I've
            built scrapers, backend APIs, and analysis projects in Python and SQL, and I'm actively
            building toward a career as a Data Engineer — while shipping real client work in the
            meantime as a freelance developer.
          </p>
        </div>
      </div>
    </section>
  );
}
