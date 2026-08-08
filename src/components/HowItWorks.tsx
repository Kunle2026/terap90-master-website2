import { motion } from 'motion/react';
import { Plug, Footprints, Smile } from 'lucide-react';

const steps = [
  {
    id: 1,
    name: 'Plug It In',
    description: 'Find a comfortable spot, plug in the Olylife Tera P90, and select your desired intensity level.',
    icon: Plug,
  },
  {
    id: 2,
    name: 'Rest Your Feet',
    description: 'Place your bare feet on the device pads. The therapy works through the soles of your feet.',
    icon: Footprints,
  },
  {
    id: 3,
    name: 'Relax & Heal',
    description: 'Sit back and relax for 30 minutes while the dual-therapy waves revitalize your entire body.',
    icon: Smile,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Simple & Effective</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            How to Use the Tera P90
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Experience profound healing from the comfort of your own home in just three easy steps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative text-center"
              >
                <div className="flex items-center justify-center w-24 h-24 mx-auto bg-white rounded-full shadow-xl border-4 border-teal-50 mb-6 relative z-10">
                  <step.icon className="h-10 w-10 text-teal-600" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.name}</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a
            href="#order"
            className="inline-flex justify-center items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-colors shadow-xl"
          >
            Start Your Healing Journey
          </a>
        </div>
      </div>
    </section>
  );
}
