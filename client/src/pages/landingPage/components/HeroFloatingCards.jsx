import React from "react";
import { Star, Calendar, Users } from "lucide-react";

const cards = [
  {
    id: 1,
    icon: <Users className="w-4 h-4 text-teal-600" />,
    label: "500+ Doctors",
    sub: "Specialists available",
    animClass: "float-card-1",
    style: {
      top: "8%",
      left: "-6%",
    },
  },
  {
    id: 2,
    icon: <Calendar className="w-4 h-4 text-primary-600" />,
    label: "Easy Booking",
    sub: "Book in seconds",
    animClass: "float-card-2",
    style: {
      top: "2%",
      right: "0%",
    },
  },
  {
    id: 3,
    icon: <Star className="w-4 h-4 text-amber-500" />,
    label: "4.9 Rating",
    sub: "From 12k+ reviews",
    animClass: "float-card-3",
    style: {
      bottom: "12%",
      right: "-4%",
    },
  },
];

function HeroFloatingCards() {
  return (
    <>
      {cards.map((card) => (
        <div
          key={card.id}
          className={`floating-card ${card.animClass}`}
          style={card.style}
        >
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-white shadow-sm">
              {card.icon}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-none">
                {card.label}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default HeroFloatingCards;
