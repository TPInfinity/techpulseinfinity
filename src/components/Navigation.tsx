import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Navigation = ({ activeSection, setActiveSection }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'services', label: 'SERVICES' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 border-2 border-cyan-400 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                TechPulse-Infinity
              </h1>
              <p className="text-xs text-cyan-400/70 tracking-widest">FUTURE TECH SOLUTIONS</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-6 py-2 text-sm font-medium tracking-wider transition-all duration-300 relative group ${
                  activeSection === item.id ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-300'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                <div
                  className={`absolute inset-0 bg-cyan-500/10 border border-cyan-500/30 transform transition-all duration-300 ${
                    activeSection === item.id
                      ? 'scale-100 opacity-100'
                      : 'scale-90 opacity-0 group-hover:scale-95 group-hover:opacity-50'
                  }`}
                  style={{ clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)' }}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-cyan-500/20">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-6 py-4 text-sm font-medium tracking-wider transition-all duration-300 border-l-4 ${
                activeSection === item.id
                  ? 'text-cyan-400 border-cyan-400 bg-cyan-500/10'
                  : 'text-gray-400 border-transparent hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-cyan-500/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
