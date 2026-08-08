import { motion } from 'motion/react';
import { Waves, Zap } from 'lucide-react';

export default function Technology() {
  return (
    <section id="technology" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 lg:mb-0 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-200 to-blue-200 rounded-3xl transform rotate-3 scale-105 blur-xl opacity-50" />
            <img
              className="relative rounded-3xl shadow-2xl w-full object-cover h-[600px]"
              src="https://images.unsplash.com/photo-1584362917165-526a968579e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Therapy Technology"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Waves className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900">Deep Penetration</h4>
              </div>
              <p className="text-sm text-gray-600">Reaches 20-30cm deep into tissue and bone marrow.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">The Science Behind the Healing</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl mb-8">
              Dual Therapy for Maximum Results
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-teal-100 text-teal-600">
                    <Zap className="h-8 w-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">PEMF Technology</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Pulsed Electromagnetic Field (PEMF) therapy mimics the Earth's natural magnetic frequencies. It recharges your cells like tiny batteries, improving their function, reducing inflammation, and accelerating repair.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-100 text-blue-600">
                    <Waves className="h-8 w-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Terahertz Waves</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Operating at the same frequency as healthy human cells, Terahertz waves penetrate deep into the body. They resonate with your cells to clear blockages, improve microcirculation, and stimulate stem cell production.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-700 italic font-medium">
                "The combination of PEMF and Terahertz in the Olylife Tera P90 creates a synergistic effect that is far more powerful than either therapy alone."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
