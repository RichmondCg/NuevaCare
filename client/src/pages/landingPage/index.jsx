import React from "react";
import { Calendar, ShieldCheck, Activity } from "lucide-react";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import Services from "./components/Services";
import Navigation from "../../components/Navigation";

const LandingPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      {/* Navigation */}
      <Navigation />
      {/* Hero Section */}
      <section
        id="hero"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-8 animate-fade-in shadow-sm border border-primary-200">
          <ShieldCheck className="w-4 h-4" /> Trusted Healthcare Excellence
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight animate-slide-up">
          Modern Care for <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-400">
            Your Better Tomorrow
          </span>
        </h1>
        <p
          className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Experience healthcare reimagined. Book your visit in seconds with our
          intelligent assistant, and get the premium care you deserve.
        </p>
        <div
          className="flex gap-4 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <button
            onClick={() => document.getElementById("ai-chat-trigger")?.click()}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 transform hover:-translate-y-1 flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" /> Let's Book Now
          </button>
        </div>
      </section>
      {/* Stats/Trust Bar */}
      <section className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
          <div>
            <div className="text-4xl font-bold text-slate-900 mb-2">98%</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Patient Satisfaction
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900 mb-2">15+</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Expert Specialists
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900 mb-2">Modern</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Medical Facilities
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900 mb-2">24/7</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Booking Availability
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <About />
      {/* Vision and Mission Section */}
      <VisionMission />

      {/* Services Section */}
      <Services />

      {/* Staff Section */}
      <section
        id="specialists"
        className="py-24 px-4 bg-slate-100 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                Specialists
              </span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              World-class doctors dedicated to providing you with the highest
              standard of personalized medical care.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Jenkins",
                role: "Chief Medical Officer",
                image:
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400",
              },
              {
                name: "Dr. Marcus Chen",
                role: "Head of Cardiology",
                image:
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
              },
              {
                name: "Dr. Emily Reyes",
                role: "Family Medicine Specialist",
                image:
                  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400&h=400",
              },
            ].map((doc, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-lg transition-shadow"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    {doc.name}
                  </h3>
                  <p className="text-primary-600 font-medium">{doc.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <Activity className="text-primary-500 h-10 w-10 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">
            NuevaCare Clinic
          </h2>
          <p className="mb-8 max-w-md">
            Setting the standard for modern, intelligent healthcare in your
            community.
          </p>
          <div className="text-sm">
            © {new Date().getFullYear()} NuevaCare Clinic. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
