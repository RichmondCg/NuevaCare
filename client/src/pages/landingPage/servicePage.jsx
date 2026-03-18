import React from "react";
import { Link } from "react-router-dom";
import services from "./fakeDb/services";

function ServicePage() {
  return (
    <main className="py-20 px-4 flex flex-col min-h-screen">
      <Link
        to="/#services"
        className="w-fit mt-6 px-4 py-2 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition-colors"
      >
        Back to Services
      </Link>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-primary-600 mb-4">
              {service.title}
            </h2>
            <p className="text-slate-700">{service.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ServicePage;
