import React from 'react';
import { motion, useViewportScroll, useTransform } from 'framer-motion';
import Button from '../ui/Button';

const CTA = () => {
  const { scrollY } = useViewportScroll();

  // Parallax vertical sutil al hacer scroll
  const y = useTransform(scrollY, [0, 300], [0, 20]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.9]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.02]);

  // Variants para animación de entrada secuencial
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <section className="py-32 bg-white text-center relative overflow-hidden">
      {/* Fondo sutil parallax premium */}
      <motion.div
        style={{ y, opacity, scale }}
        className="absolute inset-0 bg-gradient-to-t from-white/95 to-white pointer-events-none"
      />

      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Título */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-light text-[#111314] mb-6 leading-tight"
          >
            Diseñada para Vivirse. <br />
            <span className="font-serif italic text-[#C9A66B]">
              Construida para Durar.
            </span>
          </motion.h2>

          {/* Texto */}
          <motion.p
            variants={itemVariants}
            className="text-gray-500 text-lg mb-10 font-light leading-relaxed"
          >
            Cada cocina se concibe como un espacio único, adaptado a tu forma de vivir.
            Configura materiales, acabados y detalles con el acompañamiento de nuestros
            especialistas en diseño.
          </motion.p>

          {/* Botones */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button
              variant="primary"
              className="justify-center shadow-xl shadow-[#C9A66B]/20"
            >
              Solicitar Proyecto
            </Button>

            <Button
              variant="outline"
              className="justify-center"
            >
              Hablar con un Especialista
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
