import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

export default function FAQAndCTASection() {
  // State tracking to handle smooth disclosure toggles independently
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What is CreditBuilderIQ?",
      answer: "CreditBuilderIQ provides personalized tools and educational insights designed to help you understand and improve your credit profile."
    },
    {
      question: "How does ScoreCasterIQ work?",
      answer: "ScoreCasterIQ analyzes your credit report and provides score simulations based on potential financial decisions."
    },
    {
      question: "What does identity theft protection include?",
      answer: "Dark web monitoring, SSN monitoring, fraud alerts, identity restoration services, and reimbursement coverage."
    },
    {
      question: "How often are credit reports updated?",
      answer: "Credit reports and scores are refreshed every 60 days."
    },
    {
      question: "Does the service protect my family?",
      answer: "Yes, Family Protection includes ID theft coverage and restoration services."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white select-none font-sans">

      {/* ==========================================
          FAQ SECTION
         ========================================== */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2">
            Most
          </span>
          <h2 className="text-3xl font-black tracking-tight text-[#1e293b]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List Container */}
        <div className="space-y-3 max-w-3xl mx-auto">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-[#f8fafc] border border-slate-100 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between py-4 px-6 text-left focus:outline-none group"
                >
                  <span className="text-[14px] font-bold text-slate-700 tracking-tight transition-colors group-hover:text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-slate-600' : ''
                      }`}
                  />
                </button>

                {/* Content Area with simple hidden/visible state toggle */}
                <div
                  className={`px-6 pb-4 transition-all duration-200 ${isOpen ? 'block opacity-100' : 'hidden opacity-0'
                    }`}
                >
                  <p className="text-[13px] font-medium leading-relaxed text-slate-500">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          FINAL CTA BANNER SECTION
         ========================================== */}
      <section
        className="w-full relative bg-cover bg-center bg-no-repeat py-20 px-6 text-center flex flex-col items-center justify-center min-h-[300px]"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1600')`
        }}
      >
        <div className="max-w-3xl mx-auto z-10 text-white">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-6 max-w-2xl mx-auto leading-snug">
            Protect Your Identity. Build Better Credit.
          </h2>
          <Link
            to="/signup"
            className="inline-flex h-11.5 items-center justify-center rounded-[10px] bg-[#008cff] px-8 text-[13px] font-extrabold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(0,140,255,0.4)] transition-all duration-200 hover:bg-[#0077d6] active:scale-[0.98]"
          >
            Start Trial For Only $1
          </Link>
        </div>
      </section>

      {/* ==========================================
          FOOTER LEGAL LINKS & TEXT
         ========================================== */}
      <footer className="w-full bg-white py-12 px-6 border-t border-slate-100 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Top Row Resource Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-bold text-[#008cff]">
            <a href="/terms" className="hover:underline">Terms of Service</a>
            <span className="text-slate-300">|</span>
            <a href="/privacy" className="hover:underline">Privacy Policy</a>
            <span className="text-slate-300">|</span>
            <a href="/dns" className="hover:underline">My Personal Info Rights</a>
          </div>

          {/* Trademark/Affiliation Disclaimers */}
          <div className="mt-10 space-y-4 max-w-4xl mx-auto text-[10px] font-medium leading-relaxed text-slate-400">
            <p>
              Results may vary. Not all accounts are eligible to be tracked or reported. Under normal operations, indicators update on scheduled monitoring engine runs. Check your bureau portal parameters for platform configuration details.
            </p>
            <p>
              All trademarks, brands, logos and references are products of their perspective holders. These product representations are not affiliated with, endorsed by, or linked directly to our brand portfolio configurations. All privileges reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}