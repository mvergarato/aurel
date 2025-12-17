import React, { useState } from 'react';
import { motion, useViewportScroll, useTransform } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';
import heroImage2 from '../../assets/cocina-premium2.jpg';

const Specs = () => {
  const [openSection, setOpenSection] = useState('materials');
  const { scrollY } = useViewportScroll();

  // Parallax vertical: mueve la imagen ligeramente al hacer scroll
  const y = useTransform(scrollY, [0, 500], [0, 20]);

  const specsData = [
    {
      id: 'materials',
      label: 'Materiales & Acabados',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between">
            <span className="text-gray-500">Frentes</span>
            <span className="text-[#111314]">Nogal, Laca Mate o Vidrio Satinado</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Encimeras</span>
            <span className="text-[#111314]">Cuarzo, Mármol Carrara o Granito Negro</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Colores</span>
            <span className="text-[#111314]">Blanco, Gris Perla, Arena Beige</span>
          </li>
        </ul>
      )
    },
    {
      id: 'lighting',
      label: 'Iluminación & Extras',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between">
            <span className="text-gray-500">Iluminación</span>
            <span className="text-[#111314]">LED Integrado o Sin Iluminación</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Extras</span>
            <span className="text-[#111314]">Sistemas de almacenamiento oculto, paneles decorativos</span>
          </li>
        </ul>
      )
    },
    {
      id: 'dimensions',
      label: 'Dimensiones & Ergonomía',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between">
            <span className="text-gray-500">Altura estándar</span>
            <span className="text-[#111314]">90 cm base / 100 cm encimera</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Profundidad</span>
            <span className="text-[#111314]">60 cm</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Modular</span>
            <span className="text-[#111314]">Sí, combinable por módulos</span>
          </li>
        </ul>
      )
    },
    {
      id: 'warranty',
      label: 'Garantía & Certificaciones',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between">
            <span className="text-gray-500">Frentes & Encimeras</span>
            <span className="text-[#111314]">5 años</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Estructura & Mecanismos</span>
            <span className="text-[#111314]">10 años</span>
          </li>
          <li className="flex justify-between">
            <span className="text-gray-500">Certificaciones</span>
            <span className="text-[#111314]">ISO 9001 / CE / GREENGUARD</span>
          </li>
        </ul>
      )
    }
  ];

  return (
    <section id="specs" className="py-32 bg-[#F4F4F4]">
      <div className="container mx-auto px-6 flex flex-col md:flex-row-reverse gap-16 items-start">

        {/* Right: Imagen con animación y filtros tipo premium */}
        <div className="w-full md:w-1/2 sticky top-32">
          <FadeIn direction="right">
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
              style={{ y }}
            >
              <div className="w-full h-[400px] rounded-3xl overflow-hidden">
                <img
                  src={heroImage2}
                  alt="Cocina premium"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-70 contrast-95 saturate-75"
                />
                {/* Overlay degradado izquierdo */}
                <div className="absolute inset-0 left-0 w-1/2 bg-gradient-to-r from-white/25 via-transparent to-transparent pointer-events-none rounded-3xl" />
                {/* Bordes sutiles */}
                <div className="absolute inset-0 border border-white/10 pointer-events-none rounded-3xl" />
              </div>
            </motion.div>
          </FadeIn>
        </div>

        {/* Left: Accordion Specs */}
        <div className="w-full md:w-1/2">
          <FadeIn>
            <h3 className="text-3xl font-bold text-[#111314] mb-2">Especificaciones</h3>
            <p className="text-gray-500 mb-10 font-light">Detalles técnicos y acabados de tu cocina premium.</p>

            <div className="border-t border-gray-300 rounded-xl overflow-hidden">
              {specsData.map((section) => (
                <div key={section.id} className="border-b border-gray-300">
                  <button
                    onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                    className="w-full py-6 flex justify-between items-center text-left group hover:text-[#B5945C] transition-colors"
                  >
                    <span className="text-lg font-medium text-[#111314] group-hover:text-[#B5945C]">{section.label}</span>
                    <span className={`text-[#111314] group-hover:text-[#B5945C] transition-transform duration-300 ${openSection === section.id ? 'rotate-45' : ''}`}>
                      <Plus className="w-5 h-5" />
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${openSection === section.id ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="pt-2 pb-2 pl-2 border-l-2 border-[#B5945C]/20 ml-1">
                      {section.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="group">
                Descargar Catálogo
              </Button>
              <Button variant="ghost" className="group justify-start sm:justify-center">
                Ver planos <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Specs;
