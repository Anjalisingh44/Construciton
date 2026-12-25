import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does HomeBizz service work?",
    questionNp: "HomeBizz सेवा कसरी काम गर्छ ?",
    answer: "We assess your requirements with our expert engineers, create a tailored execution plan, and deliver services within the committed timeline.",
    answerNp: "हामी अनुभवी इन्जिनियर र प्राविधिकहरूको टोलीबाट तपाईंको समस्या मूल्याङ्कन गर्छौं, समाधान योजना बनाउँछौं र तय गरिएको समयमा सेवा प्रदान गर्छौं।",
  },
  {
    question: "Can HomeBizz execute if I already know the issue?",
    questionNp: "मेरोमा inspection गर्नु पर्दैन, समस्या पहिल्यै थाहा छ। काम मात्र गर्नु पर्छ भने पनि HomeBizz ले गर्छ ?",
    answer: "Yes, if the requirement is clear, we can proceed directly to execution and deployment of our specialized teams.",
    answerNp: "हो, यदि समस्या पहिले नै स्पष्ट छ भने हामी सिधै कामको लागि सेवा दिन सक्छौं।",
  },
  {
    question: "Why choose to work with HomeBizz?",
    questionNp: "किन HomeBizz सँगै काम गर्ने ?",
    answer: "We prioritize integrity, technical expertise, and on-time delivery. Your satisfaction and structural safety are our primary goals.",
    answerNp: "हामी इमानदार, दक्ष र समयमै सेवा दिने हो। तपाईंको सन्तुष्टि नै हाम्रो प्राथमिकता हो।",
  },
  {
    question: "What services does HomeBizz provide?",
    questionNp: "HomeBizz ले कुन-कुन सेवा प्रदान गर्छ?",
    answer: "Our services include design and build, renovation and repair, interior design, and architectural and structural design.",
    answerNp: "हाम्रा सेवाहरूमा डिजाइन तथा निर्माण, मर्मत तथा नवीकरण, इन्टेरियर डिजाइन, र वास्तुकला तथा संरचनात्मक डिजाइन समावेश छन्।",
  },
  {
    question: "How can I request a project estimate?",
    questionNp: "म आफ्नो परियोजनाको लागत अनुमान कसरी माग्न सक्छु?",
    answer: "Share the project location and what you have in mind. Drawings, measurements, or site photos can help us understand the scope and discuss the next steps.",
    answerNp: "परियोजनाको स्थान र आफ्नो आवश्यकताबारे जानकारी दिनुहोस्। नक्सा, नाप वा साइटका तस्बिरले कामको दायरा बुझ्न र अर्को चरणबारे छलफल गर्न मद्दत गर्छ।",
  },
  {
    question: "How long will my project take?",
    questionNp: "मेरो परियोजना पूरा हुन कति समय लाग्छ?",
    answer: "Timing depends on the project scope, site conditions, approvals, and material choices. Once we understand the requirements, we can discuss a realistic schedule and key milestones.",
    answerNp: "समय परियोजनाको दायरा, साइटको अवस्था, आवश्यक स्वीकृति र सामग्रीको छनोटमा निर्भर हुन्छ। आवश्यकता बुझेपछि हामी यथार्थपरक समयतालिका र मुख्य चरणबारे छलफल गर्छौं।",
  },
  {
    question: "Can you renovate or repair an existing property?",
    questionNp: "के तपाईंले पुरानो भवनको मर्मत वा नवीकरण गर्नुहुन्छ?",
    answer: "Yes. We can review the existing property's condition and your goals, then discuss suitable repair, upgrade, or renovation options.",
    answerNp: "हो। हामी भवनको हालको अवस्था र तपाईंको आवश्यकताबारे बुझेर उपयुक्त मर्मत, सुधार वा नवीकरणका विकल्पबारे छलफल गर्न सक्छौं।",
  },
  {
    question: "What should I prepare for the first discussion?",
    questionNp: "पहिलो छलफलका लागि मैले के तयारी गर्नुपर्छ?",
    answer: "If available, bring the site location, any plans or measurements, photos, and a short list of your priorities. An approximate budget or preferred timing can also help.",
    answerNp: "सम्भव भए साइटको स्थान, नक्सा वा नाप, तस्बिर र आफ्ना प्राथमिकताहरूको सूची ल्याउनुहोस्। अनुमानित बजेट वा चाहेको समयबारे जानकारीले पनि मद्दत गर्छ।",
  },
];

const QA = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="bg-white" id="faq">
      <div className="mx-auto max-w-5xl px-5 md:px-8" ref={ref}>
        <div className="mb-10 text-center md:mb-12">
          <div className="mb-4 inline-flex items-center justify-center gap-2 bg-slate-50 px-3 py-2">
            <HelpCircle className="h-4 w-4 text-cyan-700" />
            <span className="section-eyebrow !text-[10px]">Support Center</span>
          </div>
          <h2 className="section-heading mb-4">Common Questions</h2>
          <p className="mx-auto max-w-xl text-base leading-7 text-slate-600">Helpful details about planning, design, construction, and working with our team.</p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className={`group transition-colors duration-200 ${openIndex === index ? "bg-cyan-50/40" : "hover:bg-slate-50"
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left md:px-6 md:py-6"
              >
                <div className="flex-grow pr-4">
                  <h3 className={`text-base font-bold leading-snug transition-colors md:text-lg ${openIndex === index ? "text-cyan-700" : "text-slate-800"}`}>
                    {faq.question}
                  </h3>
                  <span className="mt-1 block text-sm font-medium leading-6 text-slate-500">
                    {faq.questionNp}
                  </span>
                </div>
                <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center transition-colors ${openIndex === index ? "bg-cyan-700 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-200 px-4 pb-5 pt-4 md:px-6 md:pb-6">
                      <p className="mb-3 text-base leading-7 text-slate-700">
                        {faq.answer}
                      </p>
                      <p className="border-l-2 border-cyan-200 pl-4 text-sm leading-6 text-slate-600 md:text-base">
                        {faq.answerNp}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QA;
