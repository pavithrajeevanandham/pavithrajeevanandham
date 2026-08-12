import React from "react";
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import MapPinIcon from "../icons/MapPinIcon";
import ClockIcon from "../icons/ClockIcon";
import TargetIcon from "../icons/TargetIcon";
import LayersIcon from "../icons/LayersIcon";
import { T } from "../tokens";
import { CONTACT } from "../data";

export default function Hero({ scrollTo }) {
  return (
    <section className="pf-hero-bg" style={{ position: "relative", overflow: "hidden" }}>
      <div
        className="pf-hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 56,
          maxWidth: 1140,
          margin: "0 auto",
          padding: "96px 32px 80px",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div>
          <div
            className="pf-mono"
            style={{
              fontSize: 12,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: T.goldDeep,
              marginBottom: 22,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(199,154,75,0.1)",
              border: `1px solid rgba(199,154,75,0.3)`,
              padding: "7px 14px 7px 10px",
              borderRadius: 20,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.gold, display: "inline-block" }} />
            Software Developer · Aspiring Data Engineer
          </div>
          <h1
            className="pf-serif"
            style={{ fontSize: "clamp(42px, 5.4vw, 66px)", lineHeight: 1.04, fontWeight: 700, margin: 0, letterSpacing: "-0.01em" }}
          >
            Pavithra
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 55%, ${T.goldDeep} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Jeevanandham
            </span>
          </h1>
          <p style={{ fontSize: 17.5, color: T.slate, maxWidth: 480, marginTop: 24, lineHeight: 1.7 }}>
            I'm a developer building toward a career in data engineering — designing pipelines,
            extracting and structuring data at scale, and writing the Python and SQL that turn raw
            information into something a business can actually use. 3+ years of hands-on delivery
            across web development, automation, and data-heavy projects.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("services")}
              className="pf-btn-primary pf-mono"
              style={{
                color: T.paper,
                border: "none",
                padding: "15px 28px",
                fontSize: 13,
                letterSpacing: "0.04em",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              VIEW SERVICES
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="pf-btn-ghost pf-mono"
              style={{
                background: "transparent",
                color: T.ink,
                border: `1.5px solid ${T.ink}`,
                padding: "15px 28px",
                fontSize: 13,
                letterSpacing: "0.04em",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              GET IN TOUCH
            </button>
          </div>

          <div style={{ display: "flex", gap: 32, marginTop: 48 }}>
            {[
              ["3+", "Years Experience"],
              ["10+", "GitHub Projects"],
              ["100%", "Billing Accuracy"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="pf-serif" style={{ fontSize: 28, fontWeight: 700, color: T.ink }}>{n}</div>
                <div className="pf-mono" style={{ fontSize: 11, color: T.slate, letterSpacing: "0.03em", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Record card */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: "16px -16px -16px 16px",
              background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%)`,
              borderRadius: 16,
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              background: T.paperCard,
              border: `1px solid ${T.line}`,
              borderRadius: 16,
              boxShadow: "0 30px 60px -24px rgba(14,27,51,0.35)",
              overflow: "hidden",
            }}
          >
            <div
              className="pf-mono"
              style={{
                background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%)`,
                color: T.paper,
                padding: "16px 24px",
                fontSize: 11,
                letterSpacing: "0.14em",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>RECORD_001</span>
              <span style={{ color: T.goldLight, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.goldLight, display: "inline-block" }} />
                ACTIVE
              </span>
            </div>
            {[
              [MapPinIcon, "LOCATION", CONTACT.location],
              [ClockIcon, "EXPERIENCE", "3+ Years"],
              [TargetIcon, "AVAILABILITY", "Immediate"],
              [LayersIcon, "FOCUS AREAS", "Data Engineering · Python · SQL"],
            ].map(([Icon, k, v], i, arr) => (
              <div
                key={k}
                className="pf-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 24px",
                  borderBottom: i < arr.length - 1 ? `1px solid ${T.line}` : "none",
                  fontSize: 13.5,
                }}
              >
                <span className="pf-mono" style={{ color: T.slate, letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={14} color={T.gold} />
                  {k}
                </span>
                <span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, padding: "18px 24px", background: T.paper }}>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                className="pf-mono pf-social"
                style={{
                  fontSize: 12,
                  color: T.ink,
                  border: `1px solid ${T.line}`,
                  padding: "9px 14px",
                  borderRadius: 8,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: T.paperCard,
                }}
              >
                <GithubIcon size={13} /> GitHub
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pf-mono pf-social"
                style={{
                  fontSize: 12,
                  color: T.ink,
                  border: `1px solid ${T.line}`,
                  padding: "9px 14px",
                  borderRadius: 8,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: T.paperCard,
                }}
              >
                <LinkedinIcon size={13} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
