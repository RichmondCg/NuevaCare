import React from "react";
import { Stethoscope, Activity, Users, ArrowRight } from "lucide-react";
import { useScrollReveal, useTilt3D } from "../../../hooks/useScrollReveal";

const services = [
  {
    title: "General Checkup",
    desc: "Comprehensive medical assessment and preventive care planning for patients of all ages.",
    icon: Stethoscope,
    color: "from-teal-400 to-primary-600",
    delay: 0,
  },
  {
    title: "Cardiology",
    desc: "Advanced heart health diagnostics and treatment by board-certified specialists.",
    icon: Activity,
    color: "from-primary-500 to-violet-500",
    delay: 150,
  },
  {
    title: "Family Medicine",
    desc: "Holistic healthcare services for your entire family — from newborns to seniors.",
    icon: Users,
    color: "from-amber-400 to-primary-500",
    delay: 300,
  },
];

function ServiceCard({ title, desc, icon: Icon, color, delay }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt3D({ max: 14 });

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-reveal="scale"
      data-delay={delay}
      className="group relative flex flex-col gap-4 p-7 rounded-2xl bg-white border border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-400 cursor-default overflow-hidden"
      style={{ transformOrigin: "center center" }}
    >
      {/* Gradient hover background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Icon with glow */}
      <div className="relative">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${color} rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500 scale-75`}
        />
        <div className="relative flex-shrink-0 p-3.5 rounded-xl bg-primary-50 group-hover:bg-primary-100 transition-colors duration-300 w-fit">
          <Icon size={26} className="text-primary-700" />
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-bold text-slate-900 text-xl mb-2 group-hover:text-primary-700 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
      </div>

      {/* Slide-in "Learn more" link */}
      <div className="flex items-center gap-2 text-primary-600 font-semibold text-sm overflow-hidden">
        <span className="translate-x-[-110%] group-hover:translate-x-0 transition-transform duration-400 ease-out flex items-center gap-1.5">
          Learn more <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );
}

function Services() {
  const sectionRef = useScrollReveal({ threshold: 0.12 });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 px-4 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2
          data-reveal="up"
          data-delay="0"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight"
        >
          Comprehensive{" "}
          <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
            Services
          </span>
        </h2>
        <p
          data-reveal="up"
          data-delay="120"
          className="text-slate-600 max-w-2xl mx-auto text-lg"
        >
          From routine checkups to specialized treatments, our state-of-the-art
          facility provides complete medical care under one roof.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}

export default Services;
