import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Quote, ArrowRight } from 'lucide-react';
import piotrPhoto from '@/assets/piotr-stosio.jpeg';

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-32 bg-navy relative overflow-hidden">
      {/* Decorative Elements - hidden on mobile */}
      <div className="hidden md:block absolute top-1/2 left-0 w-64 lg:w-96 h-64 lg:h-96 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="hidden lg:block absolute top-20 right-20 w-24 h-24 border border-gold/20 rounded-full" />
      <div className="hidden lg:block absolute bottom-20 right-40 w-12 h-12 border border-gold/20 rounded-full" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-sm mx-auto lg:max-w-none">
              {/* Main Image */}
              <div className="relative z-10 rounded-xl sm:rounded-2xl overflow-hidden shadow-premium-lg">
                <img
                  src={piotrPhoto}
                  alt="Piotr Stosio - Radca Prawny"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
              </div>

              {/* Decorative Frame - hidden on small mobile */}
              <div className="hidden sm:block absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-full h-full border-2 border-gold/30 rounded-xl sm:rounded-2xl" />
              <div className="hidden sm:block absolute -bottom-3 sm:-bottom-4 -right-3 sm:-right-4 w-full h-full border-2 border-gold/30 rounded-xl sm:rounded-2xl" />

              {/* Experience Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 bg-gold text-navy p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-gold z-20"
              >
                <div className="text-center">
                  <span className="block font-serif text-2xl sm:text-3xl font-bold">15+</span>
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">lat doświadczenia</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:pl-8 order-1 lg:order-2"
          >
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-gold/10 text-gold text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-4 sm:mb-6">
              O Mnie
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-foreground font-bold mb-4 sm:mb-6">
              Piotr Stosio,{' '}
              <span className="text-gold">Radca Prawny</span>
            </h2>

            <div className="w-16 sm:w-20 h-1 bg-gold rounded-full mb-6 sm:mb-8" />

            <div className="relative mb-6 sm:mb-8">
              <Quote className="hidden sm:block absolute -top-4 -left-4 w-10 sm:w-12 h-10 sm:h-12 text-gold/20" />
              <p className="text-primary-foreground/80 text-base sm:text-lg leading-relaxed sm:pl-6">
                Do każdej sprawy podchodzę indywidualnie, świadcząc usługi prawne na najwyższym poziomie. 
                Moim miejscem docelowym jest sala rozpraw — naprawdę uwielbiam to miejsce, a na wyrok 
                czekam z niecierpliwością. To dla mnie nie tylko praca, ale też pasja.
              </p>
            </div>

            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              {[
                'Indywidualne podejście do każdej sprawy',
                'Wieloletnie doświadczenie w sporach sądowych',
                'Kompleksowa obsługa prawna',
                'Skuteczność i zaangażowanie',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start sm:items-center gap-3 text-primary-foreground/70 text-sm sm:text-base"
                >
                  <span className="w-2 h-2 bg-gold rounded-full flex-shrink-0 mt-1.5 sm:mt-0" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <a
              href="#trusted"
              className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gold hover:bg-gold-light text-navy font-semibold rounded-lg transition-all duration-300 shadow-gold hover:shadow-lg transform hover:-translate-y-1 text-sm sm:text-base"
            >
              Opinie klientów
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
