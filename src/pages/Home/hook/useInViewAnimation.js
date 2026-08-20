import { useEffect, useRef } from "react";

const useHomeAnimations = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    const root = homeRef.current;

    if (!root) return;

    const animatedElements = root.querySelectorAll(
      "[data-home-animate]"
    );

    if (!animatedElements.length) return;

    // Respect reduced-motion preference.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      animatedElements.forEach((element) => {
        element.classList.add("home-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("home-visible");

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return homeRef;
};

export default useHomeAnimations;