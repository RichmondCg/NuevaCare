import React from "react";
import { Calendar, ShieldCheck, Activity } from "lucide-react";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import Services from "./components/Services";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import Doctors from "./components/Doctors";
import Faq from "./components/faq";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
const LandingPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Stats/Trust Bar */}
      <Stats />

      {/* About Section */}
      <About />

      {/* Vision and Mission Section */}
      <VisionMission />

      {/* Services Section */}
      <Services />

      {/* Doctors Section */}
      <Doctors />

      {/* FAQ Section */}
      <Faq />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
