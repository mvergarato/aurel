import React from 'react';
import { motion, useViewportScroll, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

// Importa tus imágenes
import heroImage1 from '../../assets/cocina-premium1.jpg';

const images = [heroImage1];

const Hero = () => {
  const { scrollY } = useViewportScroll();

  // Parallax vertical: mueve ligeramente la imagen
  const y = useTransform(scrollY, [0, 500], [0, 50]);

  // Zoom progresivo al hacer scroll
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  // Opacidad progresiva: desaparece al bajar
  const opacity = useTransform(scrollY, [0, 500], [1, 0.5]);

  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden bg-[#F4F4F4]">
      {/* Fondo Parallax con efecto de scroll */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${images[0]})`,
          y,
          scale,
          opacity,
        }}
      >
        {/* Overlay general */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
        {/* Overlay mitad izquierda más brillante */}
        <div className="absolute inset-0 left-0 w-1/2 bg-gradient-to-r from-white/50 via-transparent to-transparent pointer-events-none" />
      </motion.div>

      {/* Contenido Hero */}
      <div className="container mx-auto px-6 relative z-10 pt-24 lg:pt-32">
        <div className="max-w-3xl">
          <FadeIn delay={100}>
            <p className="text-[#B5945C] font-semibold tracking-[0.2em] text-xL uppercase mb-4">
              PREMIUM KITCHENS
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <h1 className="text-5xl md:text-7xl font-bold text-[#111314] leading-tight mb-6 tracking-tight">
              Diseña tu cocina <br />
              <span className="font-light italic font-serif text-[#B5945C]">a medida</span>
            </h1>
          </FadeIn>

          <FadeIn delay={500}>
            <p className="text-lg text-black mb-10 max-w-lg font-light leading-relaxed">
              Selecciona materiales, encimeras, iluminación y más en nuestro configurador interactivo. Visualiza tu cocina premium antes de construirla.
            </p>
          </FadeIn>

          <FadeIn delay={700}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                onClick={() => document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' })}
                className="shadow-xl shadow-[#B5945C]/20"
              >
                Configurador Premium
              </Button>
              <Button variant="outline" className="border-black text-black">
                Solicitar Presupuesto
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;
