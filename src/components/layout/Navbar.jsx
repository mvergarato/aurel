import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Links con id de sección
  const navLinks = [
    { name: 'Inicio', id: 'overview' },
    { name: 'Diseño', id: 'craft' },
    { name: 'Especificaciones', id: 'specs' },
    { name: 'Configurador', id: 'configurator' },
  ];

  // Scroll suave a sección
  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false); // Cierra el menú móvil
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md py-4 border-b border-gray-100'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="relative z-50 group">
          <span className="text-3xl md:text-4xl font-serif font-extrabold tracking-widest uppercase text-[#111314]">
            AUREL
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScrollTo(link.id)}
              className="text-sm font-medium text-[#111314] hover:text-[#B5945C] transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button variant="primary" className="py-2 px-6">
            Contacto
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-[#111314]" />
          ) : (
            <Menu className="w-6 h-6 text-[#111314]" />
          )}
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-in-out md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScrollTo(link.id)}
              className="text-2xl font-light text-[#111314] hover:text-[#B5945C] transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button variant="primary" className="mt-4">
            Solicitar Demo
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
