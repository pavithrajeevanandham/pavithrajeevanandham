import React from "react";
import { T } from "./tokens";

export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
      * { box-sizing: border-box; }
      .pf-root { font-family: 'IBM Plex Sans', sans-serif; }
      .pf-serif { font-family: 'Fraunces', serif; }
      .pf-mono { font-family: 'IBM Plex Mono', monospace; }

      .pf-hero-bg {
        background:
          radial-gradient(circle at 15% 20%, rgba(199,154,75,0.10), transparent 45%),
          radial-gradient(circle at 85% 0%, rgba(14,27,51,0.06), transparent 40%),
          linear-gradient(180deg, #F8F6F1 0%, ${T.paper} 100%);
      }
      .pf-noise {
        background-image: radial-gradient(${T.line} 1px, transparent 1px);
        background-size: 22px 22px;
        opacity: 0.55;
      }

      .pf-nav-link { position: relative; cursor: pointer; }
      .pf-nav-link::after {
        content: ''; position: absolute; left: 0; bottom: -5px; height: 2px; width: 0%;
        background: linear-gradient(90deg, ${T.gold}, ${T.goldLight});
        transition: width 0.25s ease; border-radius: 2px;
      }
      .pf-nav-link:hover::after { width: 100%; }

      .pf-card {
        transition: transform 0.3s cubic-bezier(.2,.8,.2,1), box-shadow 0.3s ease, border-color 0.3s ease;
      }
      .pf-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 26px 50px -20px rgba(14,27,51,0.35);
        border-color: ${T.gold};
      }

      .pf-btn-primary { transition: all 0.25s ease; background: linear-gradient(135deg, ${T.ink} 0%, ${T.ink3} 100%); }
      .pf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 28px -10px rgba(14,27,51,0.5); }
      .pf-btn-ghost { transition: all 0.25s ease; }
      .pf-btn-ghost:hover { border-color: ${T.gold}; color: ${T.goldDeep}; background: rgba(199,154,75,0.06); transform: translateY(-2px); }

      .pf-row { transition: background 0.2s ease, padding-left 0.2s ease; }
      .pf-row:hover { background: rgba(199,154,75,0.06); padding-left: 8px; }

      .pf-tag { transition: all 0.22s ease; }
      .pf-tag:hover { background: ${T.ink}; color: ${T.paper}; border-color: ${T.ink}; transform: translateY(-2px); box-shadow: 0 8px 16px -6px rgba(14,27,51,0.4); }

      .pf-social:hover { border-color: ${T.gold} !important; color: ${T.goldDeep} !important; transform: translateY(-2px); }

      .pf-glow {
        position: absolute; inset: -1px; border-radius: inherit; padding: 1px;
        background: linear-gradient(135deg, ${T.gold}, transparent 40%, transparent 60%, ${T.gold});
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor; mask-composite: exclude;
        opacity: 0.5; pointer-events: none;
      }

      ::selection { background: ${T.goldLight}; color: ${T.ink}; }

      @media (max-width: 860px) {
        .pf-hero-grid { grid-template-columns: 1fr !important; }
        .pf-nav-links { display: none !important; }
        .pf-services-grid { grid-template-columns: 1fr !important; }
        .pf-skills-grid { grid-template-columns: 1fr !important; }
        .pf-exp-row { grid-template-columns: 1fr !important; }
      }
    `}</style>
  );
}
