import { useState } from "react";
import { ChevronDown, HelpCircle, Phone, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What classes does Excellence International School offer?",
    answer:
      "Excellence International School offers learning programs from the early years through primary and middle school, along with daycare facilities. Please contact the admission team for the latest class availability.",
  },
  {
    question: "How can I apply for admission?",
    answer:
      "Parents can begin the admission process by submitting an admission enquiry. Our admission team will then guide you through the required documents, interaction, eligibility and further steps.",
  },
  {
    question: "Can parents visit the school before applying?",
    answer:
      "Yes. Parents are encouraged to visit the campus to understand the learning environment, facilities and academic approach. You can contact the school to schedule a campus visit.",
  },
  {
    question: "What documents are required for admission?",
    answer:
      "The required documents may vary depending on the class and admission stage. The admission team will provide the current document checklist when you submit an enquiry.",
  },
  {
    question: "Does the school provide transportation facilities?",
    answer:
      "Please contact the school for current transportation availability, routes, pickup points and applicable terms for your location.",
  },
  {
    question: "How does the school support overall student development?",
    answer:
      "Along with academics, students are encouraged to participate in sports, creative activities, events and other learning experiences designed to build confidence, communication, teamwork and life skills.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      {/* Background decorations */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div>
            {/* Small heading */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Frequently Asked Questions
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              Have Questions?
              <span className="block text-[#F4B400]">We Have Answers.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
              Find answers to some of the most common questions parents have
              about admissions, academics and school life.
            </p>

            {/* Contact card */}
            <div className="mt-8 overflow-hidden rounded-[22px] bg-[#123D6A] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4B400] text-[#123D6A]">
                <HelpCircle size={24} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-white">
                Still have a question?
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/65">
                Our admission team will be happy to help you with any questions
                about the school or admission process.
              </p>

              <a
                href="tel:+917055582117"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F4B400]"
              >
                <Phone size={16} />
                +91 7055582117
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* =================================================
              RIGHT SIDE - FAQ ACCORDION
          ================================================= */}

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#F4B400]/60 shadow-[0_10px_35px_rgba(0,0,0,0.06)]"
                      : "border-gray-100"
                  }`}
                >
                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    {/* Number */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#F4B400] text-[#123D6A]"
                          : "bg-[#123D6A]/5 text-[#123D6A]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question text */}
                    <span className="flex-1 text-sm font-bold text-[#123D6A] sm:text-base">
                      {faq.question}
                    </span>

                    {/* Arrow */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#123D6A] text-white"
                          : "bg-gray-50 text-[#123D6A]"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-[72px] border-t border-gray-100 px-5 py-5 sm:ml-[80px] sm:px-6">
                        <p className="text-sm leading-7 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
