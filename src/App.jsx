import React, { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/HeroTemp';
import Features from './components/sections/Features';
import BigImageSection from './components/sections/BigImageSection';
import Specs from './components/sections/Specs';
import Configurator from './components/sections/Configurator';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';

function App() {
  useEffect(() => {
    // Evita scroll automático si la URL tiene hash
    if (window.location.hash) {
      history.replaceState(null, '', ' ');
    }
  }, []);

  return (
    <div className="font-sans bg-white selection:bg-[#C9A66B] selection:text-white">
      <Navbar />
      <Hero id="overview" />
      <Features id="craft" />
      <BigImageSection id="big-image" />
      <Specs id="specs" />
      <Configurator id="configurator" />
      <CTA id="cta" />
      <Footer />
    </div>
  );
}

export default App;
