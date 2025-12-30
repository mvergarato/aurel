import React from 'react';
import { motion, useViewportScroll, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

// Imagen hero
import heroImage1 from '../../assets/cocina-premium1.jpg';

const images = [heroImage1];

const Hero = ({ id }) => {
  const { scrollY } = useViewportScroll();

  // Parallax vertical
  const y = useTransform(scrollY, [0, 500], [0, 50]);

  // Zoom progresivo al hacer scroll
  const scaleScroll = useTransform(scrollY, [0, 500], [1, 1.1]);

  // Opacidad progresiva al hacer scroll
  const opacityScroll = useTransform(scrollY, [0, 500], [1, 0.5]);

  return (
    <section
      id={id}
      className="relative h-screen w-full flex items-center overflow-hidden bg-[#F4F4F4]"
    >
      {/* Fondo Hero con Cinematic Reveal */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 2,
          ease: [0.25, 0.1, 0.25, 1], // easeOut premium
        }}
        style={{
          backgroundImage: `url(${images[0]})`,
          y,
          scale: scaleScroll,
          opacity: opacityScroll,
        }}
      >
        {/* Overlay cinematográfico */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
        >
          {/* Overlay general */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-transparent" />

          {/* Luz lateral izquierda */}
          <div className="absolute inset-0 left-0 w-1/2 bg-gradient-to-r from-white/90 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </motion.div>

      {/* Contenido Hero */}
      <div className="container mx-auto px-6 relative z-10 pt-24 lg:pt-32">
        <div className="max-w-3xl">
          <FadeIn delay={800}>
            <p className="text-[#B5945C] font-semibold tracking-[0.2em] text-xl uppercase mb-4">
              PREMIUM KITCHENS
            </p>
          </FadeIn>

          <FadeIn delay={1000}>
            <h1 className="text-5xl md:text-7xl font-bold text-[#111314] leading-tight mb-6 tracking-tight">
              Diseña tu cocina <br />
              <span className="font-light italic font-serif text-[#B5945C]">
                a medida
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={1200}>
            <p className="text-lg text-black mb-10 max-w-lg font-light leading-relaxed">
              Selecciona materiales, encimeras, iluminación y más en nuestro configurador interactivo.
              Visualiza tu cocina premium antes de construirla.
            </p>
          </FadeIn>

          <FadeIn delay={1400}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                onClick={() =>
                  document
                    .getElementById('configurator')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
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
