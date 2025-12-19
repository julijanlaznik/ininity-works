
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValue, useSpring, useMotionValueEvent } from 'framer-motion';
import { SERVICES } from './constants';
import { Service } from './types';

// --- ATOMS ---

const Cursor: React.FC = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 1000, damping: 60 });
  const ringY = useSpring(mouseY, { stiffness: 1000, damping: 60 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };
    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('button, a, input, .hover-trigger'));
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleHover);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      <motion.div 
        style={{ left: ringX, top: ringY, x: '-50%', y: '-50%' }}
        animate={{ scale: isHovering ? 2 : 1, opacity: isHovering ? 0.3 : 0.4 }}
        className="fixed w-10 h-10 border border-acid"
      />
      <motion.div 
        style={{ left: mouseX, top: mouseY, x: '-50%', y: '-50%' }} 
        className="fixed w-1 h-1 bg-acid shadow-[0_0_10px_#CCFF00]" 
      />
    </div>
  );
};

const BeforeAfterSlider: React.FC<{ before: string; after: string }> = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden cursor-ew-resize select-none border border-white/10"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={before} className="absolute inset-0 w-full h-full object-cover grayscale opacity-40" alt="Before" />
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={after} className="absolute inset-0 w-full h-full object-cover" alt="After" />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-[1px] bg-acid shadow-[0_0_15px_#CCFF00] z-20"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-black border border-acid flex items-center justify-center">
          <span className="text-acid text-[10px] md:text-xs">↔</span>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 text-[8px] md:text-[10px] font-mono text-white z-10 border border-white/10">STAV PŘED</div>
      <div className="absolute bottom-4 right-4 bg-acid px-3 py-1 text-[8px] md:text-[10px] font-mono text-black font-black z-10">VÝSLEDEK INFINITY</div>
    </div>
  );
};

const Hamburger: React.FC<{ isOpen: boolean; onClick: () => void }> = ({ isOpen, onClick }) => (
  <button 
    onClick={onClick} 
    className="relative flex flex-col gap-1.5 p-2 hover-trigger group"
    aria-label="Menu"
  >
    <motion.div 
      animate={isOpen ? { rotate: 45, y: 7, backgroundColor: '#CCFF00' } : { rotate: 0, y: 0, backgroundColor: '#fff' }}
      className="h-[1px] w-6 transition-all" 
    />
    <motion.div 
      animate={isOpen ? { rotate: -45, y: 0, backgroundColor: '#CCFF00' } : { rotate: 0, y: 0, backgroundColor: '#fff' }}
      className="h-[1px] w-4 ml-auto transition-all" 
    />
  </button>
);

const Logo: React.FC<{ onClick: () => void; compact?: boolean }> = ({ onClick, compact }) => (
  <button onClick={onClick} className="flex flex-col items-start hover-trigger text-left group">
    <span className={`font-black tracking-tighter uppercase leading-none text-white group-hover:text-acid transition-colors ${compact ? 'text-xs' : 'text-2xl'}`}>Infinity</span>
    {!compact && (
      <span className="text-white/40 font-mono text-[7px] tracking-[0.6em] font-bold uppercase -mt-0.5 group-hover:text-acid/40">Wxrks</span>
    )}
  </button>
);

// --- REUSABLE COMPONENTS ---

const ContactForm: React.FC<{ initialMessage?: string }> = ({ initialMessage }) => (
  <div className="relative p-6 md:p-12 border border-white/10 bg-stone-900/10 backdrop-blur-sm shadow-xl">
    <form className="space-y-10 md:space-y-12" onSubmit={e => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="relative group/input">
          <label className="text-stone-700 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.5em] font-black group-focus-within/input:text-acid transition-colors block mb-1">JMÉNO_</label>
          <input 
            type="text" 
            className="w-full bg-transparent border-b border-white/10 py-3 text-white font-bold text-lg md:text-xl uppercase placeholder:text-stone-900 outline-none focus:border-acid transition-all" 
            placeholder="Vložte jméno_" 
          />
        </div>
        <div className="relative group/input">
          <label className="text-stone-700 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.5em] font-black group-focus-within/input:text-acid transition-colors block mb-1">KONTAKT_</label>
          <input 
            type="text" 
            className="w-full bg-transparent border-b border-white/10 py-3 text-white font-bold text-lg md:text-xl uppercase placeholder:text-stone-900 outline-none focus:border-acid transition-all" 
            placeholder="Email nebo telefon_" 
          />
        </div>
      </div>

      <div className="relative group/input">
        <label className="text-stone-700 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.5em] font-black group-focus-within/input:text-acid transition-colors block mb-1">SPECIFIKACE PROJEKTU_</label>
        <input 
          type="text" 
          defaultValue={initialMessage}
          className="w-full bg-transparent border-b border-white/10 py-3 text-white font-bold text-lg md:text-xl uppercase placeholder:text-stone-900 outline-none focus:border-acid transition-all" 
          placeholder="Model vozu a požadovaná služba_" 
        />
      </div>

      <div className="pt-6">
        <button className="group relative w-full py-6 md:py-8 bg-acid text-black font-black text-[10px] md:text-[11px] uppercase tracking-[0.5em] overflow-hidden transition-all duration-700 hover:bg-white hover:scale-[1.01] shadow-[0_15px_40px_rgba(204,255,0,0.15)]">
          <span className="relative z-10 flex items-center justify-center gap-4">
            Odeslat Poptávku
            <span className="text-base group-hover:translate-x-2 transition-transform duration-500">→</span>
          </span>
        </button>
      </div>

      <p className="text-stone-600 text-[8px] font-mono text-center uppercase tracking-widest opacity-40">
        Garantujeme odpověď do 24 hodin od přijetí poptávky.
      </p>
    </form>
  </div>
);

// --- VIEWS ---

const ServiceDetailView: React.FC<{ service: Service, onBack: () => void }> = ({ service, onBack }) => {
  const contactFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const scrollToContact = () => {
    contactFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const beforeImg = "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200";
  const afterImg = service.imageUrl;

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-black text-white min-h-screen pb-32"
    >
      <div className="p-4 md:p-8 h-[50vh] md:h-[70vh]">
        <div className="relative w-full h-full border border-white/10 overflow-hidden flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <img src={service.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-[4s]" alt={service.title} />
          <div className="relative z-20 text-center space-y-4 md:space-y-6 px-6">
            <button onClick={onBack} className="text-[10px] font-mono tracking-[0.4em] uppercase text-acid hover:text-white transition-colors">[ Zpět do Ateliéru ]</button>
            <h1 className="text-3xl md:text-7xl font-black tracking-tighter uppercase leading-none text-white drop-shadow-2xl">
              {service.title.split(' ')[0]} <span className="text-acid">{service.title.split(' ').slice(1).join(' ')}</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 space-y-20 md:space-y-32 mt-12 md:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">
          <div className="space-y-6 md:space-y-8">
            <span className="text-acid font-mono text-[9px] uppercase tracking-[0.5em] block">Služba_</span>
            <p className="text-xl md:text-2xl font-light leading-snug text-stone-200">
              {service.fullDescription}
            </p>
          </div>
          <div className="bg-stone-900/30 border border-white/5 p-6 md:p-10 space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-black uppercase tracking-tight text-white">Hlavní výhody</h3>
            <ul className="space-y-2 md:space-y-3">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 group">
                  <span className="text-acid mt-1 group-hover:scale-125 transition-transform">✓</span>
                  <span className="text-stone-400 text-sm md:text-base font-medium group-hover:text-white transition-colors">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-10 md:space-y-16">
          <div className="flex justify-between items-end border-b border-white/5 pb-4 md:pb-6">
            <span className="text-acid font-mono text-[9px] uppercase tracking-[0.5em]">Pracovní proces</span>
            <span className="hidden md:inline text-stone-600 font-mono text-[9px]">KVALITA_BEZ_KOMPROMISU</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {service.process.map((step, i) => (
              <div key={i} className="space-y-2 md:space-y-3 group">
                <span className="text-acid font-mono text-[10px] font-black">0{i+1}</span>
                <h4 className="text-sm md:text-base font-bold uppercase tracking-tight text-white group-hover:translate-x-1 transition-transform">{step.title}</h4>
                <p className="text-stone-500 text-xs md:text-sm font-light leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8 md:space-y-12">
          <span className="text-acid font-mono text-[9px] uppercase tracking-[0.5em] block">Srovnání výsledku</span>
          <div className="h-[40vh] md:h-[60vh]">
            <BeforeAfterSlider before={beforeImg} after={afterImg} />
          </div>
        </div>

        {/* Pricing Notice & Call to Action Form */}
        <div ref={contactFormRef} className="pt-20 md:pt-32 border-t border-white/5 space-y-12 md:space-y-20">
          <div className="max-w-3xl mx-auto text-center space-y-6 md:space-y-10">
            <span className="text-acid font-mono text-[9px] uppercase tracking-[0.5em] block italic">Individuální kalkulace_</span>
            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter text-white">Cena na <span className="text-acid italic">dotaz_</span></h2>
            <div className="space-y-4 md:space-y-6">
              <p className="text-stone-400 text-sm md:text-lg leading-relaxed font-light">
                V Infinity WXRKS neexistuje tabulkový ceník. Každý vůz vyžaduje jiný rozsah přípravy, liší se v ploše aplikace a stavu laku. Finální cenovou nabídku tvoříme na míru po zvážení všech faktorů.
              </p>
              <div className="inline-flex flex-wrap justify-center gap-4 md:gap-8 opacity-40">
                <span className="text-[10px] font-mono tracking-widest uppercase">STAV VOZU</span>
                <span className="text-[10px] font-mono tracking-widest uppercase">PLOCHA APLIKACE</span>
                <span className="text-[10px] font-mono tracking-widest uppercase">VOLBA MATERIÁLU</span>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
             <div className="text-center mb-8">
               <span className="text-stone-600 font-mono text-[9px] uppercase tracking-widest block mb-2">NEZÁVAZNÁ POPTÁVKA PRO</span>
               <span className="text-white font-black text-xl uppercase tracking-tighter">{service.title}</span>
             </div>
             <ContactForm initialMessage={`Mám zájem o ${service.title} pro vůz: `} />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const MainHomeView: React.FC<{ isIntroDone: boolean, onServiceSelect: (s: Service) => void }> = ({ isIntroDone, onServiceSelect }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section id="home" className="relative h-screen bg-black overflow-hidden flex items-center justify-center">
        <motion.div 
          className="w-full h-full flex items-center justify-center"
          animate={isIntroDone ? { padding: '1.5rem' } : { padding: '0rem' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        >
          <motion.div 
            className="relative w-full h-full overflow-hidden flex items-center justify-center border border-white/10"
            initial={{ borderColor: 'rgba(255,255,255,0)' }}
            animate={isIntroDone ? { borderColor: 'rgba(255,255,255,0.15)' } : { borderColor: 'rgba(255,255,255,0)' }}
            transition={{ delay: 0.8 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-acid/15 via-transparent to-transparent z-10 pointer-events-none" />
            
            <motion.img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2400" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
              initial={{ scale: 1.15 }}
              animate={isIntroDone ? { scale: 1 } : { scale: 1.15 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              alt="Background"
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isIntroDone ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-8 left-6 md:bottom-20 md:left-20 z-20 text-left max-w-2xl space-y-6 md:space-y-10"
            >
              <div className="space-y-4 md:space-y-6">
                <div className="space-y-2">
                  <span className="text-acid font-mono text-[9px] md:text-[11px] uppercase tracking-[0.4em] block font-black border-l-2 border-acid pl-3 md:pl-4">
                    SPECIALISTÉ NA OCHRANU VOZIDEL
                  </span>
                  <h1 className="text-3xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9] drop-shadow-2xl">
                    Dokonalost <br/><span className="text-acid italic">bez hranic.</span>
                  </h1>
                </div>
                <p className="text-stone-300 font-medium text-[10px] md:text-sm leading-relaxed max-w-xl opacity-80 border-l-2 border-white/10 pl-3 md:pl-4">
                  Každý vůz si zaslouží péči na úrovni. Od PPF fólií přes kermaickou ochranu až po individuální úpravy – u nás se preciznost mění v umění.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-5">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative bg-acid text-black font-black text-[9px] md:text-[11px] uppercase tracking-[0.1em] px-6 py-4 md:px-10 md:py-6 transition-all duration-300 hover:bg-white"
                >
                  <span className="relative z-10">CENOVÁ NABÍDKA</span>
                </button>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative bg-transparent text-white font-black text-[9px] md:text-[11px] uppercase tracking-[0.1em] px-6 py-4 md:px-10 md:py-6 border border-white/20 transition-all duration-300 hover:border-acid hover:text-acid"
                >
                  <span className="relative z-10">NAŠE PRÁCE</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* MANIFESTO SECTION - BALANCED SCALE */}
      <section id="manifesto" className="py-20 md:py-48 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-12 md:gap-24">
            {/* Upper Info */}
            <div className="max-w-4xl space-y-4 md:space-y-6">
              <span className="text-acid font-mono text-[10px] uppercase tracking-[0.4em] block font-bold">
                01 — NAŠE FILOZOFIE
              </span>
              <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter leading-tight">
                VÍCE NEŽ <br/><span className="text-acid italic">POUŽITÝ MATERIÁL.</span>
              </h2>
            </div>

            {/* Main Statement with Divider */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-end border-b border-white/5 pb-12 md:pb-16">
              <div className="lg:col-span-9">
                <p className="text-xl md:text-3xl font-light text-stone-100 leading-snug">
                  Infinity WXRKS definuje novou úroveň péče o vozy. Tam, kde ostatní vidí hotovou práci, my vidíme prostor pro <span className="text-acid font-bold">mikroskopickou přesnost</span>.
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right hidden lg:block">
                <span className="text-stone-600 font-mono text-[10px] uppercase tracking-widest">
                  EST. 2025 / PRAHA
                </span>
              </div>
            </div>

            {/* Pillar Grid - Three Balanced Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-white font-black text-lg md:text-xl uppercase tracking-tight">Posedlost</h3>
                <p className="text-stone-400 text-xs md:text-base leading-relaxed font-light">
                  Každý záhyb fólie a každý mikron laku prochází kontrolou, která nepřipouští chybu. Naše standardy jsou nastaveny výše než ty tovární, protože věříme v absolutní preciznost.
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-white font-black text-lg md:text-xl uppercase tracking-tight">Standard</h3>
                <p className="text-stone-400 text-xs md:text-base leading-relaxed font-light">
                  Pracujeme výhradně se špičkovými materiály světových lídrů, ale víme, že skutečnou kvalitu dodává až lidské oko a trpělivost experta při finální aplikaci.
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-white font-black text-lg md:text-xl uppercase tracking-tight">Vize</h3>
                <p className="text-stone-400 text-xs md:text-base leading-relaxed font-light">
                  Nevytváříme pouze ochranu, tvoříme estetický zážitek. Váš vůz po našem zásahu není jen chráněný, je v nejlepší možné kondici — vizuálně i technicky.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION - BALANCED SCALE */}
      <section id="services" className="py-16 md:py-32 bg-black relative z-10 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 md:mb-24 gap-4">
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              Naše <br/><span className="text-acid">Služby_</span>
            </h2>
            <div className="text-left md:text-right">
              <span className="text-stone-800 font-mono text-[9px] md:text-[11px] uppercase tracking-[0.4em] block">ATELIÉR_PRAHA_2025</span>
            </div>
          </div>

          <div className="space-y-6 md:space-y-10">
            {SERVICES.map((s, idx) => (
              <button 
                key={s.id} 
                onClick={() => onServiceSelect(s)}
                className="group relative w-full h-[35vh] md:h-[60vh] flex flex-col justify-end p-6 md:p-12 text-left overflow-hidden border border-white/5 hover:border-acid/40 transition-all duration-700"
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={s.imageUrl} 
                    className="w-full h-full object-cover grayscale opacity-20 group-hover:opacity-60 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-[2.5s] ease-out" 
                    alt={s.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                <div className="absolute top-6 right-6 md:top-12 md:right-12 pointer-events-none opacity-[0.05] group-hover:opacity-10 transition-opacity">
                  <span className="text-7xl md:text-[15rem] font-black leading-none text-white outline-text">0{idx + 1}</span>
                </div>

                <div className="relative z-10 max-w-2xl space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 md:w-10 h-[1px] bg-acid" />
                    <span className="text-acid font-mono text-[8px] md:text-[9px] uppercase tracking-[0.4em] font-black italic">Nabídka_0{idx + 1}</span>
                  </div>
                  <h3 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter group-hover:text-acid transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-stone-400 text-xs md:text-sm font-medium max-w-lg line-clamp-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    {s.description}
                  </p>
                  
                  <div className="flex gap-3 md:gap-4 pt-1 md:pt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="bg-acid text-black text-[8px] md:text-[9px] font-black uppercase px-3 py-2 md:px-4 md:py-2">Více informací</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIMIZED CONTACT SECTION - WITH BREATHING SPACE */}
      <section id="contact" className="relative bg-black z-10 py-24 md:py-48 border-t border-white/5 overflow-hidden">
        {/* Cinematic Background Elements - more subtle */}
        <div className="absolute inset-0 z-0 opacity-[0.12]">
          <img 
            src="https://images.unsplash.com/photo-1542362567-b055002b97f0?auto=format&fit=crop&q=80&w=2400" 
            className="w-full h-full object-cover grayscale scale-110"
            alt="Contact Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        </div>

        {/* Scaled-down Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
          <span className="text-[10rem] md:text-[25rem] font-black uppercase tracking-tighter opacity-[0.02] text-white whitespace-nowrap">
            INFINITY WXRKS
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-start">
            
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-12 md:space-y-20">
              <div className="space-y-4">
                <span className="text-acid font-mono text-[9px] md:text-[11px] uppercase tracking-[0.5em] block font-black border-l-2 border-acid pl-4">
                  REZERVAČNÍ BOD
                </span>
                <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-tight">
                  POJĎME <br/><span className="text-acid italic">TVOŘIT_</span>
                </h2>
                <p className="text-stone-500 max-w-sm text-sm md:text-base leading-relaxed">
                  Každý projekt začíná vizí. Podělte se o tu svou a mi jí dodáme precizní formu.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-3">
                  <span className="text-stone-800 font-mono text-[8px] uppercase tracking-[0.4em] block font-black">ADRESA ATELIÉRU_</span>
                  <div className="space-y-1">
                    <p className="text-lg font-bold uppercase tracking-tight text-white">Průmyslová 123</p>
                    <p className="text-stone-600 text-xs font-medium uppercase">Nupaky u Prahy, 251 01</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <span className="text-stone-800 font-mono text-[8px] uppercase tracking-[0.4em] block font-black">KONTAKTNÍ LINKA_</span>
                  <div className="space-y-1">
                    <p className="text-lg font-bold uppercase tracking-tight text-white">+420 777 000 000</p>
                    <p className="text-acid font-mono text-[10px] italic">info@infinityworks.cz</p>
                  </div>
                </div>
              </div>

              {/* Operational Hours */}
              <div className="pt-8 border-t border-white/5 flex gap-8 items-center">
                 <div className="flex flex-col">
                   <span className="text-stone-800 text-[8px] font-mono uppercase tracking-widest mb-1">PROVOZNÍ DOBA</span>
                   <span className="text-stone-400 text-xs font-bold">PO — PÁ / 09:00 — 18:00</span>
                 </div>
                 <div className="w-[1px] h-6 bg-white/10" />
                 <div className="flex flex-col">
                   <span className="text-stone-800 text-[8px] font-mono uppercase tracking-widest mb-1">KAPACITA</span>
                   <span className="text-acid text-xs font-bold uppercase">PŘIJÍMÁME NOVÉ VOZY</span>
                 </div>
              </div>
            </div>

            {/* Optimized Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- MENU OVERLAY ---

// Add MenuOverlay component to fix the 'Cannot find name MenuOverlay' error.
const MenuOverlay: React.FC<{ isOpen: boolean; onClose: () => void; navigate: (v: 'home' | Service) => void }> = ({ isOpen, onClose, navigate }) => {
  const links = [
    { label: 'Domů', id: 'home' },
    { label: 'Manifesto', id: 'manifesto' },
    { label: 'Služby', id: 'services' },
    { label: 'Kontakt', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    navigate('home');
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center"
        >
          <button 
            onClick={onClose}
            className="absolute top-10 right-10 text-white hover:text-acid transition-colors hover-trigger"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">[ Zavřít ]</span>
          </button>

          <nav className="flex flex-col items-center gap-8 md:gap-12">
            {links.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleLinkClick(link.id)}
                className="group flex flex-col items-center hover-trigger"
              >
                <span className="text-acid font-mono text-[8px] md:text-[10px] mb-2 opacity-0 group-hover:opacity-100 transition-opacity">0{i+1}_</span>
                <span className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter group-hover:text-acid transition-colors italic">
                  {link.label}
                </span>
              </motion.button>
            ))}
          </nav>

          <div className="absolute bottom-20 flex flex-col items-center gap-4">
             <span className="text-stone-600 font-mono text-[8px] uppercase tracking-[0.6em]">Infinity Works Atelier</span>
             <div className="flex gap-6 opacity-40">
                <span className="text-white text-[10px] font-mono tracking-widest uppercase hover:text-acid cursor-pointer transition-colors">Instagram</span>
                <span className="text-white text-[10px] font-mono tracking-widest uppercase hover:text-acid cursor-pointer transition-colors">Facebook</span>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- APP ---

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | Service>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isIntroDone, setIsIntroDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsIntroDone(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) setScrolled(true);
    else setScrolled(false);
  });

  const navigate = (v: 'home' | Service) => {
    setCurrentView(v);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Domů', id: 'home' },
    { label: 'Manifesto', id: 'manifesto' },
    { label: 'Služby', id: 'services' },
    { label: 'Kontakt', id: 'contact' },
  ];

  const handleScrollTo = (id: string) => {
    navigate('home');
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <main className="bg-black text-stone-300 antialiased overflow-x-hidden selection:bg-acid selection:text-black">
      <Cursor />
      
      <AnimatePresence mode="wait">
        {isIntroDone && !scrolled && (
          <motion.header 
            key="standard-nav"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 w-full z-[200] px-4 md:px-12 py-6 md:py-10"
          >
            <div className="flex justify-between items-center">
              <Logo onClick={() => navigate('home')} />
              <Hamburger isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
            </div>
          </motion.header>
        )}

        {isIntroDone && scrolled && (
          <motion.header 
            key="pill-nav"
            initial={{ y: -100, x: '-50%', opacity: 0 }}
            animate={{ y: 0, x: '-50%', opacity: 1 }}
            exit={{ y: -100, x: '-50%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed top-4 md:top-6 left-1/2 z-[250] w-auto max-w-[95vw] px-4 md:px-8 py-2 md:py-3 bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center gap-4 md:gap-12"
          >
            <Logo onClick={() => navigate('home')} compact />
            
            <div className="hidden md:flex gap-8">
              {navLinks.map(link => (
                <button 
                  key={link.id} 
                  onClick={() => handleScrollTo(link.id)}
                  className="text-[8px] font-mono font-black uppercase tracking-[0.3em] text-white/60 hover:text-acid transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 md:gap-4">
               <div className="w-[1px] h-4 bg-white/10" />
               <Hamburger isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <MenuOverlay 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        navigate={navigate} 
      />

      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <MainHomeView key="home" isIntroDone={isIntroDone} onServiceSelect={navigate} />
        ) : (
          <ServiceDetailView key={currentView.id} service={currentView} onBack={() => navigate('home')} />
        )}
      </AnimatePresence>

      <footer className="py-12 md:py-24 bg-black border-t border-white/5 px-6 md:px-12 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-12 opacity-30">
          <Logo onClick={() => navigate('home')} />
          <div className="text-center md:text-right">
            <span className="font-mono text-[7px] uppercase tracking-[0.6em] text-acid block mb-1 italic">Precision culture by infinity wxrks</span>
            <span className="font-mono text-[7px] uppercase tracking-[0.6em] text-stone-800">© 2025 // Atelier Praha.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
