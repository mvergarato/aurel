import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#111314] text-white py-24 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Branding con logo en texto igual que el navbar */}
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="relative z-50 group">
              <span className="text-3xl md:text-4xl font-serif tracking-widest uppercase text-white mb-6 block">
                AUREL
              </span>
            </a>
            <p className="text-gray-400 max-w-xs font-light leading-relaxed">
              Mobiliario de cocina premium que trasciende lo funcional para convertirse en inspiración y estilo.
            </p>
          </div>

          {/* Explorar */}
          <div>
            <h5 className="text-xs uppercase tracking-widest text-[#C9A66B] mb-6">Explorar</h5>
            <ul className="space-y-4 text-gray-400 font-light text-sm">
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Frentes & Encimeras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Cocinas Modulares
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Accesorios
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-xs uppercase tracking-widest text-[#C9A66B] mb-6">Legal</h5>
            <ul className="space-y-4 text-gray-400 font-light text-sm">
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Garantía
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#B5945C] transition-colors">
                  Términos
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-l text-gray-500 font-light uppercase tracking-wide">
          <p>© 2026 AUREL. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#B5945C] transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-[#B5945C] transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-[#B5945C] transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
