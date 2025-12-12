import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center lg:bg-fixed"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/75 to-navy/95" />
      </div>

      {/* Decorative Elements - hidden on mobile for performance */}
      <div className="hidden sm:block absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-gold/5 rounded-full blur-3xl" />
      <div className="hidden sm:block absolute bottom-20 right-10 w-64 md:w-96 h-64 md:h-96 bg-gold/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 sm:mb-6"
          >
            <span className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs sm:text-sm font-medium tracking-wider uppercase">
              Kancelaria Radcy Prawnego
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground font-bold leading-tight mb-4 sm:mb-6 px-2"
          >
            Proste i skuteczne{' '}
            <span className="text-gold block sm:inline">rozwiązania</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-primary-foreground/70 mb-8 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed px-2"
          >
            Profesjonalna obsługa prawna na najwyższym poziomie. 
            Doświadczenie, zaangażowanie i indywidualne podejście do każdej sprawy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col gap-3 sm:gap-4 justify-center mb-10 sm:mb-16 px-4 sm:px-0"
          >
            {/* Mobile: Phone button first */}
            <a
              href="tel:+48604183261"
              className="sm:hidden group inline-flex items-center justify-center gap-3 px-6 py-4 bg-gold hover:bg-gold-light text-navy font-semibold rounded-lg transition-all duration-300 shadow-gold"
            >
              <Phone className="w-5 h-5" />
              Zadzwoń teraz
            </a>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-gold hover:bg-gold-light text-navy font-semibold rounded-lg transition-all duration-300 shadow-gold hover:shadow-lg transform hover:-translate-y-1 text-sm sm:text-base"
              >
                Kontakt
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border-2 border-gold/50 hover:border-gold text-primary-foreground hover:text-gold rounded-lg transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base"
              >
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
                <span>Bezpłatne sprawdzenie sprawy</span>
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pt-8 sm:pt-10 border-t border-gold/20"
          >
            {[
              { number: '15+', label: 'Lat doświadczenia' },
              { number: '1000+', label: 'Wygranych spraw' },
              { number: '100%', label: 'Zaangażowania' },
              { number: '24/7', label: 'Wsparcie online' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gold mb-1 sm:mb-2">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-primary-foreground/60 uppercase tracking-wider leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden sm:flex absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-gold/60">
          <span className="text-xs uppercase tracking-widest">Przewiń</span>
          <div className="w-6 h-10 border-2 border-gold/40 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-gold rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
