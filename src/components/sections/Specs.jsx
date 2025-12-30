import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

// IMÁGENES
import imgMaterials from '../../assets/materiales-acabados.jpg';
import imgLighting from '../../assets/iluminacion-extras.jpg';
import imgDimensions from '../../assets/dimensiones-ergonomia.jpg';
import imgWarranty from '../../assets/garantia-certificaciones.jpg';

const Specs = () => {
  const [openSection, setOpenSection] = useState('materials');

  // Scroll parallax suave
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 20]);

  const sectionImages = {
    materials: imgMaterials,
    lighting: imgLighting,
    dimensions: imgDimensions,
    warranty: imgWarranty
  };

  const specsData = [
    {
      id: 'materials',
      label: 'Materiales & Acabados',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between"><span className="text-gray-500">Frentes</span><span>Nogal, Laca Mate o Vidrio Satinado</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Encimeras</span><span>Cuarzo, Mármol Carrara o Granito Negro</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Colores</span><span>Blanco, Gris Perla, Arena Beige</span></li>
        </ul>
      )
    },
    {
      id: 'lighting',
      label: 'Iluminación & Extras',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between"><span className="text-gray-500">Iluminación</span><span>LED Integrado o Sin Iluminación</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Extras</span><span>Sistemas de almacenamiento oculto</span></li>
        </ul>
      )
    },
    {
      id: 'dimensions',
      label: 'Dimensiones & Ergonomía',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between"><span className="text-gray-500">Altura</span><span>90 cm base / 100 cm encimera</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Profundidad</span><span>60 cm</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Modular</span><span>Sí</span></li>
        </ul>
      )
    },
    {
      id: 'warranty',
      label: 'Garantía & Certificaciones',
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between"><span className="text-gray-500">Frentes</span><span>5 años</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Estructura</span><span>10 años</span></li>
          <li className="flex justify-between"><span className="text-gray-500">Certificaciones</span><span>ISO / CE</span></li>
        </ul>
      )
    }
  ];

  // Variants imagen (crossfade)
  const imageVariants = {
    initial: { opacity: 0, scale: 1.04, filter: 'blur(6px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 1.02, filter: 'blur(6px)' }
  };

  const isAnyOpen = Boolean(openSection);

  return (
    <section id="specs" className="py-24 md:py-36 bg-[#F4F4F4]">
      <div className="container mx-auto px-6 sm:px-8 md:px-6 flex flex-col md:flex-row-reverse gap-12 md:gap-20 items-start">

        {/* IMAGEN / LOGO */}
        <div className="w-full md:w-1/2 md:sticky md:top-28 mb-8 md:mb-0">
          <FadeIn direction="right">
            <motion.div
              className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl group bg-[#ECECEC] h-[350px] sm:h-[400px] md:h-[500px] flex items-center justify-center"
              whileHover={{ scale: 1.035 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              {/* IMÁGENES */}
              <AnimatePresence>
                {isAnyOpen && (
                  <motion.img
                    key={openSection}
                    src={sectionImages[openSection]}
                    alt={openSection}
                    variants={imageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    style={{ y }}
                    className="absolute inset-0 w-full h-full object-cover rounded-[2rem] md:rounded-[2.5rem]"
                  />
                )}
              </AnimatePresence>

              {/* LOGO */}
              <AnimatePresence>
                {!isAnyOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, letterSpacing: '0.4em' }}
                    animate={{ opacity: 1, scale: 1, letterSpacing: '0.6em' }}
                    exit={{ opacity: 0, scale: 0.96, letterSpacing: '0.4em' }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="relative z-10 text-center"
                  >
                    <span className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold uppercase text-[#111314]">
                      AUREL
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/5 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border border-white/20 pointer-events-none rounded-[2rem] md:rounded-[2.5rem]" />
            </motion.div>
          </FadeIn>
        </div>

        {/* TEXTO */}
        <div className="w-full md:w-1/2">
          <FadeIn>
            <h3 className="text-3xl sm:text-4xl font-bold mb-3">Especificaciones</h3>
            <p className="text-gray-500 mb-8 md:mb-12 text-base sm:text-lg">Detalles técnicos y acabados premium.</p>

            <div className="border-t border-gray-300">
              {specsData.map(section => {
                const isOpen = openSection === section.id;
                return (
                  <div key={section.id} className="border-b border-gray-300">
                    <button
                      onClick={() => setOpenSection(isOpen ? null : section.id)}
                      className="w-full py-5 sm:py-7 flex justify-between items-center group"
                    >
                      <span className={`text-lg sm:text-xl font-medium transition-colors ${isOpen ? 'text-[#B5945C]' : 'text-[#111314] group-hover:text-[#B5945C]'}`}>
                        {section.label}
                      </span>
                      <span className={`transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#B5945C]' : 'group-hover:text-[#B5945C]'}`}>
                        <Plus className="w-5 h-5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                          className="overflow-hidden mb-6 sm:mb-8"
                        >
                          <div className="pl-5 border-l-2 border-[#B5945C]/40">
                            {section.content}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="w-full sm:w-auto">Descargar Catálogo</Button>
              <Button variant="ghost" className="w-full sm:w-auto">Ver planos <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Specs;
