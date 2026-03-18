import { useEffect, useRef, useCallback } from "react";

/**
 * useScrollReveal
 *
 * Attaches an IntersectionObserver to the returned `ref`.
 * When the element enters the viewport → adds the `in-view` class (triggers animation).
 * When the element leaves the viewport → removes `in-view` (resets to hidden state).
 * This causes animations to replay every time the section scrolls into view.
 *
 * Usage:
 *   const ref = useScrollReveal();
 *   <section ref={ref}>
 *     <h2 data-reveal="up" data-delay="0">Title</h2>
 *     <p  data-reveal="up" data-delay="150">Body</p>
 *   </section>
 *
 * Supported data-reveal values: up | down | left | right | scale | fade
 * data-delay: ms, applied as transition-delay inline style
 */
export function useScrollReveal({ threshold = 0.12 } = {}) {
  const sectionRef = useRef(null);
  const observerRef = useRef(null);

  const applyReveal = useCallback((section, visible) => {
    const children = section.querySelectorAll("[data-reveal]");
    children.forEach((el) => {
      if (visible) {
        const delay = el.dataset.delay || "0";
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add("in-view");
      } else {
        el.style.transitionDelay = "0ms";
        el.classList.remove("in-view");
      }
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        applyReveal(section, entry.isIntersecting);
      },
      { threshold }
    );

    observerRef.current.observe(section);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, applyReveal]);

  return sectionRef;
}

/**
 * useTilt3D
 *
 * Adds a 3D perspective tilt effect to a card on mouse move.
 * Returns an object with onMouseMove and onMouseLeave handlers.
 *
 * Usage:
 *   const tilt = useTilt3D();
 *   <div {...tilt}>...</div>
 */
export function useTilt3D({ max = 15, perspective = 600 } = {}) {
  const ref = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -max;
      const rotY = ((x - cx) / cx) * max;
      el.style.transform = `perspective(${perspective}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
      el.style.transition = "transform 0.1s ease-out";
    },
    [max, perspective]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
    el.style.transition = "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)";
  }, []);

  return { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
}

/**
 * useCountUp
 *
 * Animates a number from 0 to `target` over `duration` ms using rAF.
 * Returns { ref } — attach to the DOM element that shows the number.
 * Starts when `active` becomes true.
 */
export function useCountUp({ target, duration = 3000, suffix = "" }) {
  const ref = useRef(null);
  const frameRef = useRef(null);

  const run = useCallback(
    (active) => {
      if (!active || !ref.current) return;
      const start = performance.now();
      const isNumeric = !isNaN(parseFloat(target));

      if (!isNumeric) {
        // Non-numeric stat like "Modern" or "24/7" — just fade in
        ref.current.textContent = target + suffix;
        return;
      }

      const end = parseFloat(target);
      const decimal = String(target).includes(".") ? 1 : 0;

      cancelAnimationFrame(frameRef.current);

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        const current = (end * ease).toFixed(decimal);
        if (ref.current) {
          ref.current.textContent = current + suffix;
        }
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
        }
      };

      frameRef.current = requestAnimationFrame(tick);
    },
    [target, duration, suffix]
  );

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return { ref, run };
}
