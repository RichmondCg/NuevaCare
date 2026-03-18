import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTilt3D } from "../../../../hooks/useScrollReveal";

function ServiceCard({ title, desc, icon, color, delay }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt3D({ max: 14 });
  const navigate = useNavigate();
  const ServiceIcon = icon;

  const handleOpenService = () => {
    navigate(`/services`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={handleOpenService}
      role="button"
      tabIndex={0}
      data-reveal="scale"
      data-delay={delay}
      className="group relative flex flex-col gap-4 p-7 rounded-2xl bg-white border border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-400 cursor-pointer overflow-hidden"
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
          <ServiceIcon size={26} className="text-primary-700" />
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

export default ServiceCard;
