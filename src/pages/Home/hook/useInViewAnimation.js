import { useEffect, useRef } from "react";

// In-memory flag that persists during SPA route navigation
// Resets naturally when user refreshes the page (F5 / reload)
let hasHomeAnimatedInSession = false;

const useHomeAnimations = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    const root = homeRef.current;

    if (!root) return;

    const animatedElements = root.querySelectorAll(
      "[data-home-animate]"
    );

    if (!animatedElements.length) return;

    // Respect reduced-motion preference or previous visit in this session
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || hasHomeAnimatedInSession) {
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

    hasHomeAnimatedInSession = true;

    return () => {
      observer.disconnect();
    };
  }, []);

  return homeRef;
};

export default useHomeAnimations;