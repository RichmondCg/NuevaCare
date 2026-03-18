import React from "react";

function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, #0d9488 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Large primary orb — top left */}
      <div
        className="hero-orb"
        style={{
          width: "600px",
          height: "600px",
          top: "-180px",
          left: "-120px",
          background:
            "radial-gradient(circle at 40% 40%, #ccfbf1 0%, #5eead4 40%, transparent 70%)",
          animationDuration: "14s",
          animationDelay: "0s",
        }}
      />

      {/* Secondary orb — top right */}
      <div
        className="hero-orb"
        style={{
          width: "500px",
          height: "500px",
          top: "-100px",
          right: "-80px",
          background:
            "radial-gradient(circle at 60% 30%, #f0fdfa 0%, #2dd4bf 40%, transparent 70%)",
          animationDuration: "18s",
          animationDelay: "-6s",
        }}
      />

      {/* Accent orb — bottom center */}
      <div
        className="hero-orb"
        style={{
          width: "400px",
          height: "400px",
          bottom: "-100px",
          left: "35%",
          background:
            "radial-gradient(circle at 50% 60%, #99f6e4 0%, #0d9488 40%, transparent 70%)",
          animationDuration: "22s",
          animationDelay: "-10s",
        }}
      />

      {/* Small accent orb — mid left */}
      <div
        className="hero-orb"
        style={{
          width: "250px",
          height: "250px",
          top: "40%",
          left: "5%",
          background:
            "radial-gradient(circle at 50% 50%, #14b8a6 0%, transparent 70%)",
          animationDuration: "16s",
          animationDelay: "-3s",
        }}
      />

      {/* Frosted glass white shimmer overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(240,253,250,0.35) 50%, rgba(255,255,255,0.55) 100%)",
        }}
      />
    </div>
  );
}

export default HeroBackground;
