import React from "react";
import { useScrollReveal } from "../../../../hooks/useScrollReveal";
import services from "../../fakeDb/services";
import ServiceCard from "./ServiceCard";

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
          <ServiceCard key={s.id} {...s} />
        ))}
      </div>
    </section>
  );
}

export default Services;
