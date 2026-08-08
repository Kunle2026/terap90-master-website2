import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What is the Olylife Tera P90?",
    answer: "The Olylife Tera P90 is an advanced therapy device that combines Pulsed Electromagnetic Field (PEMF) technology with Terahertz waves to promote cellular repair, improve circulation, and alleviate pain.",
  },
  {
    question: "How often should I use the device?",
    answer: "For optimal results, we recommend using the device for 30 minutes daily. However, you can adjust the frequency based on your specific needs and comfort level.",
  },
  {
    question: "Is it safe for everyone?",
    answer: "While generally safe for most people, it is not recommended for individuals with pacemakers, pregnant women, or those with severe bleeding disorders. Always consult your healthcare provider before starting any new therapy.",
  },
  {
    question: "How long does it take to see results?",
    answer: "Many users report feeling more relaxed and energized after the first session. Significant improvements in chronic pain and circulation typically become noticeable after 2 to 4 weeks of consistent daily use.",
  },
  {
    question: "Does it come with a warranty?",
    answer: "Yes, the Olylife Tera P90 comes with a standard 1-year manufacturer's warranty covering any defects in materials or workmanship.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Got Questions?</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </p>
          <p className="mt-4 text-xl text-gray-500">
            Find answers to common questions about the Olylife Tera P90.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex justify-between items-center focus:outline-none"
              >
                <span className="text-lg font-semibold text-gray-900 text-left">{faq.question}</span>
                <ChevronDown
                  className={`h-6 w-6 text-gray-400 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-teal-600' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.answer}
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
}
