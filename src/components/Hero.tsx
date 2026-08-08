import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, PlayCircle, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-teal-100/40 blur-3xl mix-blend-multiply" />
        <div className="absolute top-40 -left-20 w-[500px] h-[500px] rounded-full bg-blue-100/40 blur-3xl mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-teal-600 animate-pulse" />
              Next-Gen Therapy Device
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.1]">
              Revitalize Your Body with <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">Olylife Tera P90</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
              Experience the combined power of PEMF and Terahertz therapy for deep cellular rejuvenation, pain relief, and enhanced vitality. Just 30 minutes a day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#order"
                className="inline-flex justify-center items-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-teal-700 transition-all hover:scale-105 shadow-xl shadow-teal-600/20"
              >
                Order Yours Today
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex justify-center items-center gap-2 bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all hover:border-gray-300"
              >
                <PlayCircle className="h-5 w-5 text-teal-600" />
                See How It Works
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-sm text-gray-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                Clinically Proven
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                FDA Registered
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                1-Year Warranty
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5 bg-white p-4">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Olylife Tera P90 Device"
                className="w-full h-[500px] object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Dual Therapy</p>
                    <p className="text-xl font-bold text-gray-900">PEMF + Terahertz</p>
                  </div>
                  <div className="h-12 w-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Activity className="h-6 w-6 text-teal-600" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
