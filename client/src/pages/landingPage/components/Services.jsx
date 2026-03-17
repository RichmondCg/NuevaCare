import React from "react";
import { Stethoscope, Activity, Users } from "lucide-react";
function Services() {
  return (
    <section id="services" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          Comprehensive{" "}
          <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
            Services
          </span>
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          From routine checkups to specialized treatments, our state-of-the-art
          facility provides complete medical care under one roof.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "General Checkup",
            desc: "Comprehensive medical assessment and preventive care planning.",
            icon: Stethoscope,
          },
          {
            title: "Cardiology",
            desc: "Advanced heart health diagnostics and treatment by specialists.",
            icon: Activity,
          },
          {
            title: "Family Medicine",
            desc: "Holistic healthcare services for patients of all ages.",
            icon: Users,
          },
        ].map((service, i) => (
          <div
            key={i}
            className="group flex flex-col items-start gap-4 p-6 rounded-xl bg-white border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex-shrink-0 mt-1 p-3 rounded-lg bg-primary-100 group-hover:bg-primary-200 transition-colors">
              <service.icon size={24} className="text-primary-700" />
            </div>
            <h3 className="font-semibold text-slate-900 text-lg">
              {service.title}
            </h3>
            <p className="text-sm text-slate-600 mt-1">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
