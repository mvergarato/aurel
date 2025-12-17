import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const CTA = () => {
  // Variants para animación
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="py-32 bg-white text-center">
      <div className="container mx-auto px-6 max-w-3xl">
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
