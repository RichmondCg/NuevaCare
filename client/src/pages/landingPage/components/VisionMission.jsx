import React from "react";

function VisionMission() {
  return (
    <section className="grid sm:grid-cols-1 lg:grid-cols-2 w-full px-6 mx-auto mt-16 gap-12 max-w-7xl">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-4">
          Our Vision
        </h2>
        <p className="text-lg text-pretty text-slate-700 max-w-2xl whitespace-normal">
          To be the leading healthcare provider in our community, recognized for
          our commitment to excellence, innovation, and compassionate care. We
          envision a future where every patient receives personalized,
          high-quality medical services that enhance their health and
          well-being.
        </p>
      </div>
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-4">
          Our Mission
        </h2>
        <p className="text-lg text-pretty text-slate-700 max-w-2xl whitespace-normal">
          Our mission is to deliver exceptional healthcare services with a focus
          on patient-centered care. We are dedicated to improving the health of
          our community through innovative treatments, compassionate care, and a
          commitment to excellence in everything we do.
        </p>
      </div>
    </section>
  );
}

export default VisionMission;
