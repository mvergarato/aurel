import React from 'react';
import FadeIn from '../ui/FadeIn';
import heroImage4 from '../../assets/cocina-premium4.jpg';
import heroImage5 from '../../assets/cocina-premium5.jpg';

const BigImageSection = () => {
  return (
    <section
      id="craft"
      className="w-full bg-[#111314] text-white py-32 overflow-hidden"
    >
      {/* TEXTO SUPERIOR */}
      <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-light max-w-lg leading-tight">
            Precisión Absoluta. <br />
            <span className="text-[#C9A66B] font-serif italic font-light">
              Silencio y Materia.
            </span>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-gray-400 max-w-sm font-light text-sm leading-relaxed text-right md:text-left">
            Cada cocina está diseñada como una pieza arquitectónica. 
            Sistemas de apertura amortiguados, tolerancias milimétricas 
            y materiales seleccionados para durar generaciones.
          </p>
        </FadeIn>
      </div>

      {/* GRID DE IMÁGENES */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 h-[80vh] md:h-[600px]">
        {/* IMAGEN PRINCIPAL */}
        <div className="md:col-span-8 h-full relative group overflow-hidden rounded-xl">
          <img
            src={heroImage5} // nueva imagen principal
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-70 contrast- saturate-75"
            alt="Cocina premium contemporánea"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <p className="text-white text-sm font-light tracking-widest uppercase">
              Cocina Arquitectónica
            </p>
          </div>
        </div>

        {/* COLUMNA DERECHA */}
        <div className="md:col-span-4 flex flex-col gap-4 h-full">
          {/* DETALLE MATERIAL */}
          <div className="h-1/2 relative group overflow-hidden rounded-xl">
            <img
              src={heroImage4} // imagen secundaria
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-95 contrast-105 saturate-85"
              alt="Detalle de encimera y frentes"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-700" />
            <div className="absolute bottom-6 left-6">
              <p className="text-xs tracking-widest uppercase text-gray-200">
                Materiales Naturales
              </p>
            </div>
          </div>

          {/* BLOQUE TEXTO PREMIUM */}
          <div className="h-1/2 relative overflow-hidden bg-[#1a1c1d] rounded-xl flex items-center justify-center p-8">
            <FadeIn>
              <div className="text-center">
                <h4 className="text-[#C9A66B] text-5xl font-serif italic mb-2">
                  5 años
                </h4>
                <p className="text-gray-400 text-xs tracking-widest uppercase">
                  Garantía en Herrajes y Sistemas
                </p>
                <p className="text-gray-500 text-xs mt-4 max-w-xs mx-auto leading-relaxed">
                  Componentes certificados para más de 80.000 ciclos de uso.
                  Diseñados para un funcionamiento suave y silencioso.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BigImageSection;
