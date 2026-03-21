import React, { useState, useRef, useEffect, useCallback } from "react";
import { Calendar, ShieldCheck } from "lucide-react";
import HeroBackground from "./HeroBackground";
import HeroFloatingCards from "./HeroFloatingCards";
import Nurse3D from "./Nurse3D";
import NurseCharacter from "./NurseCharacter";
import { useScrollReveal } from "../../../hooks/useScrollReveal";

// Magnetic button hook — button follows cursor slightly
function useMagneticButton() {
  const btnRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px) scale(1.04)`;
    btn.style.transition = "transform 0.15s ease-out";
  }, []);

  const handleMouseLeave = useCallback(() => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.transform = "translate(0, 0) scale(1)";
    btn.style.transition = "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)";
  }, []);

  return { btnRef, handleMouseMove, handleMouseLeave };
}

function Hero() {
  // Mouse position passed as a ref to Nurse3D (avoids re-renders on every move)
  const mousePositionRef = useRef({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });
  const sectionRef = useScrollReveal({ threshold: 0.1 });
  const magnetic = useMagneticButton();

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePositionRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Animated background layer */}
      <HeroBackground />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-4">
        {/* ── LEFT: Text content ── */}
        <div className="flex-1 flex flex-col items-start text-left z-10">
          {/* Badge */}
          <div
            data-reveal="up"
            data-delay="0"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-8 shadow-sm border border-primary-200"
          >
            <ShieldCheck className="w-4 h-4" /> Trusted Healthcare Excellence
          </div>

          {/* Headline */}
          <h1
            data-reveal="up"
            data-delay="100"
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight"
          >
            Modern Care for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-400">
              Your Better
              <br />
              Tomorrow
            </span>
          </h1>

          {/* Body */}
          <p
            data-reveal="up"
            data-delay="200"
            className="text-lg md:text-xl text-slate-600 max-w-xl mb-10"
          >
            Experience healthcare reimagined. Book your visit in seconds with
            our intelligent assistant, and get the premium care you deserve.
          </p>

          {/* CTAs */}
          <div data-reveal="up" data-delay="300" className="flex gap-4">
            <button
              ref={magnetic.btnRef}
              onMouseMove={magnetic.handleMouseMove}
              onMouseLeave={magnetic.handleMouseLeave}
              onClick={() =>
                document.getElementById("ai-chat-trigger")?.click()
              }
              className="magnetic-btn bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" /> Let's Book Now
            </button>
            <button className="text-primary-700 px-8 py-4 rounded-full font-semibold text-lg border-2 border-primary-200 hover:border-primary-400 hover:bg-primary-50 transition-all flex items-center gap-2">
              Learn More
            </button>
          </div>

          {/* Trust strip */}
          <div
            data-reveal="up"
            data-delay="400"
            className="mt-10 flex items-center gap-6"
          >
            <div className="flex -space-x-2">
              {[
                { color: "bg-teal-400", label: "JD" },
                { color: "bg-primary-500", label: "SA" },
                { color: "bg-violet-400", label: "MK" },
                { color: "bg-amber-400", label: "RL" },
              ].map((av, i) => (
                <div
                  key={i}
                  className={`w-9 h-9 rounded-full border-2 border-white ${av.color} flex items-center justify-center text-white text-xs font-bold`}
                >
                  {av.label}
                </div>
              ))}
            </div>
            <div className="text-sm text-slate-600">
              <span className="font-semibold text-slate-800">12,000+</span>{" "}
              patients trust NuevaCare every month
            </div>
          </div>
        </div>

        {/* ── RIGHT: 3D Nurse + Floating Cards ── */}
        <div
          data-reveal="scale"
          data-delay="200"
          className="flex-1 relative flex items-center justify-center min-h-[500px] lg:min-h-[580px]"
        >
          {/* Floating cards */}
          <HeroFloatingCards />

          {/* 3D Nurse Canvas */}
          <Nurse3D mousePosition={mousePositionRef} />
          {/* <NurseCharacter mousePosition={mousePositionRef}/> */}
        </div>
      </div>
    </section>
  );
}

export default Hero;
