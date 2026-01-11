import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Particles from './components/Particles';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    document.title = 'TechPulse-Infinity | Future Tech Solutions';
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <Particles />
      <div className="relative z-10">
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
        <Hero setActiveSection={setActiveSection} />
        <Services />
        <About />
        <Contact />
      </div>
    </div>
  );
}

export default App;
