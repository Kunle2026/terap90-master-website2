import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Technology from '../components/Technology';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import WhereToBuy from '../components/WhereToBuy';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-teal-200 selection:text-teal-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Technology />
        <HowItWorks />
        <Testimonials />
        <WhereToBuy />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
