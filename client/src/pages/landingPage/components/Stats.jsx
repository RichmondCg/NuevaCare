import React, { useEffect, useRef } from "react";

const stats = [
  { value: "98", suffix: "%", label: "Patient Satisfaction" },
  { value: "15", suffix: "+", label: "Expert Specialists" },
  { value: "500", suffix: "+", label: "Monthly Appointments" },
  { value: "24", suffix: "/7", label: "Booking Availability" },
];

function CountStat({ value, suffix, label, isActive }) {
  const numRef = useRef(null);
  const frameRef = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!isActive) {
      // Reset so it re-runs next time section enters view
      hasRun.current = false;
      if (numRef.current) numRef.current.textContent = "0" + suffix;
      return;
    }
    if (hasRun.current) return;
    hasRun.current = true;

    const isNumeric = !isNaN(parseFloat(value));
    if (!isNumeric) {
      if (numRef.current) numRef.current.textContent = value + suffix;
      return;
    }

    const end = parseFloat(value);
    const duration = 1600;
    const start = performance.now();

    cancelAnimationFrame(frameRef.current);
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(end * ease);
      if (numRef.current) numRef.current.textContent = current + suffix;
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameRef.current);
  }, [isActive, value, suffix]);

  return (
    <div data-reveal="scale" className="py-6 px-4 group cursor-default">
      <div className="text-5xl font-extrabold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
        <span ref={numRef}>0{suffix}</span>
      </div>
      <div className="w-8 h-1 bg-primary-400 rounded-full mx-auto mb-3 group-hover:w-16 transition-all duration-500" />
      <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

function Stats() {
  const sectionRef = useRef(null);
  const [isActive, setIsActive] = React.useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
        const children = el.querySelectorAll("[data-reveal]");
        children.forEach((child, i) => {
          if (entry.isIntersecting) {
            child.style.transitionDelay = `${i * 80}ms`;
            child.classList.add("in-view");
          } else {
            child.style.transitionDelay = "0ms";
            child.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-y border-slate-200 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 text-center divide-x divide-slate-100">
        {stats.map((s, i) => (
          <CountStat key={i} {...s} isActive={isActive} />
        ))}
      </div>
    </section>
  );
}

export default Stats;
