import React from "react";
import Button from "./components/Button";
function Faq() {
  return (
    <section>
      <div className="max-w-7xl mx-auto py-24 px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Answers to common questions about our services, booking process, and
            more.
          </p>
        </div>
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              question: "How do I book an appointment?",
              answer:
                "You can book an appointment by clicking the 'Let's Book Now' button at the top of the page, which will take you to our AI-powered booking    assistant. It will guide you through the process step-by-step.",
            },
            {
              question: "What services do you offer?",
              answer:
                "We offer a wide range of medical services including general check-ups, specialist consultations, diagnostic testing, and preventive care. You can find more details in our Services section.",
            },
            {
              question: "Do you accept insurance?",
              answer:
                "Yes, we accept most major insurance plans. During the booking process, you can enter your insurance information to see if it's accepted.",
            },
          ].map((faq, i) => (
            <Button faq={faq} i={i} key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
