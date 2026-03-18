import React from "react";
import { useScrollReveal } from "../../../hooks/useScrollReveal";

const doctors = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Chief Medical Officer",
    specialty: "Internal Medicine",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400",
    delay: 0,
  },
  {
    name: "Dr. Marcus Chen",
    role: "Head of Cardiology",
    specialty: "Cardiovascular",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
    delay: 150,
  },
  {
    name: "Dr. Emily Reyes",
    role: "Family Medicine Specialist",
    specialty: "Family Care",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400&h=400",
    delay: 300,
  },
];

function DoctorCard({ name, role, specialty, image, delay }) {
  return (
    <div
      data-reveal="up"
      data-delay={delay}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 cursor-pointer"
    >
      {/* Photo with zoom + overlay */}
      <div className="relative overflow-hidden h-72">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600 ease-out"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-800/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-center pb-6">
          <span className="text-white font-semibold text-sm px-5 py-2.5 rounded-full border-2 border-white/70 backdrop-blur-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
            View Profile →
          </span>
        </div>
        {/* Specialty badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold px-3 py-1 rounded-full border border-primary-100 shadow-sm">
          {specialty}
        </div>
      </div>

      {/* Info */}
      <div className="p-6 border-l-4 border-transparent group-hover:border-primary-500 transition-all duration-300">
        <h3 className="text-xl font-bold text-slate-900 mb-1">{name}</h3>
        <p className="text-primary-600 font-medium text-sm">{role}</p>
      </div>
    </div>
  );
}

function Doctors() {
  const sectionRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="specialists"
      ref={sectionRef}
      className="py-24 px-4 bg-slate-100 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            data-reveal="up"
            data-delay="0"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight"
          >
            Meet Our{" "}
            <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Specialists
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="120"
            className="text-slate-600 max-w-2xl mx-auto text-lg"
          >
            World-class doctors dedicated to providing you with the highest
            standard of personalized medical care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((d) => (
            <DoctorCard key={d.name} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Doctors;
