import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import CustomOrder from './components/CustomOrder';
import AiAssistant from './components/AiAssistant';
import About from './components/About';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-pm-sand selection:text-pm-brown">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Catalog />
        <CustomOrder />
        <Gallery />
        {/* AI Assistant Feature Integration */}
        <AiAssistant />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;