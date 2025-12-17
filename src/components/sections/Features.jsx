import React from 'react';
import { Layers, Award, Zap, ChevronRight, MoveVertical } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const Features = () => {
  const features = [
    {
      title: "Diseño Modular",
      desc: "Frentes y encimeras intercambiables que se adaptan a tu estilo y espacio.",
      icon: <Layers className="w-6 h-6 text-[#C9A66B]" />
    },
    {
      title: "Materiales Premium",
      desc: "Nogal, laca mate y vidrio satinado combinados con encimeras de cuarzo, mármol o granito.",
      icon: <Award className="w-6 h-6 text-[#C9A66B]" />
    },
    {
      title: "Iluminación Integrada",
      desc: "LED ambiental de bajo consumo que resalta texturas y detalles de manera uniforme.",
      icon: <Zap className="w-6 h-6 text-[#C9A66B]" />
    },
    {
      title: "Configuración Personalizada",
      desc: "Selecciona cada componente de tu cocina en nuestro configurador interactivo.",
      icon: <MoveVertical className="w-6 h-6 text-[#C9A66B]" />
    }
  ];

  return (
    <section id="features" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {features.map((feature, idx) => (
            <FadeIn key={idx} delay={idx * 200}>
              <div className="group cursor-pointer rounded-xl p-6 hover:shadow-2xl transition-all duration-500 bg-[#F4F4F4] hover:bg-white h-full flex flex-col justify-between">
                <div>
                  <div className="mb-6 p-4 w-fit rounded-lg bg-[#EDEDED] group-hover:bg-[#111314] transition-colors duration-500">
                    {React.cloneElement(feature.icon, {
                      className: "w-6 h-6 text-[#111314] group-hover:text-[#B5945C] transition-colors duration-500"
                    })}
                  </div>
                  <h3 className="text-xl font-semibold text-[#111314] mb-3 transition-colors duration-300 group-hover:text-[#B5945C]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed font-light">{feature.desc}</p>
                </div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B5945C] flex items-center gap-1">
                    Explorar <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
