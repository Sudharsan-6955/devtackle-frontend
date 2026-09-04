import { useEffect, useRef } from "react";
import { useInView, animate } from "framer-motion";

// In-memory set that persists during SPA route navigation
// Resets naturally when user refreshes the page (F5 / reload)
const animatedGroups = new Set();

const parseValue = (val) => {
  if (typeof val === "number") {
    return {
      num: val,
      prefix: "",
      suffix: "",
      decimals: Number.isInteger(val) ? 0 : 1,
    };
  }

  const str = String(val || "").trim();
  const match = str.match(/^([^\d.]*)([\d,.]+)(.*)$/);

  if (!match) {
    return { num: 0, prefix: "", suffix: str, decimals: 0 };
  }

  const prefix = match[1] || "";
  const numStr = match[2].replace(/,/g, "");
  const suffix = match[3] || "";
  const num = parseFloat(numStr) || 0;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

  return { num, prefix, suffix, decimals };
};

const AnimatedCounter = ({
  value,
  target,
  prefix: propPrefix,
  suffix: propSuffix,
  decimals: propDecimals,
  duration = 1.6,
  groupKey = "explore_stats",
  className = "",
}) => {
  const parsed = parseValue(value ?? target ?? 0);
  const targetNum = target !== undefined ? target : parsed.num;
  const prefix = propPrefix !== undefined ? propPrefix : parsed.prefix;
  const suffix = propSuffix !== undefined ? propSuffix : parsed.suffix;
  const decimals = propDecimals !== undefined ? propDecimals : parsed.decimals;

  const alreadyAnimated = animatedGroups.has(groupKey);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const formattedTarget =
    decimals > 0
      ? targetNum.toFixed(decimals)
      : Math.round(targetNum).toString();

  useEffect(() => {
    if (alreadyAnimated || !isInView || !ref.current) return;

    // Mark as animated for this SPA session so returning from other routes won't re-trigger
    animatedGroups.add(groupKey);

    const controls = animate(0, targetNum, {
      duration: duration,
      ease: [0.25, 0.46, 0.45, 0.94], // Crisp, rhythmic easeOutQuad: steady cadence with no dragging tail on final decimals
      onUpdate: (latest) => {
        if (ref.current) {
          const formatted =
            decimals > 0
              ? latest.toFixed(decimals)
              : Math.round(latest).toString();
          ref.current.textContent = `${prefix}${formatted}${suffix}`;
        }
      },
      onComplete: () => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${formattedTarget}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, targetNum, duration, decimals, prefix, suffix, alreadyAnimated, formattedTarget, groupKey]);

  // If already animated in this session, render final number immediately (0ms delay)
  if (alreadyAnimated) {
    return (
      <span className={className}>
        {`${prefix}${formattedTarget}${suffix}`}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {`${prefix}${(0).toFixed(decimals)}${suffix}`}
    </span>
  );
};

export default AnimatedCounter;