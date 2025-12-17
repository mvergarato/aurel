import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Check, ShoppingCart, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

// Importa la imagen fija de ejemplo
import cocinaExample from '../../assets/cocina-premium6.jpg';

const ACCENT_COLOR = 'text-[#B5945C]';
const DARK_TEXT = 'text-[#111314]';
const BORDER_COLOR = 'border-gray-300';

const FRONTS = [
  { id: 'nogal', label: 'Nogal Natural', price: 1200, detail: 'Chapa de madera con veta visible.' },
  { id: 'laca', label: 'Laca Mate', price: 900, detail: 'Acabado extra mate antihuellas.' },
  { id: 'vidrio', label: 'Vidrio Satinado', price: 1500, detail: 'Elegancia y ligereza visual.' },
];

const COUNTERTOPS = [
  { id: 'cuarzo', label: 'Cuarzo Técnico', price: 800 },
  { id: 'marmol', label: 'Mármol Carrara', price: 1600 },
  { id: 'granito', label: 'Granito Negro', price: 1100 },
];

const COLORS = [
  { id: 'blanco', label: 'Blanco Puro', price: 0 },
  { id: 'gris', label: 'Gris Perla', price: 200 },
  { id: 'arena', label: 'Arena Beige', price: 200 },
];

const LIGHTING = [
  { id: 'none', label: 'Sin iluminación', price: 0 },
  { id: 'led', label: 'LED Integrado', price: 450 },
];

const OptionCard = ({ label, detail, price, isSelected, onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    className={`relative p-4 rounded-xl text-left bg-white border ${
      isSelected ? 'border-[#B5945C] shadow-lg shadow-yellow-200/30' : BORDER_COLOR
    } w-full transition-all duration-300 hover:border-[#B5945C] hover:shadow-lg hover:shadow-yellow-200/20`}
  >
    {isSelected && (
      <div className="absolute top-3 right-3 w-5 h-5 bg-[#B5945C] rounded-full flex items-center justify-center">
        <Check className="w-3 h-3 text-white" />
      </div>
    )}
    <h3 className={`text-sm font-medium ${DARK_TEXT}`}>{label}</h3>
    {detail && <p className="text-xs text-gray-500 mt-1">{detail}</p>}
    <p className={`text-sm font-bold mt-2 ${price > 0 ? ACCENT_COLOR : 'text-gray-400'}`}>
      {price > 0 ? `+ €${price}` : 'INCLUIDO'}
    </p>
  </motion.button>
);

const StepSection = ({ step, title, currentStep, setCurrentStep, selectedOption, completedSteps, children }) => {
  const isActive = currentStep === step;
  const isCompleted = completedSteps.includes(step);
  const ref = useRef(null);

  useEffect(() => {
    if (isActive && ref.current) {
      const yOffset = -100;
      const y = ref.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [isActive]);

  return (
    <div className="border-b border-gray-300" ref={ref}>
      <button
        onClick={() => setCurrentStep(isActive ? null : step)}
        className="flex justify-between items-center w-full py-4"
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              isCompleted
                ? 'bg-[#B5945C] text-white'
                : isActive
                ? 'bg-[#111314] text-white'
                : 'bg-gray-200 text-gray-500'
            } transition-colors duration-300`}
          >
            {isCompleted ? <Check className="w-3 h-3" /> : step}
          </span>
          <div className="text-left">
            <h2 className={`text-sm uppercase tracking-widest ${isActive ? DARK_TEXT : 'text-gray-400'}`}>
              {title}
            </h2>
            {isCompleted && (
              <p className="text-xs mt-1 text-[#B5945C]">{selectedOption.label}</p>
            )}
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="overflow-hidden pb-6"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Preview con imagen fija
const KitchenPreview = () => {
  return (
    <div className="relative min-h-[520px] rounded-3xl overflow-hidden bg-gray-200">
      <AnimatePresence mode="wait">
        <motion.div
          key="preview-fixed"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center rounded-3xl"
          style={{ backgroundImage: `url(${cocinaExample})` }}
        />
      </AnimatePresence>

      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur rounded-lg p-3 shadow-md">
        <p className="text-xs uppercase tracking-widest text-gray-500">Configuración de ejemplo</p>
      </div>
    </div>
  );
};

export default function Configurator() {
  const [front, setFront] = useState(FRONTS[0]);
  const [countertop, setCountertop] = useState(COUNTERTOPS[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [lighting, setLighting] = useState(LIGHTING[0]);
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([1]);

  const basePrice = 6500;
  const totalPrice = useMemo(
    () => basePrice + front.price + countertop.price + color.price + lighting.price,
    [front, countertop, color, lighting]
  );

  const handleSelect = (setter, value, step) => {
    setter(value);
    setCompletedSteps(prev => {
      const newSteps = [...prev];
      if (!newSteps.includes(step)) newSteps.push(step);
      return newSteps;
    });
    if (step === 4) {
      setCurrentStep(null);
    } else {
      setCurrentStep(step + 1);
    }
  };

  return (
    <section id="configurator" className="py-32 bg-[#F4F4F4]">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-16 items-start">
        <div className="w-full lg:w-1/2 sticky top-32">
          <FadeIn direction="right">
            <KitchenPreview />
          </FadeIn>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <FadeIn>
            <h3 className="text-3xl font-bold text-[#111314] mb-2">Configura tu Cocina</h3>
            <p className="text-gray-500 mb-10 font-light">Selecciona materiales, colores e iluminación.</p>

            <div className="border-t border-gray-300 rounded-xl overflow-hidden">
              <StepSection step={1} title="Frentes" {...{ currentStep, setCurrentStep }} selectedOption={front} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 gap-4">
                  {FRONTS.map(f => (
                    <OptionCard key={f.id} {...f} isSelected={front.id === f.id} onClick={() => handleSelect(setFront, f, 1)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={2} title="Encimera" {...{ currentStep, setCurrentStep }} selectedOption={countertop} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 gap-4">
                  {COUNTERTOPS.map(c => (
                    <OptionCard key={c.id} {...c} isSelected={countertop.id === c.id} onClick={() => handleSelect(setCountertop, c, 2)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={3} title="Color" {...{ currentStep, setCurrentStep }} selectedOption={color} completedSteps={completedSteps}>
                <div className="grid grid-cols-3 gap-4">
                  {COLORS.map(c => (
                    <OptionCard key={c.id} label={c.label} price={c.price} isSelected={color.id === c.id} onClick={() => handleSelect(setColor, c, 3)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={4} title="Iluminación" {...{ currentStep, setCurrentStep }} selectedOption={lighting} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 gap-4">
                  {LIGHTING.map(l => (
                    <OptionCard key={l.id} label={l.label} price={l.price} isSelected={lighting.id === l.id} onClick={() => handleSelect(setLighting, l, 4)} />
                  ))}
                </div>
              </StepSection>
            </div>

            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-end">
                <span className="text-gray-500 uppercase text-sm">Precio estimado</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={totalPrice}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="text-4xl font-bold text-[#B5945C]"
                  >
                    €{totalPrice}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                <Info className="w-3 h-3" /> IVA incluido
              </p>

              <Button className="w-full mt-6">
                <ShoppingCart className="w-4 h-4" /> Solicitar presupuesto
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
