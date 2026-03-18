import { Stethoscope, Activity, Users } from "lucide-react";

const services = [
  {
    id: "general-checkup",
    title: "General Checkup",
    desc: "Comprehensive medical assessment and preventive care planning for patients of all ages.",
    icon: Stethoscope,
    color: "from-teal-400 to-primary-600",
    delay: 0,
  },
  {
    id: "cardiology",
    title: "Cardiology",
    desc: "Advanced heart health diagnostics and treatment by board-certified specialists.",
    icon: Activity,
    color: "from-primary-500 to-violet-500",
    delay: 150,
  },
  {
    id: "family-medicine",
    title: "Family Medicine",
    desc: "Holistic healthcare services for your entire family — from newborns to seniors.",
    icon: Users,
    color: "from-amber-400 to-primary-500",
    delay: 300,
  },
];

export default services;
