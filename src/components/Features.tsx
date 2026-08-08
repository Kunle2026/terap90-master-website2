import { motion } from 'motion/react';
import { HeartPulse, Zap, Moon, Activity, ShieldCheck, BatteryCharging, Radio, Sliders, Briefcase } from 'lucide-react';

const features = [
  {
    name: 'Pain Relief',
    description: 'Reduces inflammation and alleviates chronic pain in joints and muscles.',
    icon: HeartPulse,
  },
  {
    name: 'Improved Circulation',
    description: 'Enhances microcirculation, delivering more oxygen and nutrients to cells.',
    icon: Activity,
  },
  {
    name: 'Better Sleep',
    description: 'Calms the nervous system, promoting deeper and more restorative sleep.',
    icon: Moon,
  },
  {
    name: 'Cellular Repair',
    description: 'Stimulates cellular regeneration and accelerates the body\'s natural healing process.',
    icon: Zap,
  },
  {
    name: 'Boosted Immunity',
    description: 'Strengthens the immune system by improving lymphatic drainage.',
    icon: ShieldCheck,
  },
  {
    name: 'Increased Energy',
    description: 'Recharges your cells, leaving you feeling more energized and focused.',
    icon: BatteryCharging,
  },
  {
    name: 'Advanced Waveform Technology',
    description: 'Utilizes precise frequencies to penetrate deep into tissues, ensuring maximum therapeutic benefit.',
    icon: Radio,
  },
  {
    name: 'User-Friendly Interface',
    description: 'Simple controls and intuitive design make it easy for anyone to operate and customize their therapy.',
    icon: Sliders,
  },
  {
    name: 'Portability',
    description: 'Lightweight and compact design allows you to enjoy professional-grade therapy wherever you go.',
    icon: Briefcase,
  },
];

export default function Features() {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Tera P90?</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Transform Your Health from the Inside Out
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Our dual-therapy device targets the root cause of discomfort, providing holistic benefits for your entire body.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 bg-gray-50 rounded-2xl hover:bg-teal-50 transition-colors duration-300 border border-gray-100 hover:border-teal-100 group"
            >
              <div className="absolute top-8 right-8 text-teal-100 group-hover:text-teal-200 transition-colors">
                <feature.icon className="h-24 w-24 opacity-20" />
              </div>
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-xl bg-teal-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-teal-600/30 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
