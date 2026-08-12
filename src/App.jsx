import React from "react";
import { T } from "./tokens";
import GlobalStyles from "./GlobalStyles";
import { useFadeIn, makeFade } from "./hooks/useFadeIn";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * Pavithra Jeevanandham — Portfolio
 * "Operations Ledger" theme: deep emerald + brass palette,
 * glass surfaces, soft glow accents, generous spacing — a premium,
 * data-precision aesthetic.
 */
export default function App() {
  const visible = useFadeIn();
  const fade = makeFade(visible);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ background: T.paper, minHeight: "100vh", color: T.ink }}>
      <GlobalStyles />
      <div>
        <Header scrollTo={scrollTo} />
        <Hero scrollTo={scrollTo} />
        <About fade={fade} />
        <Services fade={fade} />
        <Experience fade={fade} />
        <Projects fade={fade} />
        <Skills fade={fade} />
        <Contact fade={fade} />
        <Footer />
      </div>
    </div>
  );
}
