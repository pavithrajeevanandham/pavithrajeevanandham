import React from "react";
import ArrowUpRightIcon from "../icons/ArrowUpRightIcon";
import { T } from "../tokens";
import { SERVICES } from "../data";

export default function Services({ fade }) {
  return (
    <section
      id="services"
      style={{
        background: `linear-gradient(180deg, ${T.ink} 0%, ${T.ink2} 100%)`,
        color: T.paper,
        padding: "96px 0",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>
        <div {...fade("services-head")} style={{ marginBottom: 52, textAlign: "center" }}>
          <div className="pf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: T.goldLight, fontWeight: 500 }}>
            02 — SERVICES
          </div>
          <h2 className="pf-serif" style={{ fontSize: 36, fontWeight: 600, marginTop: 12 }}>
            Where I add the most value
          </h2>
        </div>
        <div className="pf-services-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              {...fade("svc-" + i, i * 80)}
              className="pf-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                padding: "34px 32px",
                border: `1px solid ${T.lineDark}`,
                borderRadius: 14,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: `linear-gradient(135deg, ${T.gold} 0%, ${T.goldDeep} 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <s.icon size={22} color={T.ink} strokeWidth={2} />
              </div>
              <h3 className="pf-serif" style={{ fontSize: 21, fontWeight: 600, margin: "0 0 12px" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#A9C2B8", margin: "0 0 18px" }}>
                {s.desc}
              </p>
              <div
                className="pf-mono"
                style={{ fontSize: 12, color: T.goldLight, letterSpacing: "0.02em", display: "flex", alignItems: "center", gap: 6 }}
              >
                <ArrowUpRightIcon size={13} /> {s.proof}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
