import React, { useState, useMemo, useRef } from 'react';
import { Check, ShoppingCart, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

// Imagen fija
import cocinaExample from '../../assets/cocina-premium6.jpg';

// ===================
// FORMAT PRICE (EU manual)
// ===================
const formatPrice = (value) => {
  const stringValue = value.toString();
  return stringValue.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
};

// ===================
// DATA
// ===================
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

// ===================
// OPTION CARD
// ===================
const OptionCard = ({ label, detail, price, isSelected, onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    className={`relative p-4 rounded-xl bg-white border w-full text-left transition-all ${
      isSelected ? 'border-[#B5945C] shadow-lg shadow-[#B5945C]/20' : 'border-gray-300'
    }`}
  >
    {isSelected && (
      <div className="absolute top-3 right-3 w-5 h-5 bg-[#B5945C] rounded-full flex items-center justify-center">
        <Check className="w-3 h-3 text-white" />
      </div>
    )}

    <h3 className="text-sm font-medium text-[#111314]">{label}</h3>
    {detail && <p className="text-xs text-gray-500 mt-1">{detail}</p>}
    <p className={`text-sm font-bold mt-2 ${price > 0 ? 'text-[#B5945C]' : 'text-gray-400'}`}>
      {price > 0 ? `+ ${formatPrice(price)}` : 'INCLUIDO'}
    </p>
  </motion.button>
);

// ===================
// STEP SECTION
// ===================
const StepSection = ({ step, title, currentStep, setCurrentStep, selectedOption, completedSteps, children }) => {
  const isActive = currentStep === step;
  const isCompleted = completedSteps.includes(step);
  const ref = useRef(null);

  const handleClick = () => {
    setCurrentStep(isActive ? null : step);
    if (ref.current && !isActive) {
      window.scrollTo({
        top: ref.current.getBoundingClientRect().top + window.scrollY - 100,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div ref={ref} className="border-b border-gray-300">
      <button onClick={handleClick} className="flex justify-between items-center w-full py-4">
        <div className="flex items-center gap-3">
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              isCompleted
                ? 'bg-[#B5945C] text-white'
                : isActive
                ? 'bg-[#111314] text-white'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {isCompleted ? <Check className="w-3 h-3" /> : step}
          </span>
          <div className="text-left">
            <h2 className={`text-sm uppercase tracking-widest ${isActive ? 'text-[#111314]' : 'text-gray-400'}`}>
              {title}
            </h2>
            {isCompleted && (
              <p className="text-xs mt-1 text-[#B5945C]">{selectedOption.label}</p>
            )}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="overflow-hidden pb-6"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ===================
// PREVIEW
// ===================
const KitchenPreview = () => (
  <div className="relative min-h-[320px] sm:min-h-[400px] md:min-h-[520px] rounded-3xl overflow-hidden bg-gray-200">
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${cocinaExample})` }}
    />
  </div>
);

// ===================
// MAIN COMPONENT
// ===================
export default function Configurator() {
  const [front, setFront] = useState(FRONTS[0]);
  const [countertop, setCountertop] = useState(COUNTERTOPS[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [lighting, setLighting] = useState(LIGHTING[0]);
  const [currentStep, setCurrentStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);

  const basePrice = 6500;

  const totalPrice = useMemo(
    () => basePrice + front.price + countertop.price + color.price + lighting.price,
    [front, countertop, color, lighting]
  );

  const handleSelect = (setter, value, step) => {
    setter(value);
    setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
    setCurrentStep(step === 4 ? null : step + 1);
  };

  return (
    <section id="configurator" className="py-20 sm:py-28 lg:py-32 bg-[#F4F4F4]">
      <div className="container mx-auto px-6 sm:px-8 flex flex-col lg:flex-row gap-12 lg:gap-16">
        <div className="w-full lg:w-1/2 lg:sticky lg:top-32 mb-8 lg:mb-0">
          <FadeIn direction="right">
            <KitchenPreview />
          </FadeIn>
        </div>

        <div className="w-full lg:w-1/2">
          <FadeIn>
            <h3 className="text-3xl font-bold mb-2">Configura tu Cocina</h3>
            <p className="text-gray-500 mb-8 sm:mb-10">Selecciona materiales, colores e iluminación.</p>

            <div className="border-t border-gray-300">
              <StepSection step={1} title="Frentes" {...{ currentStep, setCurrentStep }} selectedOption={front} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                  {FRONTS.map(f => (
                    <OptionCard key={f.id} {...f} isSelected={front.id === f.id} onClick={() => handleSelect(setFront, f, 1)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={2} title="Encimera" {...{ currentStep, setCurrentStep }} selectedOption={countertop} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                  {COUNTERTOPS.map(c => (
                    <OptionCard key={c.id} {...c} isSelected={countertop.id === c.id} onClick={() => handleSelect(setCountertop, c, 2)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={3} title="Color" {...{ currentStep, setCurrentStep }} selectedOption={color} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                  {COLORS.map(c => (
                    <OptionCard key={c.id} {...c} isSelected={color.id === c.id} onClick={() => handleSelect(setColor, c, 3)} />
                  ))}
                </div>
              </StepSection>

              <StepSection step={4} title="Iluminación" {...{ currentStep, setCurrentStep }} selectedOption={lighting} completedSteps={completedSteps}>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                  {LIGHTING.map(l => (
                    <OptionCard key={l.id} {...l} isSelected={lighting.id === l.id} onClick={() => handleSelect(setLighting, l, 4)} />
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
                    className="text-4xl font-bold text-[#B5945C]"
                  >
                    {formatPrice(totalPrice)}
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
