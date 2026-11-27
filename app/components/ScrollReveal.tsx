"use client";

import { useEffect } from "react";

/** Adds the `in` class to every `.reveal` element as it scrolls into view. */
export default function ScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 5, 4) * 0.06 + "s";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return null;
}
