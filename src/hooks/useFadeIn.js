import { useState, useEffect } from "react";

// Tracks which elements (by data-fade-id) have scrolled into view,
// so sections can fade/slide in as the user scrolls.
export function useFadeIn() {
  const [visible, setVisible] = useState({});
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.dataset.fadeId]: true }));
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-fade-id]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return visible;
}

// Builds the {data-fade-id, style} props for a given element id + optional delay
export function makeFade(visible) {
  return (id, delay = 0) => ({
    "data-fade-id": id,
    style: {
      opacity: visible[id] ? 1 : 0,
      transform: visible[id] ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    },
  });
}
