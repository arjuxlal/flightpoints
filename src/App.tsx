import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Destinations from './components/Destinations';
import HowItWorks from './components/HowItWorks';
import AppPromotion from './components/AppPromotion';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CustomerSupport from './components/CustomerSupport';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <Destinations />
        <Features />
        <HowItWorks />
        <AppPromotion />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <CustomerSupport />
    </div>
  );
}

export default App;
