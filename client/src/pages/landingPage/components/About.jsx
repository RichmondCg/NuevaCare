import React, { useCallback } from "react";
import { Heart, Zap, Shield, Clock } from "lucide-react";
import { useScrollReveal, useTilt3D } from "../../../hooks/useScrollReveal";

const features = [
  {
    icon: Clock,
    title: "24/7 Care Support",
    desc: "Round-the-clock emergency and routine care available",
    delay: 0,
  },
  {
    icon: Zap,
    title: "Preventive Checkups",
    desc: "Advanced screening and early detection programs",
    delay: 120,
  },
  {
    icon: Shield,
    title: "Trusted Specialists",
    desc: "Board-certified cardiologists with decades of experience",
    delay: 240,
  },
];

function FeatureCard({ icon: Icon, title, desc, delay }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt3D({ max: 12 });

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-reveal="left"
      data-delay={delay}
      className="group flex items-start gap-4 p-5 rounded-xl bg-white border border-slate-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 cursor-default"
      style={{ transformOrigin: "center center" }}
    >
      <div className="flex-shrink-0 p-2.5 rounded-lg bg-primary-100 group-hover:bg-primary-200 group-hover:scale-110 transition-all duration-300">
        <Icon size={20} className="text-primary-700" />
      </div>
      <div>
        <h3 className="font-semibold text-slate-900 group-hover:text-primary-700 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-slate-600 mt-1">{desc}</p>
      </div>
    </div>
  );
}

function About() {
  const sectionRef = useScrollReveal({ threshold: 0.12 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-20 px-4 sm:px-6 lg:px-8 mt-8 bg-gradient-to-b from-slate-50 via-primary-50/30 to-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            data-reveal="up"
            data-delay="0"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary-700 bg-primary-100 rounded-full mb-4 border border-primary-300"
          >
            <Heart size={16} /> Heart Health Care
          </span>
          <h2
            data-reveal="up"
            data-delay="100"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight"
          >
            About Our{" "}
            <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Cardiac Care
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="200"
            className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-600 leading-relaxed"
          >
            We combine compassionate doctors, modern diagnostics, and preventive
            care plans to protect every heartbeat.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            <p
              data-reveal="left"
              data-delay="0"
              className="text-base sm:text-lg text-slate-700 leading-relaxed"
            >
              From early screening to long-term wellness support, our team helps
              patients build stronger, healthier hearts every day.
            </p>

            <div className="space-y-4">
              {features.map((f) => (
                <FeatureCard key={f.title} {...f} />
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div
            data-reveal="right"
            data-delay="150"
            className="relative h-96 flex items-center justify-center"
          >
            {/* Animated blobs */}
            <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
              <div className="absolute w-64 h-64 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
              <div
                className="absolute w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
                style={{ animationDelay: "2s" }}
              />
              <div
                className="absolute w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
                style={{ animationDelay: "4s" }}
              />
            </div>

            {/* Pulsing rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-56 h-56 border-2 border-primary-400/30 rounded-full animate-pulse" />
              <div
                className="absolute w-64 h-64 border border-primary-300/20 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
              <div
                className="absolute w-72 h-72 border border-primary-200/10 rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              />
            </div>

            {/* Heart icon */}
            <div className="relative z-10 group cursor-pointer">
              <div className="absolute inset-0 blur-2xl bg-primary-400/20 rounded-full group-hover:bg-primary-400/40 transition-all duration-500" />
              <Heart
                size={140}
                className="text-primary-600 relative z-10 drop-shadow-lg animate-pulse group-hover:scale-110 transition-transform duration-500"
                fill="currentColor"
                strokeWidth={1}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob { animation: blob 7s infinite; }
      `}</style>
    </section>
  );
}

export default About;
