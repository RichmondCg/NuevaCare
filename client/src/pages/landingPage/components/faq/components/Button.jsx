import React, { useState } from "react";

function Button({ faq, i }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      key={i}
      className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 cursor-pointer animate-fade-in hover:shadow-md hover:border-slate-300 hover:bg-slate-50"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          {faq.question}
        </h3>
        <button className="text-primary-600 hover:text-primary-700 font-medium text-2xl transition-colors">
          {isOpen ? "-" : "+"}
        </button>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <p className="text-slate-600">{faq.answer}</p>
      </div>
    </div>
  );
}

export default Button;
