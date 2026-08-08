import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_DETAILS } from '../constants';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-teal-600 font-medium hover:text-teal-700 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-100"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">Terms of Service</h1>
          
          <div className="prose prose-teal max-w-none text-gray-600 leading-relaxed space-y-6">
            <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
            
            <p>
              Welcome to Olylife Tera P90. These Terms of Service ("Terms") govern your use of our website and the purchase of our products. By accessing or using our website, you agree to be bound by these Terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing our website and purchasing our products, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Medical Disclaimer</h2>
            <p>
              The Olylife Tera P90 device is designed for general wellness and is not intended to diagnose, treat, cure, or prevent any disease. The information provided on this website is for educational purposes only and should not be considered medical advice. Always consult with a qualified healthcare professional before starting any new therapy or using our products, especially if you have pre-existing medical conditions, are pregnant, or use a pacemaker.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Products and Pricing</h2>
            <p>
              All products, services, features, and prices are subject to change at any time without notice. We make all reasonable efforts to accurately display the attributes of our products. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Orders and Payment</h2>
            <p>
              We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household, or per order. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Limitation of Liability</h2>
            <p>
              In no event shall Olylife Tera P90, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service or products.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of Nigeria, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Contact Information</h2>
            <p>
              Questions about the Terms of Service should be sent to us at {CONTACT_DETAILS.email} or by mail to:
            </p>
            <p className="bg-gray-50 p-4 rounded-lg mt-4 font-medium">
              {CONTACT_DETAILS.name}<br />
              {CONTACT_DETAILS.addressLines[0]}<br />
              {CONTACT_DETAILS.addressLines[1]}<br />
              {CONTACT_DETAILS.addressLines[2]}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
