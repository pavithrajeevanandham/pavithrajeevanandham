import React from "react";
import { T } from "../tokens";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "28px 32px",
        textAlign: "center",
        color: T.slate,
        fontSize: 12.5,
        background: T.paper,
      }}
      className="pf-mono"
    >
      © {new Date().getFullYear()} Pavithra Jeevanandham · Coimbatore, Tamil Nadu
    </footer>
  );
}
