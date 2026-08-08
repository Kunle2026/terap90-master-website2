import { motion } from 'motion/react';
import { ArrowLeft, MessageCircle, Phone, MapPin, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_DETAILS } from '../constants';

export default function Contact() {
  const addressQuery = encodeURIComponent(CONTACT_DETAILS.mapQuery);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${addressQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`;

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
          <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">Contact Us</h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <a
              href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=Hello%2C%20I%20have%20an%20inquiry%20regarding%20your%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-8 bg-teal-50 hover:bg-teal-100 rounded-2xl transition-colors border border-teal-100 group"
            >
              <div className="h-16 w-16 bg-teal-600 text-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-teal-600/30">
                <MessageCircle className="h-8 w-8" />
              </div>
              <span className="font-bold text-teal-900 text-xl">Chat With Us</span>
              <span className="text-teal-700 mt-2">On WhatsApp</span>
            </a>

            <a
              href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
              className="flex flex-col items-center justify-center p-8 bg-blue-50 hover:bg-blue-100 rounded-2xl transition-colors border border-blue-100 group"
            >
              <div className="h-16 w-16 bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/30">
                <Phone className="h-8 w-8" />
              </div>
              <span className="font-bold text-blue-900 text-xl">Call Us</span>
              <span className="text-blue-700 mt-2">{CONTACT_DETAILS.phone}</span>
            </a>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="flex items-start gap-4 mb-6">
              <MapPin className="h-8 w-8 text-teal-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-900 text-2xl">Office Location</h3>
                <p className="text-gray-600 mt-2 text-lg leading-relaxed">
                  {CONTACT_DETAILS.name}<br />
                  {CONTACT_DETAILS.addressLines[0]}<br />
                  {CONTACT_DETAILS.addressLines[1]}<br />
                  {CONTACT_DETAILS.addressLines[2]}
                </p>
              </div>
            </div>

            <div className="w-full h-64 sm:h-96 rounded-xl overflow-hidden mb-6 border border-gray-200 bg-gray-200">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedUrl}
              ></iframe>
            </div>
            
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors"
            >
              <Navigation className="h-6 w-6" />
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
