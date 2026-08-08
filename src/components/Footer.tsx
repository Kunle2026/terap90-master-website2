import { Activity, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_DETAILS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-teal-600 p-2 rounded-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Olylife Tera P90</span>
            </Link>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Experience the combined power of PEMF and Terahertz therapy for deep cellular rejuvenation, pain relief, and enhanced vitality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/#benefits" className="text-sm hover:text-teal-400 transition-colors">Benefits</Link></li>
              <li><Link to="/#technology" className="text-sm hover:text-teal-400 transition-colors">Technology</Link></li>
              <li><Link to="/#how-it-works" className="text-sm hover:text-teal-400 transition-colors">How It Works</Link></li>
              <li><Link to="/#reviews" className="text-sm hover:text-teal-400 transition-colors">Reviews</Link></li>
              <li><Link to="/#faq" className="text-sm hover:text-teal-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/contact" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-teal-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-sm hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-sm hover:text-teal-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{CONTACT_DETAILS.name}<br />{CONTACT_DETAILS.addressLines[0]}<br />{CONTACT_DETAILS.addressLines[1]}<br />{CONTACT_DETAILS.addressLines[2]}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm">Call or WhatsApp: {CONTACT_DETAILS.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm">{CONTACT_DETAILS.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-start gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left flex-shrink-0">
            &copy; {new Date().getFullYear()} Olylife Tera P90. All rights reserved.
          </p>
          <div className="text-xs text-gray-600 text-center md:text-right max-w-2xl space-y-2">
            <p>
              Disclaimer: The Olylife Tera P90 is not intended to diagnose, treat, cure, or prevent any disease. Please consult your physician before use.
            </p>
            <p>
              This website is operated independently by an authorized independent distributor and is not the official OlyLife or Tera P90 website. It is not owned, operated, or endorsed by OlyLife.
            </p>
            <p>
              All product names, company names, logos, and trademarks, including OLYLIFE and Tera P90, are the property of their respective owners and are used for identification purposes only.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
