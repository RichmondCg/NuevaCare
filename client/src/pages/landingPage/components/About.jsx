import React from "react";
import { Heart, Zap, Shield, Clock } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="w-full py-20 px-4 sm:px-6 lg:px-8 mt-8 bg-gradient-to-b from-slate-50 via-primary-50/30 to-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary-700 bg-primary-100 rounded-full mb-4 border border-primary-300">
            <Heart size={16} /> Heart Health Care
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            About Our{" "}
            <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Cardiac Care
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-600 leading-relaxed mb-2">
            We combine compassionate doctors, modern diagnostics, and preventive
            care plans to protect every heartbeat.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              From early screening to long-term wellness support, our team helps
              patients build stronger, healthier hearts every day.
            </p>

            {/* Features with Icons */}
            <div className="space-y-4">
              <div className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 mt-1 p-2.5 rounded-lg bg-primary-100 group-hover:bg-primary-200 transition-colors">
                  <Clock size={20} className="text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    24/7 Care Support
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Round-the-clock emergency and routine care available
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 mt-1 p-2.5 rounded-lg bg-primary-100 group-hover:bg-primary-200 transition-colors">
                  <Zap size={20} className="text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Preventive Checkups
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Advanced screening and early detection programs
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 mt-1 p-2.5 rounded-lg bg-primary-100 group-hover:bg-primary-200 transition-colors">
                  <Shield size={20} className="text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Trusted Specialists
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Board-certified cardiologists with decades of experience
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 flex items-center justify-center">
            {/* Animated Background Glow */}
            <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
              <div className="absolute w-64 h-64 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
              <div
                className="absolute w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
                style={{ animationDelay: "4s" }}
              ></div>
            </div>

            {/* Pulsing Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-56 h-56 border-2 border-primary-400/30 rounded-full animate-pulse"></div>
              <div
                className="absolute w-64 h-64 border border-primary-300/20 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="absolute w-72 h-72 border border-primary-200/10 rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>

            {/* Heart Icon with Glow */}
            <div className="relative z-10">
              <div className="absolute inset-0 blur-2xl bg-primary-400/20 rounded-full"></div>
              <Heart
                size={140}
                className="text-primary-600 relative z-10 drop-shadow-lg animate-pulse"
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
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </section>
  );
}

export default About;
