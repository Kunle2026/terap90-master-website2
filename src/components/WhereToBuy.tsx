import { motion } from 'motion/react';
import { ShoppingCart, ShieldCheck, CreditCard } from 'lucide-react';
import { CONTACT_DETAILS } from '../constants';

export default function WhereToBuy() {
  return (
    <section id="order" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Ready to Transform Your Health?</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl mb-6">
                Get Your Olylife Tera P90 Today
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Experience the combined power of PEMF and Terahertz therapy in the comfort of your own home. Order now and start your journey to better health, reduced pain, and increased vitality.
              </p>
              
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="bg-teal-100 p-2 rounded-full text-teal-600">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-gray-700 font-medium">1-Year Official Warranty</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-teal-100 p-2 rounded-full text-teal-600">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <span className="text-gray-700 font-medium">Secure Checkout Process</span>
                </div>
              </div>

              <motion.a
                href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=Hello%2C%20I%20am%20interested%20in%20the%20Olylife%20Tera%20P90%20device.%20I%20would%20like%20to%20proceed%20with%20a%20secure%20checkout.`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/30 w-full sm:w-auto"
              >
                <ShoppingCart className="h-5 w-5" />
                Shop Now - Secure Checkout
              </motion.a>
              <p className="mt-4 text-sm text-gray-500 text-center sm:text-left">
                Need help ordering? Call or WhatsApp: <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`} className="text-teal-600 font-medium hover:underline">{CONTACT_DETAILS.phone}</a>
              </p>
            </div>
            <div className="bg-teal-900 p-12 lg:p-16 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay" />
              </div>
              <div className="relative z-10 text-center">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl inline-block">
                  <h3 className="text-2xl font-bold text-white mb-2">Special Offer</h3>
                  <div className="text-5xl font-extrabold text-teal-300 mb-4">$999<span className="text-xl text-teal-100 font-normal line-through ml-3">$1,299</span></div>
                  <p className="text-teal-50 mb-6">Limited time discount. Save $300 today!</p>
                  <div className="text-sm text-teal-200 uppercase tracking-wider font-semibold">In Stock & Ready to Ship</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
