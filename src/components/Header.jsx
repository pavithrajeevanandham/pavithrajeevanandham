import React from "react";
import { T } from "../tokens";
import { NAV_ITEMS } from "../data";

export default function Header({ scrollTo }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: `${T.paper}F0`,
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${T.line}`,
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "20px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          className="pf-serif"
          style={{
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: "0.01em",
            background: `linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Pavithra J.
        </div>
        <nav className="pf-nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {NAV_ITEMS.map((item) => (
            <span
              key={item.id}
              className="pf-nav-link pf-mono"
              onClick={() => scrollTo(item.id)}
              style={{ fontSize: 12.5, letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink2, fontWeight: 500 }}
            >
              {item.label}
            </span>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="pf-btn-primary pf-mono"
            style={{
              color: T.paper,
              border: "none",
              padding: "10px 20px",
              fontSize: 12,
              letterSpacing: "0.05em",
              borderRadius: 24,
              cursor: "pointer",
            }}
          >
            Hire Me
          </button>
        </nav>
      </div>
    </header>
  );
}
