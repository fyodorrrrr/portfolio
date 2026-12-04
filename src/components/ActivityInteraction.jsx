"use client";

import { useEffect, useRef, useState } from "react";

export default function ActivityInteraction({ description, children }) {
  const [activated, setActivated] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const ripple = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActivated(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setActivated(false), 420);
      return;
    }
    event.currentTarget.querySelectorAll("rect").forEach((cell) => {
      cell.getAnimations().forEach((animation) => animation.cancel());
      const delay = parseFloat(cell.style.getPropertyValue("--ripple-delay")) || 0;
      cell.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: .4 }, { transform: "translateY(0)" }],
        { duration: 420, delay, easing: "cubic-bezier(.2, .7, .2, 1)" }
      );
    });
  };

  return (
    <button
      type="button"
      className="masthead-activity"
      data-activated={activated || undefined}
      aria-label={`${description} Animate contributions`}
      title={description}
      onClick={ripple}
    >
      {children}
    </button>
  );
}
